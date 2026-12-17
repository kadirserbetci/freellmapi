// Semt sayfaları (/bolgeler/<ilçe>-kombi-servisi/<semt>/).
// Her sayfanın metni o semtin konut dokusuna göre yazılmıştır; doğrulanamayan sayı, süre, fiyat veya
// "yetkili servis" iddiası içermez. Mahalle adları src/content/mahalleler.mjs listesindeki resmî adlardır.
// tip: 'villa' (müstakil/villa ağırlıklı), 'site' (site ve rezidans), 'apartman' (köklü apartman dokusu),
// 'karma' (eski ve yeni bina bir arada). prestij: true olan semtlere geniş konut bölümü eklenir.

import { semtSayfalari2 } from './semt-sayfalari-2.mjs';
import { semtSayfalari3 } from './semt-sayfalari-3.mjs';

const semtSayfalari1 = [
  // ------------------------------------------------------------------ Çankaya (batı koridoru ve güney)
  {
    slug: 'cayyolu', ad: 'Çayyolu', ilce: 'cankaya', tip: 'site', prestij: true,
    mahalleler: ['Çayyolu', 'Prof. Dr. Ahmet Taner Kışlalı', 'Koru', 'Dodurga'],
    description: 'Çayyolu kombi servisi: site ve dubleks dairelerde yoğuşmalı kombi bakımı, arıza onarımı ve petek temizliği. Koru ve Ahmet Taner Kışlalı dahil.',
    giris: 'Çayyolu’nda kombiler çoğunlukla geniş site dairelerini ve dubleksleri ısıtır. Bu evlerde kombiden beklenen, birden çok banyoya aynı anda sıcak su yetiştirmesi ve uzun tesisat hattında her odayı eşit ısıtmasıdır.',
    doku: [
      'Eskişehir yolunun batısında, metronun Koru hattı boyunca uzanan Çayyolu; bahçeli siteler, çok katlı bloklar ve dubleks dairelerden oluşur. Binaların büyük kısmı görece yeni olduğu için yoğuşmalı kombiler yaygındır.',
      'Dubleks ve çatı katlı dairelerde üst kattaki petekler alt kata göre geç ısınabilir. Çoğu zaman sebep kombi değil, tesisatta kalan hava ya da dengesiz ayarlanmış vanalardır; bakım sırasında bu dengeyi de kontrol ederiz.',
    ],
    isler: [
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör, yoğuşma gideri ve sifon temizlenir; baca bağlantısı kontrol edilir.' },
      { b: 'Kat arası ısınma farkı', m: 'Dubleks dairelerde hava alma ve vana ayarıyla üst ve alt katın dengesi sağlanır.' },
      { b: 'Sıcak su yetişmemesi', m: 'Üç yollu vana, akış sensörü ve plaka eşanjör kontrol edilerek sebep bulunur.' },
    ],
    ipucu: 'Site içinde servis kaydı açarken blok ve daire numarasını, varsa site girişindeki güvenlik bilgisini yazmanız teknisyenin doğrudan kapınıza gelmesini sağlar.',
    sss: [
      { q: 'Çayyolu’ndaki dubleks dairemde üst kat geç ısınıyor. Kombi mi yetersiz?', a: 'Çoğu durumda kombi değil tesisatın dengesi sorundur. Üst kattaki peteklerde hava kalması ya da alt kattaki vanaların fazla açık olması bu farkı yaratır. Teknisyenimiz önce hava alma ve vana ayarını yapar; kombinin kapasitesi gerçekten yetersizse bunu ayrıca söyler.' },
      { q: 'Site yönetimi ortak bir firma ile çalışıyor; daireme ayrıca servis çağırabilir miyim?', a: 'Evet. Bireysel kombi dairenize aittir ve bakım ile onarım için istediğiniz servisi çağırabilirsiniz. Ortak kazan veya merkezi sistem bulunan sitelerde ise ortak tesisata yönetimin bilgisi olmadan müdahale edilmez.' },
      { q: 'Çayyolu’ndaki dairemde iki banyoda aynı anda duş alınca su soğuyor. Neden?', a: 'Kombinin sıcak su kapasitesi aynı anda iki duşa yetmiyor olabilir; ama önce plaka eşanjördeki kireç, akış sensörü ve su basıncı kontrol edilir. Bunlar sağlamsa kapasite meselesidir ve teknisyen seçenekleri anlatır.' },
      { q: 'Çayyolu’nda kombi bakımının ücreti ne kadar?', a: 'Ücret kombinin tipine ve yapılacak işe göre değişir. Teknisyen cihazı gördükten sonra işe başlamadan ücreti söyler; onayınız olmadan işlem yapılmaz. Önceden fikir edinmek için fiyat teklifi sayfamızı da kullanabilirsiniz.' },
    ],
    mahalleNot: [
      { m: 'Çayyolu', t: 'Semte adını veren mahalle. Bahçeli siteler, alçak katlı bloklar ve dubleks daireler çoğunlukta; kombiler genellikle mutfak balkonunda ya da teknik dolapta.' },
      { m: 'Prof. Dr. Ahmet Taner Kışlalı', t: 'Çayyolu’nun yeni gelişen kesimi. Yüksek bloklar ve geniş site daireleri; yoğuşmalı kombiler ve ortak baca bağlantıları yaygın.' },
      { m: 'Koru', t: 'Metro hattının son durağı çevresi. Site daireleri ile villa tipi konutlar bir arada; yüksek kapasiteli kombiler ve birden çok banyolu evler sık.' },
      { m: 'Dodurga', t: 'Batıya doğru daha seyrek yerleşim. Müstakil evler ve yeni projeler; ziyaret rota planına göre randevuyla yapılır.' },
    ],
    ek: [
      { h: 'Çayyolu’nda kışa hazırlık takvimi', liste: [
        ['Eylül–ekim', 'Kombinin yıllık bakımı: eşanjör, brülör, yoğuşma gideri ve baca bağlantısı. Kış yoğunluğu başlamadan randevu almak en kolayıdır.'],
        ['İlk soğuklar', 'Petekleri açın, hava alın, basıncı 1–1,5 bar aralığında tutun. Dubleks dairelerde üst kat peteklerine özellikle bakın.'],
        ['Kış ortası', 'Soğuk sabahlarda kombi hata verip duruyorsa ilk şüpheli donmuş yoğuşma gideridir; kombiyi defalarca resetlemek yerine servis kaydı açın.'],
        ['Bahar', 'Isıtma sezonu bitince peteklerin ısınma farklarını not edin; petek temizliğine ihtiyaç olup olmadığını yaz öncesinde planlamak kolaylaşır.'],
      ] },
      { h: 'Çayyolu’nda kombi değiştirmeyi düşünüyorsanız', p: [
        'Geniş site dairelerinde ve dubleks evlerde asıl belirleyici, aynı anda kaç banyoda sıcak su kullanıldığı ve tesisatın ne kadar uzun olduğudur. Kombinin gücü bu ihtiyaca göre seçilmelidir; gereğinden büyük bir cihaz da sık açıp kapanarak verimsiz çalışır.',
        'Yeni kombiyi eski tesisata bağlamadan önce peteklerin temizlenmesi, yeni cihazın ilk günden çamurla zorlanmasını önler. Kararı vermeden önce mevcut kombinizin revizyonla kurtarılıp kurtarılamayacağını da sorabilirsiniz; teknisyenimiz iki seçeneği nedenleriyle anlatır.',
      ] },
    ],
    komsu: ['umitkoy', 'yasamkent', 'konutkent', 'alacaatli'],
  },
  {
    slug: 'umitkoy', ad: 'Ümitköy', ilce: 'cankaya', tip: 'site', prestij: true,
    mahalleler: ['Ümit', 'Mutlukent', 'Beytepe'],
    description: 'Ümitköy kombi servisi: Ümit, Mutlukent ve Beytepe’de bahçeli site ve villalarda kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Ümitköy, batı Ankara’nın en eski planlı yerleşimlerinden biridir. Bahçeli sitelerdeki kombiler yıllardır aynı tesisatla çalıştığı için bakımın yanında tesisatın da elden geçirilmesi burada sık istenir.',
    doku: [
      'Ümit ve Mutlukent mahallelerinde alçak katlı bahçeli siteler, ikiz villalar ve yeni bloklar bir aradadır. İlk kurulan sitelerdeki tesisatlar yaşlandıkça peteklerde çamur birikir; kombi çalışsa bile bazı odalar ısınmaz.',
      'Eski kombisini yenilemiş evlerde yeni cihaz ile eski tesisat birlikte çalışır. Yeni kombinin ömrü, tesisattan gelen çamura bağlıdır; bu yüzden cihaz değişiminden sonra petek temizliği öneririz.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaç kullanılmadan basınçlı hava ve suyla tek tek yıkanır.' },
      { b: 'Eski kombide revizyon', m: 'Pompa, genleşme tankı ve vanalar elden geçirilerek cihazın ömrü uzatılır.' },
      { b: 'Yıllık bakım', m: 'Isıtma sezonu başlamadan yanma ayarı, basınç ve güvenlik kontrolleri yapılır.' },
    ],
    ipucu: 'Bahçeli müstakil evlerde kombi çoğu zaman bodrumda ya da kazan dairesindedir. Servis kaydında kombinin evin neresinde durduğunu yazarsanız teknisyen gerekli ekipmanla hazırlıklı gelir.',
    sss: [
      { q: 'Ümitköy’de kombimi yeniledim, eski petekleri de değiştirmem gerekir mi?', a: 'Her zaman gerekmez. Petekler delik veya paslanmış değilse temizlenerek kullanılabilir. Yeni kombiyi eski tesisata bağlamadan önce peteklerin yıkanması, yeni cihazı çamurdan korur.' },
      { q: 'Mutlukent ve Beytepe’ye de servis veriyor musunuz?', a: 'Evet. Ümitköy çevresindeki Ümit, Mutlukent ve Beytepe mahallelerinin tamamına servis veriyoruz. Kesin saat o günkü rota planına göre telefonda netleştirilir.' },
    ],
    komsu: ['cayyolu', 'konutkent', 'bilkent', 'yasamkent'],
  },
  {
    slug: 'yasamkent', ad: 'Yaşamkent', ilce: 'cankaya', tip: 'site', prestij: true,
    mahalleler: ['Yaşamkent'],
    description: 'Yaşamkent kombi servisi: yeni site ve dubleks dairelerde yoğuşmalı kombi bakımı, arıza onarımı ve petek temizliği. WhatsApp’tan yazın.',
    giris: 'Yaşamkent’teki evlerin çoğu son yıllarda yapılmış site daireleridir. Kombiler yeni ama yoğun kullanılır; yoğuşmalı cihazların yıllık bakımı burada aksatılmaması gereken bir iştir.',
    doku: [
      'Çayyolu’nun güneyinde yükselen Yaşamkent’te geniş metrekareli daireler, çatı dubleksleri ve bahçe katları yaygındır. Kombiler genellikle mutfak balkonunda ya da teknik dolapta durur ve ortak bacaya bağlıdır.',
      'Yoğuşmalı kombilerde baca gazındaki nem suya dönüşür ve giderden atılır. Gider ya da sifon tıkanırsa kombi hata vererek durur. Kışın ilk soğuklarında gelen arıza kayıtlarının önemli bir kısmı bu nedendendir.',
    ],
    isler: [
      { b: 'Yoğuşma gideri ve sifon', m: 'Tıkanan gider açılır, sifon temizlenir; dondan etkilenen hatlar kontrol edilir.' },
      { b: 'Baca bağlantısı', m: 'Ortak bacaya bağlı kombilerde bağlantı ve conta sızdırmazlığı denetlenir.' },
      { b: 'Basınç düşmesi', m: 'Genleşme tankı ve emniyet ventili kontrol edilir, sızıntı noktası aranır.' },
    ],
    ipucu: 'Bahçe katlarında kombinin yoğuşma gideri dış duvardan geçiyorsa soğuk gecelerde donabilir. Kışa girmeden giderin yalıtımını kontrol ettirmek, sabah kombinin durması riskini azaltır.',
    sss: [
      { q: 'Yaşamkent’teki kombim soğuk sabahlarda hata verip duruyor, neden olabilir?', a: 'Yoğuşmalı kombilerde soğuk havada en sık sebep, donmuş ya da tıkanmış yoğuşma gideridir. Gider açılınca kombi genellikle yeniden çalışır. Sorun devam ediyorsa ateşleme veya fan tarafı da kontrol edilir.' },
      { q: 'Yeni dairemdeki kombinin bakımı ne zaman yapılmalı?', a: 'Kullanım başladıktan sonra yılda bir kez, tercihen ısıtma sezonundan önce bakım önerilir. Cihaz garantideyse garanti belgesindeki bakım şartlarını kontrol etmenizi öneririz.' },
    ],
    komsu: ['cayyolu', 'alacaatli', 'incek', 'umitkoy'],
  },
  {
    slug: 'alacaatli', ad: 'Alacaatlı', ilce: 'cankaya', tip: 'villa', prestij: true,
    mahalleler: ['Alacaatlı'],
    description: 'Alacaatlı kombi servisi: villa ve geniş site konutlarında yüksek kapasiteli kombi bakımı, yerden ısıtma ve sıcak su sorunları için servis kaydı oluşturun.',
    giris: 'Alacaatlı’daki villalarda ve geniş site evlerinde kombi, sıradan bir daireye göre çok daha fazla iş yapar: birden çok kat, birden çok banyo ve çoğu zaman yerden ısıtma.',
    doku: [
      'Alacaatlı, Yaşamkent ile İncek arasında kalan, villa ve az katlı site konutlarının yoğun olduğu bir mahalledir. Evlerin çoğunda yüksek kapasiteli yoğuşmalı kombiler, bazılarında sıcak su deposu (boyler) ya da birden çok cihaz bulunur.',
      'Yerden ısıtmalı evlerde su peteklere göre daha düşük sıcaklıkta dolaşır. Kombinin ve karışım vanasının buna göre ayarlanmaması hem konforu düşürür hem de gereksiz gaz tüketir.',
    ],
    isler: [
      { b: 'Yüksek kapasiteli kombi bakımı', m: 'Brülör, eşanjör ve yanma ayarı geniş konutun yüküne göre kontrol edilir.' },
      { b: 'Yerden ısıtma ayarı', m: 'Su sıcaklığı ve karışım vanası, zemin ısıtmasına uygun değerlere getirilir.' },
      { b: 'Uzak banyoda geç gelen sıcak su', m: 'Hat uzunluğu, boyler ve sirkülasyon düzeni incelenir.' },
    ],
    ipucu: 'Villalarda kombi çoğu zaman kazan dairesinde ya da bodrumdadır. Servis kaydına kombinin yerini ve varsa boyler, yerden ısıtma gibi ek sistemleri yazarsanız teknisyen ona göre hazırlanır.',
    sss: [
      { q: 'Villamda uzaktaki banyoya sıcak su geç geliyor. Kombi mi değişmeli?', a: 'Genellikle hayır. Kombi ile banyo arasındaki hat uzunsa, borudaki soğuk su boşalana kadar beklenir. Çözüm çoğu zaman kombide değil, sıcak su deposu veya sirkülasyon düzenindedir. Teknisyenimiz evinizin tesisatına bakıp seçenekleri anlatır.' },
      { q: 'Yerden ısıtmalı evde kombi bakımı farklı mı yapılır?', a: 'Kombinin bakımı aynıdır; farkı ayarlardadır. Yerden ısıtma düşük su sıcaklığıyla çalıştığı için kombi ve karışım vanası buna göre ayarlanır. Bakımda bu ayarlar da kontrol edilir.' },
    ],
    komsu: ['incek', 'yasamkent', 'cayyolu', 'oran'],
  },
  {
    slug: 'konutkent', ad: 'Konutkent', ilce: 'cankaya', tip: 'site', prestij: false,
    mahalleler: ['Konutkent'],
    description: 'Konutkent kombi servisi: kooperatif sitelerinde kombi bakımı, arıza onarımı, petek temizliği ve kombi revizyonu için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Konutkent’teki kooperatif sitelerinde aynı dönemde yapılmış bloklar ve benzer tesisatlar bulunur. Bir dairede görülen sorun, komşu dairelerde de sıklıkla tekrar eder.',
    doku: [
      'Ümitköy’e komşu Konutkent, kooperatiflerle planlı biçimde kurulmuş bloklardan oluşur. Dairelerin çoğu bireysel kombilidir; ilk yerleştirilen kombilerin önemli bir kısmı yenilenmiş, tesisatlar ise çoğunlukla ilk günkü hâliyle kullanılmaktadır.',
      'Aynı blokta birden fazla daire bakım istiyorsa servisler aynı güne planlanabilir. Bu, hem sizin hem komşularınızın beklemesini azaltır.',
    ],
    isler: [
      { b: 'Tesisat ve petek temizliği', m: 'Yaşlanan tesisatta biriken çamur, petekler sökülmeden yıkanarak atılır.' },
      { b: 'Kombi revizyonu', m: 'Eski cihazlarda pompa, vana ve sensörler yenilenerek çalışma ömrü uzatılır.' },
      { b: 'Basınç kaybı', m: 'Vana, rakor ve petek bağlantılarındaki sızıntılar bulunur.' },
    ],
    ipucu: 'Aynı bloktan birkaç komşunuzla birlikte servis kaydı açarsanız, ziyaretleri tek güne planlamamızı WhatsApp’tan isteyebilirsiniz.',
    sss: [
      { q: 'Konutkent’te komşularımla aynı gün bakım yaptırabilir miyiz?', a: 'Evet. Aynı blok veya sitedeki birden çok daire için ziyaretler aynı güne planlanabilir. Daire numaralarını WhatsApp’tan iletmeniz yeterli.' },
      { q: 'Kombim eski ama çalışıyor; yenilemek yerine revizyon yeterli olur mu?', a: 'Gövdesi ve eşanjörü sağlamsa revizyon çoğu zaman yeterlidir. Teknisyen cihazı inceleyip revizyonun mu yoksa değişimin mi mantıklı olduğunu nedenleriyle anlatır; karar sizindir.' },
    ],
    komsu: ['umitkoy', 'cayyolu', 'bilkent'],
  },
  {
    slug: 'bilkent', ad: 'Bilkent', ilce: 'cankaya', tip: 'site', prestij: true,
    mahalleler: ['Üniversiteler'],
    description: 'Bilkent kombi servisi: Üniversiteler Mahallesi’ndeki site ve bloklarda kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı oluşturun.',
    giris: 'Bilkent’te bloklar, siteler ve kampüs çevresindeki konutlar Üniversiteler Mahallesi’nde toplanır. Bireysel kombili dairelerde bakım ve onarımı, sitenin işleyişine uygun saatlerde planlarız.',
    doku: [
      'Eskişehir yolu üzerinde, metro hattına yakın Bilkent konutları geniş yeşil alanlar içinde bloklar hâlinde yerleşmiştir. Bazı bloklarda ısınma ortak sistemle, bazılarında daire başına kombiyle sağlanır.',
      'Ortak sistemli bloklarda daire içindeki petek ve vanalar, bireysel kombili dairelerde ise kombinin kendisi servis konusudur. Kaydınızda hangi sistemi kullandığınızı belirtirseniz doğru hazırlıkla geliriz.',
    ],
    isler: [
      { b: 'Kombi arıza onarımı', m: 'Hata kodu, ateşleme, fan ve kart arızaları yerinde incelenir.' },
      { b: 'Petek ve vana bakımı', m: 'Isınmayan petek, sızdıran vana ve hava yapan hatlar giderilir.' },
      { b: 'Yıllık bakım', m: 'Kombinin yanma ve güvenlik kontrolleri sezon öncesinde yapılır.' },
    ],
    ipucu: 'Site girişinde ziyaretçi kaydı yapılıyorsa servis kaydında bunu belirtin; teknisyen gelmeden önce sizi arayıp girişi birlikte planlar.',
    sss: [
      { q: 'Bloğumuzda ortak ısıtma var; dairemdeki ısınmayan peteğe bakabilir misiniz?', a: 'Evet. Daire içindeki petek, vana ve hava alma işlemleri yapılabilir. Ortak kazan ve ana tesisata ise yönetimin bilgisi ve onayı olmadan müdahale edilmez.' },
      { q: 'Bilkent’e hafta sonu servis veriyor musunuz?', a: 'Hafta sonu da servis kaydı alıyoruz. Kesin gün ve saat, o günkü planlamaya göre WhatsApp’tan netleştirilir.' },
    ],
    komsu: ['umitkoy', 'konutkent', 'cukurambar'],
  },
  {
    slug: 'oran', ad: 'Oran', ilce: 'cankaya', tip: 'site', prestij: true,
    mahalleler: ['Or-An'],
    description: 'Oran kombi servisi: Or-An Mahallesi’ndeki yüksek bloklarda ve sitelerde kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın.',
    giris: 'Oran’daki yüksek bloklarda ve sitelerde kombiler, geniş dairelerin yanında rüzgâra açık cephelerin ısı kaybıyla da baş eder. Doğru ayarlanmış bir kombi burada hem konforu hem faturayı belirler.',
    doku: [
      'Çankaya’nın güney ucunda, Turan Güneş Bulvarı’nın devamında yer alan Oran; yüksek bloklar, siteler ve geniş daireler barındırır. Yüksek katlarda rüzgâr alan cepheler, aynı dairenin odaları arasında belirgin ısı farkı yaratabilir.',
      'Bu farkı kapatmak için kombiyi sürekli yüksek sıcaklıkta çalıştırmak yerine, oda termostatı ve petek vanalarıyla ayar yapmak daha verimlidir. Bakım sırasında bu ayarlar hakkında da öneride bulunuruz.',
    ],
    isler: [
      { b: 'Verim ve ayar kontrolü', m: 'Su sıcaklığı, termostat ve vanalar evin ihtiyacına göre ayarlanır.' },
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör ve yoğuşma gideri temizlenir, baca bağlantısı denetlenir.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
    ],
    ipucu: 'Oda termostatı kullanıyorsanız termostatın güneş alan ya da petek yanındaki bir duvarda olmamasına dikkat edin; yanlış yerdeki termostat kombiyi erken kapatır.',
    sss: [
      { q: 'Oran’daki dairemde rüzgâr alan oda hep soğuk kalıyor. Ne yapılabilir?', a: 'Önce o odadaki peteğin tam ısınıp ısınmadığına bakılır; hava veya çamur varsa giderilir. Petek düzgün çalışıyorsa vana ayarları ve termostat konumu gözden geçirilir. Yalıtım kaynaklı farklar için de öneride bulunuruz.' },
      { q: 'Kombi bakımı faturayı düşürür mü?', a: 'Kirli bir eşanjör ve bozuk yanma ayarı aynı ısı için daha çok gaz harcatır. Bakım bu kayıpları giderir; ne kadar fark edeceği cihazın durumuna ve kullanımınıza bağlıdır.' },
    ],
    komsu: ['gaziosmanpasa', 'alacaatli', 'kavaklidere'],
  },
  {
    slug: 'gaziosmanpasa', ad: 'Gaziosmanpaşa', ilce: 'cankaya', tip: 'apartman', prestij: true,
    mahalleler: ['Gaziosmanpaşa'],
    description: 'Gaziosmanpaşa (GOP) kombi servisi: köklü apartmanlarda ve geniş dairelerde kombi bakımı, petek temizliği ve arıza onarımı için servis kaydı oluşturun.',
    giris: 'Gaziosmanpaşa’nın köklü apartmanlarında yüksek tavanlı, geniş daireler vardır. Merkezi sistemden bireysel kombiye geçmiş bu evlerde iyi ısınmanın sırrı, kombi kadar tesisatın temizliğindedir.',
    doku: [
      'Büyükelçiliklerin ve sakin sokakların semti GOP’ta binaların önemli kısmı yıllar önce yapılmıştır. Çoğu daire sonradan bireysel kombiye geçmiş, ancak eski döküm ya da panel petekler yerinde kalmıştır.',
      'Eski peteklerde yıllar içinde biriken çamur, yeni kombinin pompasını ve eşanjörünü zorlar. Petek temizliği ile kombi bakımını aynı ziyarette yapmak, iki işi ayrı ayrı yaptırmaktan hem kolay hem etkilidir.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla tek tek yıkanır.' },
      { b: 'Kombi bakımı', m: 'Eşanjör, brülör, fan ve güvenlik kontrolleri yapılır.' },
      { b: 'Sızdıran vana ve rakor', m: 'Eski tesisattaki damlatan bağlantılar bulunur ve giderilir.' },
    ],
    ipucu: 'Yüksek tavanlı odalarda sıcak hava tavanda toplanır. Petek önüne kalın perde ya da mobilya koymamak, aynı kombiyle odayı daha çabuk ısıtır.',
    sss: [
      { q: 'GOP’taki eski apartmanımda petekler alttan soğuk kalıyor. Neden?', a: 'Peteklerin alt kısmında biriken çamur, sıcak suyun peteğin tamamında dolaşmasını engeller. Petek temizliğiyle bu çamur atılır; petekler sökülmez ve ilaç kullanılmaz.' },
      { q: 'Petek temizliği ile kombi bakımı aynı gün yapılabilir mi?', a: 'Evet ve bunu öneriyoruz. Temizlenen tesisat kombiyi korur, bakımı yapılan kombi de temiz tesisatta daha verimli çalışır.' },
    ],
    komsu: ['kavaklidere', 'oran', 'ayranci'],
  },
  {
    slug: 'kavaklidere', ad: 'Kavaklıdere', ilce: 'cankaya', tip: 'apartman', prestij: true,
    mahalleler: ['Kavaklıdere'],
    description: 'Kavaklıdere kombi servisi: Tunalı Hilmi çevresindeki apartman ve iş yerlerinde kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Kavaklıdere’de konutlar, ofisler ve dükkânlar aynı sokağı paylaşır. Eski apartmanlardaki daireler çoğunlukla bireysel kombiye geçmiştir ve kombi, binanın yaşlı tesisatıyla birlikte çalışır.',
    doku: [
      'Tunalı Hilmi Caddesi ve çevresindeki sokaklarda farklı dönemlerden apartmanlar yan yana durur. Dar balkonlara ya da mutfak dolaplarına yerleştirilmiş kombilerde havalandırma ve baca bağlantısı ayrıca önem taşır.',
      'Cadde çevresinde park etmek zor olabildiği için servis saatini önceden netleştirir, teknisyenin gerekli malzemeyle tek seferde gelmesini planlarız.',
    ],
    isler: [
      { b: 'Kombi arıza onarımı', m: 'Ateşleme, basınç ve sıcak su arızaları yerinde incelenir.' },
      { b: 'Baca ve havalandırma kontrolü', m: 'Dar alana yerleştirilmiş kombilerde baca bağlantısı ve hava girişi denetlenir.' },
      { b: 'Petek temizliği', m: 'Eski tesisattaki çamur, petekler sökülmeden ve ilaçsız atılır.' },
    ],
    ipucu: 'Kombiniz dolap içindeyse dolabın kapağını hava alacak şekilde aralık bırakın ve içine eşya koymayın; kombi hava almadan sağlıklı yanma yapamaz.',
    sss: [
      { q: 'Kavaklıdere’deki ofisimdeki kombiye de bakıyor musunuz?', a: 'Evet. Konut ve iş yerlerindeki duvar tipi kombilerin bakımını ve onarımını yapıyoruz. Mesai saatine uygun bir ziyaret saati WhatsApp’tan planlanabilir.' },
      { q: 'Kombim mutfak dolabının içinde. Bu bir sorun mu?', a: 'Dolap, kombinin hava alması ve baca bağlantısı için yeterli boşluk bırakıyorsa sorun olmaz. Bakım sırasında bu koşullar kontrol edilir; risk varsa size açıkça söylenir.' },
    ],
    komsu: ['gaziosmanpasa', 'ayranci', 'kizilay', 'bahcelievler'],
  },
  {
    slug: 'cukurambar', ad: 'Çukurambar', ilce: 'cankaya', tip: 'karma', prestij: true,
    mahalleler: ['Çukurambar', 'Kızılırmak', 'Söğütözü'],
    description: 'Çukurambar kombi servisi: Çukurambar, Kızılırmak ve Söğütözü’ndeki rezidans ve yeni binalarda kombi bakımı ve arıza onarımı.',
    giris: 'Çukurambar, kentsel dönüşümle kısa sürede yenilenmiş bir semttir. Yeni binalardaki kombiler genç ama ilk yıllardaki bakımları, uzun ömürlerini belirler.',
    doku: [
      'Eskişehir yolu ile Konya yolu arasındaki Çukurambar ve Kızılırmak’ta eski gecekondu dokusunun yerini rezidanslar, yüksek bloklar ve iş kuleleri almıştır. Söğütözü tarafında ofislerle konutlar iç içedir.',
      'Yeni kurulan tesisatlarda ilk aylarda boru içinde kalan hava ve montaj kalıntıları sık görülür. Kombinin ilk bakımında bu kalıntıların temizlenmesi, cihazın uzun ömürlü olmasını sağlar.',
    ],
    isler: [
      { b: 'Yeni kombinin ilk bakımı', m: 'Montaj sonrası biriken kalıntılar ve tesisattaki hava temizlenir.' },
      { b: 'Rezidans dairelerinde arıza', m: 'Hata kodu, basınç ve sıcak su sorunları yerinde incelenir.' },
      { b: 'Yıllık bakım', m: 'Yoğuşmalı cihazların eşanjör, brülör ve gider bakımı yapılır.' },
    ],
    ipucu: 'Yeni bir daireye taşındıysanız kombinin markasını, modelini ve kurulum yılını servis kaydına yazın. Bu bilgiler teknisyenin doğru parça ve ayarla gelmesini sağlar.',
    sss: [
      { q: 'Çukurambar’daki yeni dairemin kombisi sürekli basınç kaybediyor. Neden olabilir?', a: 'Yeni tesisatlarda en sık sebep borularda kalan havanın zamanla çıkmasıdır; bu basıncı düşürür. Hava alındıktan sonra sorun genellikle durur. Devam ederse genleşme tankı ve bağlantılarda sızıntı kontrol edilir.' },
      { q: 'Söğütözü’ndeki iş yerimize servis verebilir misiniz?', a: 'Evet. Duvar tipi kombi kullanılan iş yerlerinde bakım ve onarım yapıyoruz; ziyaret saati mesainize göre planlanır.' },
    ],
    komsu: ['balgat', 'bilkent', 'kizilay'],
  },
  {
    slug: 'dikmen', ad: 'Dikmen', ilce: 'cankaya', tip: 'karma', prestij: false,
    mahalleler: ['Aşağı Dikmen', 'Yukarı Dikmen', 'Keklikpınarı', 'İlkadım'],
    description: 'Dikmen kombi servisi: Aşağı Dikmen, Yukarı Dikmen, Keklikpınarı ve İlkadım’da kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı oluşturun.',
    giris: 'Dikmen’de eski apartmanlar ile kentsel dönüşümle yükselen yeni bloklar aynı caddeyi paylaşır. Bu yüzden kombi servisinde ihtiyaç, binanın yaşına göre değişir.',
    doku: [
      'Dikmen Caddesi boyunca uzanan semtte, aşağı kesimlerde köklü apartmanlar, yukarı kesimlerde ve vadi çevresinde yeni siteler bulunur. Yukarı Dikmen’in yüksek kesimleri kışın daha soğuk geçer.',
      'Eski binalarda petek tıkanıklığı ve basınç kaybı, yeni binalarda yoğuşmalı kombilerin bakımı öne çıkar. Teknisyenimiz ziyarette önce binanın ve tesisatın durumuna bakar.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Eski tesisatta ısınmayan petekler sökülmeden ve ilaçsız yıkanır.' },
      { b: 'Yoğuşmalı kombi bakımı', m: 'Yeni bloklardaki cihazların eşanjör ve gider bakımı yapılır.' },
      { b: 'Kış öncesi kontrol', m: 'Yüksek kesimlerde soğuklar başlamadan basınç ve ateşleme kontrol edilir.' },
    ],
    ipucu: 'Yukarı Dikmen’de soğuklar şehir merkezinden önce başlar. Bakımı ekim ayından önce yaptırmak, ilk soğuk gecede kombinin hazır olmasını sağlar.',
    sss: [
      { q: 'Aşağı Dikmen’deki eski binamızda kombi sık sık basınç düşürüyor. Neden?', a: 'Eski tesisatlarda vana, rakor veya petek bağlantılarındaki küçük sızıntılar en sık sebeptir. Kombinin genleşme tankı da kontrol edilir. Sızıntı noktası bulununca giderilir.' },
      { q: 'Keklikpınarı ve İlkadım’a da geliyor musunuz?', a: 'Evet. Dikmen çevresindeki Aşağı Dikmen, Yukarı Dikmen, Keklikpınarı ve İlkadım mahallelerine servis veriyoruz.' },
    ],
    komsu: ['ayranci', 'balgat', 'oran'],
  },
  {
    slug: 'ayranci', ad: 'Ayrancı', ilce: 'cankaya', tip: 'apartman', prestij: false,
    mahalleler: ['Ayrancı', 'Güvenevler'],
    description: 'Ayrancı kombi servisi: Ayrancı ve Güvenevler’deki köklü apartmanlarda kombi bakımı, petek temizliği ve arıza onarımı.',
    giris: 'Ayrancı, Çankaya’nın en köklü konut semtlerinden biridir. Çok katlı eski apartmanlarda kombinin iyi çalışması, tesisatın yıllar içinde ne kadar bakım gördüğüne bağlıdır.',
    doku: [
      'Ayrancı ve Güvenevler’de yamaç boyunca dizilmiş apartmanların çoğu merkezi sistemden bireysel kombiye geçmiştir. Eski tesisatta dolaşan çamur, peteklerin üst kısmı sıcakken alt kısmının soğuk kalmasına yol açar.',
      'Yamaçtaki binalarda bazı daireler rüzgâra daha açıktır. Bu dairelerde petek kapasitesi ile kombi ayarının uyumu konforu doğrudan etkiler.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Yıllanmış tesisattaki çamur, petekler sökülmeden atılır.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Basınç ve sızıntı', m: 'Eski vana ve bağlantılardaki kaçaklar bulunur.' },
    ],
    ipucu: 'Petek vanalarını yaz boyunca tamamen kapalı bırakmayın; uzun süre hareket etmeyen eski vanalar kışın açılırken sızdırabilir.',
    sss: [
      { q: 'Ayrancı’daki dairemde petekler üstten sıcak, alttan soğuk. Ne yapmalıyım?', a: 'Bu tablo genellikle peteklerde biriken çamurdan kaynaklanır. Petek temizliğiyle çamur atılır; petekler yerinden sökülmez ve ilaç kullanılmaz.' },
      { q: 'Güvenevler’e de servis veriyor musunuz?', a: 'Evet. Ayrancı ile birlikte Güvenevler Mahallesi’nin tamamına servis veriyoruz.' },
    ],
    komsu: ['kavaklidere', 'dikmen', 'bahcelievler'],
  },
  {
    slug: 'bahcelievler', ad: 'Bahçelievler', ilce: 'cankaya', tip: 'apartman', prestij: false,
    mahalleler: ['Bahçelievler', 'Yukarı Bahçelievler', 'Emek'],
    description: 'Bahçelievler kombi servisi: Bahçelievler, Yukarı Bahçelievler ve Emek’te kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı oluşturun.',
    giris: 'Bahçelievler’de eski apartmanların yerini yer yer yeni binalar almıştır. Kombi servisinde de iki ihtiyaç yan yanadır: eski tesisatın temizliği ve yeni cihazların düzenli bakımı.',
    doku: [
      'Aşkabat Caddesi (7. Cadde) çevresindeki sokaklarda köklü apartmanlar ile yenilenmiş binalar bir aradadır. Emek tarafında da benzer bir doku görülür.',
      'Yenilenen binalarda yoğuşmalı kombiler yaygındır; eski binalarda ise bireysel kombiye sonradan geçilmiş dairelerin tesisatı yaşlıdır. Bakımda iki durumu da göz önünde bulundururuz.',
    ],
    isler: [
      { b: 'Kombi bakımı', m: 'Eşanjör, brülör ve yoğuşma gideri temizlenir.' },
      { b: 'Petek temizliği', m: 'Eski tesisattaki çamur, ilaç kullanılmadan basınçlı hava ve suyla atılır.' },
      { b: 'Arıza onarımı', m: 'Hata kodu veren kombilerde sebep yerinde bulunur.' },
    ],
    ipucu: 'Kombi ekranında bir hata kodu görüyorsanız kodun fotoğrafını WhatsApp’tan gönderin; teknisyen sorunu önceden değerlendirip hazırlıklı gelir.',
    sss: [
      { q: 'Emek ve Yukarı Bahçelievler’e de servis veriyor musunuz?', a: 'Evet. Bahçelievler, Yukarı Bahçelievler ve Emek mahallelerinin tamamına servis veriyoruz.' },
      { q: 'Kombim hata kodu verdi; önce ne yapmalıyım?', a: 'Kombiyi birkaç kez kapatıp açmak yerine ekrandaki kodu not edin ya da fotoğrafını çekin. Kodu ve kombinizin markasını WhatsApp’tan iletmeniz yeterli.' },
    ],
    komsu: ['ayranci', 'balgat', 'kizilay'],
  },
  {
    slug: 'balgat', ad: 'Balgat', ilce: 'cankaya', tip: 'karma', prestij: false,
    mahalleler: ['Balgat', 'Ehlibeyt', 'Çiğdem'],
    description: 'Balgat kombi servisi: Balgat, Ehlibeyt ve Çiğdem mahallelerinde kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Balgat, Çankaya’nın yoğun ve hareketli konut semtlerinden biridir. Farklı dönemlerden kalma binalar bir arada olduğu için kombi servisinde her evin ihtiyacı ayrı değerlendirilir.',
    doku: [
      'Ceyhun Atuf Kansu Caddesi çevresinde yoğun apartman dokusu, Ehlibeyt ve Çiğdem tarafında ise yeni yapılaşma öne çıkar. Bazı binalar dönüşümle yenilenmiş, bazıları ilk hâliyle kullanılmaktadır.',
      'Yoğun apartmanlarda kombinin bacası çoğu zaman ortak hatta bağlıdır. Baca bağlantısının sızdırmaz olması, bakımın en önemli güvenlik adımlarından biridir.',
    ],
    isler: [
      { b: 'Baca bağlantısı kontrolü', m: 'Ortak bacaya bağlı kombilerde bağlantı ve conta kontrol edilir.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Petek temizliği', m: 'Isınmayan petekler sökülmeden ve ilaçsız yıkanır.' },
    ],
    ipucu: 'Kombinin olduğu ortamda gaz kokusu alırsanız cihazı kapatın, pencereleri açın, elektrik düğmelerine dokunmayın ve 187 Doğalgaz Acil’i arayın.',
    sss: [
      { q: 'Balgat’ta kombi bakımı ne kadar sürer?', a: 'Süre kombinin durumuna ve yapılacak işe göre değişir. Teknisyen ziyarete başlamadan önce ne yapılacağını ve ücreti size söyler.' },
      { q: 'Ehlibeyt ve Çiğdem’e de servis veriyor musunuz?', a: 'Evet. Balgat ile birlikte Ehlibeyt ve Çiğdem mahallelerine de servis veriyoruz.' },
    ],
    komsu: ['cukurambar', 'bahcelievler', 'dikmen'],
  },
  {
    slug: 'kizilay', ad: 'Kızılay', ilce: 'cankaya', tip: 'apartman', prestij: false,
    mahalleler: ['Kızılay', 'Meşrutiyet', 'Kocatepe'],
    description: 'Kızılay kombi servisi: Kızılay, Meşrutiyet ve Kocatepe’de ev ve iş yerlerindeki kombilerin bakımı, arıza onarımı ve petek temizliği için servis kaydı oluşturun.',
    giris: 'Kızılay’da konutlar ile iş yerleri aynı binaları paylaşır. Kombi servisi burada çoğu zaman mesai saatine, otopark durumuna ve binanın yaşına göre planlanır.',
    doku: [
      'Şehrin merkezindeki Kızılay, Meşrutiyet ve Kocatepe’de eski ve çok katlı apartmanlar yoğundur. Merkezi sistemden bireysel kombiye geçmiş dairelerde tesisatın yaşı, ısınma sorunlarının başlıca sebebidir.',
      'Ofis olarak kullanılan dairelerde kombi hafta sonu kapalı kalıp pazartesi zorlanarak çalışabilir. Bu kullanıma uygun ayarlar bakım sırasında önerilir.',
    ],
    isler: [
      { b: 'İş yeri kombisi', m: 'Ofis ve dükkânlardaki duvar tipi kombilerin bakımı ve onarımı yapılır.' },
      { b: 'Petek temizliği', m: 'Eski tesisattaki çamur, petekler sökülmeden atılır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
    ],
    ipucu: 'Merkezde park yeri bulmak zor olabilir. Binanızın yakınında uygun bir durma noktası varsa servis kaydına yazın; ziyaret daha kısa sürer.',
    sss: [
      { q: 'Kızılay’daki ofisimize mesai saatinde servis verebilir misiniz?', a: 'Evet. Ziyaret saati mesainize göre planlanır. İş yerinin adresini ve uygun saat aralığını WhatsApp’tan iletmeniz yeterli.' },
      { q: 'Hafta sonu kapalı kalan ofiste kombiyi nasıl ayarlamalıyım?', a: 'Kombiyi tamamen kapatmak yerine düşük bir sıcaklıkta bırakmak, tesisatın aşırı soğumasını ve pazartesi sabahı uzun ısınma süresini önler. Uygun ayarı bakım sırasında birlikte belirleriz.' },
    ],
    komsu: ['kavaklidere', 'bahcelievler', 'cukurambar'],
  },

  // ------------------------------------------------------------------ Gölbaşı
  {
    slug: 'incek', ad: 'İncek', ilce: 'golbasi', tip: 'villa', prestij: true,
    mahalleler: ['İncek', 'Kızılcaşar', 'Taşpınar', 'Tulumtaş'],
    description: 'İncek kombi servisi: İncek, Kızılcaşar, Taşpınar ve Tulumtaş’taki villa ve sitelerde kombi bakımı, yerden ısıtma ayarı ve arıza onarımı.',
    giris: 'İncek’te villalar ve geniş site evleri, kombiden fazlasını ister: birkaç kat, birkaç banyo, çoğu zaman yerden ısıtma ve sıcak su deposu. Bakımı da buna göre, sistemin bütününe bakarak yaparız.',
    doku: [
      'Gölbaşı’na bağlı, Çankaya sınırına komşu İncek; villa siteleri, müstakil evler ve az katlı lüks konutlarla son yıllarda hızla büyümüştür. Kızılcaşar, Taşpınar ve Tulumtaş da bu yerleşimin parçasıdır.',
      'Şehrin güneyindeki açık arazide kış geceleri merkeze göre daha soğuk geçer. Büyük hacimli evlerde kombinin ısıtma sezonuna bakımlı ve doğru ayarlanmış girmesi, hem konfor hem gaz tüketimi için önemlidir.',
    ],
    isler: [
      { b: 'Villa ısıtma sistemi bakımı', m: 'Kombi, pompa, genleşme tankı ve varsa boyler birlikte kontrol edilir.' },
      { b: 'Yerden ısıtma ve karışım vanası', m: 'Zemin ısıtması için su sıcaklığı ve dağıtım dengesi ayarlanır.' },
      { b: 'Birden çok cihazlı sistemler', m: 'Kaskad (birden fazla kombi) ve bölgeli ısıtma düzenleri incelenir.' },
    ],
    ipucu: 'Uzun süre boş kalacak bir villada kombiyi tamamen kapatmak yerine donma koruma modunda bırakın. Tesisatın donması, kombiden çok daha pahalı bir arızadır.',
    sss: [
      { q: 'İncek’teki villamda iki kombi var. İkisine birden bakım yapılabilir mi?', a: 'Evet. Aynı ziyarette iki cihazın da bakımı yapılabilir. Birlikte çalışan (kaskad) sistemlerde cihazların sırayla devreye girmesi ve ayarlarının uyumu da kontrol edilir.' },
      { q: 'İncek Çankaya’da mı, Gölbaşı’nda mı? Servis veriyor musunuz?', a: 'İncek, Kızılcaşar, Taşpınar ve Tulumtaş idari olarak Gölbaşı ilçesine bağlıdır ve hepsine servis veriyoruz. Ziyaret saati o günkü rota planına göre telefonda netleştirilir.' },
    ],
    komsu: ['alacaatli', 'yasamkent', 'oran'],
  },

  // ------------------------------------------------------------------ Yenimahalle
  {
    slug: 'batikent', ad: 'Batıkent', ilce: 'yenimahalle', tip: 'site', prestij: false,
    mahalleler: ['Kentkoop', 'Batı Sitesi', 'Yenibatı'],
    description: 'Batıkent kombi servisi: Kentkoop, Batı Sitesi ve Yenibatı’daki kooperatif konutlarında kombi bakımı, revizyon ve petek temizliği için servis kaydı oluşturun.',
    giris: 'Batıkent, kooperatiflerle planlı biçimde kurulmuş büyük bir semttir. Benzer dönemde yapılmış bloklarda kombilerin ve tesisatların ihtiyaçları da birbirine benzer.',
    doku: [
      'Metronun Batıkent hattı çevresinde uzanan semtte Kentkoop, Batı Sitesi ve Yenibatı gibi mahallelerde site tipi bloklar yaygındır. İlk kurulan bloklarda tesisatlar yaşlanmıştır.',
      'Kombisi yenilenmiş ama tesisatı temizlenmemiş dairelerde yeni cihaz kısa sürede zorlanabilir. Bu yüzden Batıkent’te kombi revizyonu ile petek temizliği sık birlikte istenir.',
    ],
    isler: [
      { b: 'Kombi revizyonu', m: 'Yıllanmış cihazlarda pompa, vana ve sensörler yenilenir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
      { b: 'Yıllık bakım', m: 'Sezon öncesi yanma ve güvenlik kontrolleri yapılır.' },
    ],
    ipucu: 'Aynı bloktaki komşularınız da bakım istiyorsa ziyaretleri aynı güne planlamamızı isteyebilirsiniz.',
    sss: [
      { q: 'Batıkent’teki kombim 10 yıldan eski. Revizyon mu, değişim mi?', a: 'Yaş tek başına belirleyici değildir. Eşanjör ve gövde sağlamsa revizyon çoğu zaman yeterlidir. Teknisyen cihazı inceleyip seçenekleri nedenleriyle anlatır; karar sizindir.' },
      { q: 'Yenibatı ve Batı Sitesi’ne de geliyor musunuz?', a: 'Evet. Batıkent’i oluşturan Kentkoop, Batı Sitesi ve Yenibatı ile çevresindeki mahallelere servis veriyoruz.' },
    ],
    komsu: ['demetevler'],
  },
  {
    slug: 'demetevler', ad: 'Demetevler', ilce: 'yenimahalle', tip: 'apartman', prestij: false,
    mahalleler: ['Demetevler', 'Demetgül', 'Demetlale'],
    description: 'Demetevler kombi servisi: Demetevler, Demetgül ve Demetlale’de kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Demetevler’in yoğun apartman dokusunda kombiler çoğunlukla sonradan bireysel sisteme geçmiş dairelerde çalışır. Burada sorunların çoğu kombiden değil, yaşlı tesisattan başlar.',
    doku: [
      'Demetevler, Demetgül ve Demetlale’de birbirine yakın çok katlı apartmanlar bulunur. Bodrum ve giriş katları üst katlara göre daha soğuk olabilir; petek kapasitesi ile kombi ayarının uyumu önemlidir.',
      'Eski tesisatlarda vana ve rakor bağlantılarındaki küçük kaçaklar zamanla basınç düşmesine yol açar. Kombinin sık sık su istemesi bu kaçakların işaretidir.',
    ],
    isler: [
      { b: 'Basınç düşmesi', m: 'Tesisattaki kaçaklar ve genleşme tankı kontrol edilir.' },
      { b: 'Petek temizliği', m: 'Isınmayan petekler sökülmeden ve ilaçsız yıkanır.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
    ],
    ipucu: 'Kombiye haftada birden fazla su eklemek zorunda kalıyorsanız bunu servis kaydına yazın. Bu, teknisyenin önce kaçak aramasını gerektiren önemli bir ipucudur.',
    sss: [
      { q: 'Demetevler’deki kombim sürekli su istiyor. Normal mi?', a: 'Hayır. Basıncın sık düşmesi tesisatta bir kaçak ya da genleşme tankında sorun olduğunu gösterir. Kaçak noktası bulunup giderilmeden sürekli su eklemek kombiye zarar verebilir.' },
      { q: 'Demetgül ve Demetlale’ye de servis veriyor musunuz?', a: 'Evet. Demetevler, Demetgül ve Demetlale mahallelerinin tamamına servis veriyoruz.' },
    ],
    komsu: ['batikent'],
  },

  // ------------------------------------------------------------------ Keçiören
  {
    slug: 'etlik', ad: 'Etlik', ilce: 'kecioren', tip: 'karma', prestij: false,
    mahalleler: ['Etlik', 'Ayvalı', 'Basınevleri'],
    description: 'Etlik kombi servisi: Etlik, Ayvalı ve Basınevleri’nde kombi bakımı, arıza onarımı ve petek temizliği. Keçiören’deki merkezimizden servis kaydı oluşturun.',
    giris: 'Etlik, Keçiören’deki merkezimize en yakın semtlerden biridir. Eski apartmanlarla yeni binaların bir arada olduğu Etlik’te kombi servisini çoğu zaman kısa sürede planlayabiliriz.',
    doku: [
      'Etlik Caddesi çevresinde köklü apartmanlar, Ayvalı ve Basınevleri tarafında ise farklı dönemlerden konutlar bulunur. Semtin yüksek kesimlerinde kış geceleri daha soğuk geçer.',
      'Eski binalarda petek temizliği ve vana kontrolleri, yeni binalarda ise yoğuşmalı kombilerin yıllık bakımı en çok istenen işlerdir.',
    ],
    isler: [
      { b: 'Kombi bakımı', m: 'Eşanjör, brülör ve güvenlik kontrolleri yapılır.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
    ],
    ipucu: 'Merkezimiz Osmangazi Mahallesi’ndedir. Etlik’ten gelip bilgi almak isterseniz, ekip sahada olabileceği için önce WhatsApp’tan yazmanızı öneririz.',
    sss: [
      { q: 'Etlik’e aynı gün servis gelebilir mi?', a: 'Etlik merkezimize yakın olduğu için planlama genellikle daha kolaydır. Kesin saat o günkü yoğunluğa göre WhatsApp’tan netleştirilir.' },
      { q: 'Ayvalı ve Basınevleri’ne de servis veriyor musunuz?', a: 'Evet. Etlik çevresindeki Ayvalı ve Basınevleri ile Keçiören’in tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['kalaba', 'baglum'],
  },
  {
    slug: 'kalaba', ad: 'Kalaba', ilce: 'kecioren', tip: 'apartman', prestij: false,
    mahalleler: ['Kalaba', 'Aktepe', 'Şehit Kubilay'],
    description: 'Kalaba kombi servisi: Kalaba, Aktepe ve Şehit Kubilay’da kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Kalaba, Aktepe ve Şehit Kubilay’ın yoğun apartman dokusunda kış başında kombi arızaları artar. Sezon öncesi bakım, bu yoğunluğa yakalanmamanın en kolay yoludur.',
    doku: [
      'Bu mahallelerde birbirine yakın çok katlı apartmanlar ve bireysel kombili daireler çoğunluktadır. İlk soğuklarla birlikte basınç kaybı ve ateşleme sorunlarıyla ilgili kayıtlar artar.',
      'Uzun süre kapalı kalan kombi, ilk çalıştırmada pompası sıkışmış ya da tesisatı hava yapmış olabilir. Bakım bu sorunları soğuklar başlamadan ortaya çıkarır.',
    ],
    isler: [
      { b: 'Sezon öncesi bakım', m: 'Pompa, basınç ve ateşleme soğuklar başlamadan kontrol edilir.' },
      { b: 'Ateşleme arızası', m: 'Elektrot, gaz valfi ve kart yerinde incelenir.' },
      { b: 'Petek temizliği', m: 'Isınmayan petekler sökülmeden ve ilaçsız yıkanır.' },
    ],
    ipucu: 'Yaz boyunca kombiyi ayda bir kısa süre çalıştırmak, pompanın sıkışmasını önler ve kışın ilk çalıştırmayı kolaylaştırır.',
    sss: [
      { q: 'Kalaba’daki kombim yazdan sonra ilk çalıştırmada ateşlemiyor. Ne yapmalıyım?', a: 'Önce basıncın 1–1,5 bar aralığında olduğunu ve gaz vanasının açık olduğunu kontrol edin. Kombi hâlâ ateşlemiyorsa ekrandaki kodu not edip WhatsApp’tan iletin; teknisyen yerinde inceler.' },
      { q: 'Aktepe ve Şehit Kubilay’a da geliyor musunuz?', a: 'Evet. Kalaba, Aktepe ve Şehit Kubilay ile Keçiören’in tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['etlik', 'baglum'],
  },
  {
    slug: 'baglum', ad: 'Bağlum', ilce: 'kecioren', tip: 'site', prestij: false,
    mahalleler: ['Bağlum Güzelyurt', 'Ovacık', 'Güzelyurt'],
    description: 'Bağlum kombi servisi: Bağlum Güzelyurt, Ovacık ve Güzelyurt’taki yeni sitelerde yoğuşmalı kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Keçiören’in kuzeyindeki Bağlum ve Ovacık’ta yeni siteler hızla çoğalmıştır. Yoğuşmalı kombilerin yaygın olduğu bu bölgede bakım, cihazın verimini doğrudan belirler.',
    doku: [
      'Yüksek kesimde kurulan Bağlum, kışın şehrin geri kalanına göre daha soğuk geçer. Site tipi bloklarda kombiler genellikle balkonda ya da teknik dolapta durur.',
      'Yoğuşmalı kombilerde yoğuşma gideri ve sifon bakımı ihmal edilirse cihaz soğuk havada hata verip durabilir. Bakımda bu kısımlar özellikle temizlenir.',
    ],
    isler: [
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör, gider ve sifon temizlenir.' },
      { b: 'Donma önlemleri', m: 'Açık balkondaki kombi ve gider hatları soğuğa karşı kontrol edilir.' },
      { b: 'Basınç ve ateşleme', m: 'Soğuk günlerde artan arızalar yerinde incelenir.' },
    ],
    ipucu: 'Kombiniz açık balkondaysa kışın elektrik bağlantısını kesmeyin; çoğu kombinin donma koruması ancak cihaz enerjiliyken çalışır.',
    sss: [
      { q: 'Bağlum’daki kombim soğuk havada hata verip duruyor. Neden?', a: 'Yoğuşmalı kombilerde en sık sebep donmuş ya da tıkanmış yoğuşma gideridir. Gider açıldığında kombi genellikle yeniden çalışır; sorun tekrar ediyorsa hattın yalıtımı gözden geçirilir.' },
      { q: 'Ovacık’a servis veriyor musunuz?', a: 'Evet. Bağlum Güzelyurt, Ovacık ve Güzelyurt ile Keçiören’in tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['etlik', 'kalaba'],
  },

  // ------------------------------------------------------------------ Etimesgut
  {
    slug: 'eryaman', ad: 'Eryaman', ilce: 'etimesgut', tip: 'site', prestij: false,
    mahalleler: ['Eryaman', 'Tunahan', 'Alsancak', 'Güzelkent'],
    description: 'Eryaman kombi servisi: Eryaman, Tunahan, Alsancak ve Güzelkent’teki toplu konut ve sitelerde kombi bakımı, revizyon ve petek temizliği.',
    giris: 'Eryaman, toplu konut projeleriyle kurulmuş büyük bir yerleşimdir. Benzer dairelerdeki kombiler de çoğu zaman benzer sorunlar yaşar; bu da teşhisi hızlandırır.',
    doku: [
      'Etimesgut’un batısında uzanan Eryaman’da site tipi bloklar ve bireysel kombili daireler yaygındır. Tunahan, Alsancak ve Güzelkent de bu dokunun parçasıdır.',
      'Toplu konutlarda aynı dönemde takılan kombiler benzer yıllarda bakım ve revizyon ister. Sitenizde sık görülen bir arıza varsa servis kaydında belirtmeniz işimizi kolaylaştırır.',
    ],
    isler: [
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Kombi revizyonu', m: 'Aynı dönem kombilerde sık yıpranan parçalar yenilenir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
    ],
    ipucu: 'Servis kaydında site adı, blok ve daire numarasını yazın. Büyük sitelerde bu bilgiler teknisyenin sizi doğrudan bulmasını sağlar.',
    sss: [
      { q: 'Eryaman’daki sitemizde birçok dairenin kombisi aynı. Toplu bakım yapılabilir mi?', a: 'Evet. Aynı site veya bloktaki dairelerin bakımı aynı güne planlanabilir. Daire listesini WhatsApp’tan iletmeniz yeterli.' },
      { q: 'Tunahan ve Güzelkent’e de geliyor musunuz?', a: 'Evet. Eryaman çevresindeki Tunahan, Alsancak ve Güzelkent ile Etimesgut’un tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['elvankent'],
  },
  {
    slug: 'elvankent', ad: 'Elvankent', ilce: 'etimesgut', tip: 'site', prestij: false,
    mahalleler: ['Elvan', 'Bağlıca', 'Yeni Bağlıca'],
    description: 'Elvankent kombi servisi: Elvan, Bağlıca ve Yeni Bağlıca’daki yeni sitelerde yoğuşmalı kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın.',
    giris: 'Elvankent ve Bağlıca’da yapılaşma hızlıdır; yeni sitelerde yoğuşmalı kombiler çoğunluktadır. Bu cihazlar düzenli bakımla uzun yıllar verimli çalışır.',
    doku: [
      'Elvan, Bağlıca ve Yeni Bağlıca’da yeni site tipi konutlar ve bahçeli bloklar bulunur. Kombilerin çoğu son yıllarda kurulmuş yoğuşmalı cihazlardır.',
      'Yeni tesisatlarda ilk yıllarda borulardaki hava zamanla çıkar ve basınç düşebilir. Bu, genellikle hava alma ile çözülen basit bir sorundur.',
    ],
    isler: [
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör, gider ve sifon temizlenir.' },
      { b: 'Basınç kontrolü', m: 'Yeni tesisatta hava alınır, genleşme tankı kontrol edilir.' },
      { b: 'Arıza onarımı', m: 'Hata kodu veren kombilerde sebep yerinde bulunur.' },
    ],
    ipucu: 'Kombinin basıncı 1 barın altına düştüyse doldurma musluğuyla 1,5 bara kadar tamamlayabilirsiniz. Sık tekrar ediyorsa servis kaydı açın.',
    sss: [
      { q: 'Elvankent’teki yeni dairemde kombi basıncı düşüyor. Ciddi bir sorun mu?', a: 'Yeni tesisatlarda ilk dönemde borulardaki havanın çıkması basıncı düşürebilir; bu genellikle ciddi değildir. Sık tekrar ediyorsa kaçak ve genleşme tankı kontrol edilmelidir.' },
      { q: 'Bağlıca’ya servis veriyor musunuz?', a: 'Evet. Elvan, Bağlıca ve Yeni Bağlıca ile Etimesgut’un tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['eryaman'],
  },

  // ------------------------------------------------------------------ Mamak
  {
    slug: 'abidinpasa', ad: 'Abidinpaşa', ilce: 'mamak', tip: 'karma', prestij: false,
    mahalleler: ['Abidinpaşa', 'Tuzluçayır'],
    description: 'Abidinpaşa kombi servisi: Abidinpaşa ve Tuzluçayır’da kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Abidinpaşa ve Tuzluçayır, Mamak’ın şehir merkezine en yakın ve en yoğun yerleşim alanlarıdır. Eski apartmanlarla dönüşümle yükselen binalar yan yanadır.',
    doku: [
      'Abidinpaşa Caddesi çevresinde köklü apartmanlar, Tuzluçayır’da ise kentsel dönüşümle yenilenen bloklar öne çıkar.',
      'Eski apartmanlarda tesisat ve petek bakımı, kombi bakımıyla aynı ziyarette planlanabilir. Yeni bloklarda ise yoğuşmalı kombilerin yıllık bakımı önceliklidir.',
    ],
    isler: [
      { b: 'Kombi ve petek bakımı birlikte', m: 'Aynı ziyarette kombi bakımı ve petek temizliği yapılır.' },
      { b: 'Yoğuşmalı kombi bakımı', m: 'Yeni bloklardaki cihazların eşanjör ve gider bakımı yapılır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
    ],
    ipucu: 'Petek temizliğinden sonra petek vanalarının ayarını değiştirmeyin; teknisyenin dengelediği ayar evin eşit ısınmasını sağlar.',
    sss: [
      { q: 'Abidinpaşa’da kombi bakımı ile petek temizliği aynı gün yapılır mı?', a: 'Evet ve öneriyoruz. Temizlenen tesisat kombiyi korur, iki işin aynı ziyarette yapılması da zaman kazandırır.' },
      { q: 'Tuzluçayır’a servis veriyor musunuz?', a: 'Evet. Abidinpaşa ve Tuzluçayır ile Mamak’ın kentsel ve kırsal mahallelerine servis veriyoruz.' },
    ],
    komsu: [],
  },

  // ------------------------------------------------------------------ Sincan
  {
    slug: 'torekent', ad: 'Törekent', ilce: 'sincan', tip: 'site', prestij: false,
    mahalleler: ['Törekent'],
    description: 'Törekent kombi servisi: toplu konut ve site dairelerinde kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Törekent’teki toplu konutlarda bireysel kombili daireler çoğunluktadır. Aynı dönemde kurulan kombiler benzer yıllarda bakım ve parça değişimi ister.',
    doku: [
      'Metronun son durağı çevresinde gelişen Törekent, site tipi bloklardan oluşur. Kombiler genellikle mutfak balkonunda bulunur ve ortak bacaya bağlıdır.',
      'Büyük sitelerde blok ve daire bilgisi doğru verilmezse ziyaret gecikebilir. Kaydınızda bu bilgileri eksiksiz yazmanız planlamayı kolaylaştırır.',
    ],
    isler: [
      { b: 'Yıllık bakım', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Baca bağlantısı', m: 'Ortak bacaya bağlı kombilerde bağlantı ve conta kontrol edilir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
    ],
    ipucu: 'Balkonu kapatılmış dairelerde kombinin hava alması için menfez açık bırakılmalıdır; kapatılmış balkon kombinin sağlıklı yanmasını engelleyebilir.',
    sss: [
      { q: 'Törekent’e servis ne zaman gelebilir?', a: 'Törekent’e servis, gün içindeki rota planına göre verilir. Kesin saat WhatsApp’tan ya da servis kaydından sonra telefonda netleştirilir.' },
      { q: 'Balkonumu kapattırdım, kombiye zararı olur mu?', a: 'Kombinin bulunduğu ortam yeterli havalandırma almıyorsa yanma bozulabilir. Bakım sırasında ortam ve baca bağlantısı kontrol edilir; gerekiyorsa size açıkça söylenir.' },
    ],
    komsu: [],
  },

  // ------------------------------------------------------------------ Altındağ
  {
    slug: 'aydinlikevler', ad: 'Aydınlıkevler', ilce: 'altindag', tip: 'apartman', prestij: false,
    mahalleler: ['Aydınlıkevler', 'Karapürçek'],
    description: 'Aydınlıkevler kombi servisi: Aydınlıkevler ve Karapürçek’te kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Aydınlıkevler ve Karapürçek’in yoğun apartman dokusunda kombi bakımı, petek temizliği ve basınç kontrolü en sık istenen işlerdir.',
    doku: [
      'Bu mahallelerde birbirine yakın çok katlı apartmanlar bulunur. Bireysel kombiye sonradan geçilmiş dairelerde tesisatın yaşı ısınma sorunlarının başlıca kaynağıdır.',
      'Keçiören’deki merkezimize yakın olan Aydınlıkevler’e servis genellikle kolay planlanır.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Isınmayan petekler sökülmeden ve ilaçsız yıkanır.' },
      { b: 'Basınç kontrolü', m: 'Tesisattaki kaçaklar ve genleşme tankı kontrol edilir.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
    ],
    ipucu: 'Petekleriniz farklı sürelerde ısınıyorsa hangi odaların geç ısındığını not edin; bu bilgi teknisyenin tesisatı dengelemesini kolaylaştırır.',
    sss: [
      { q: 'Aydınlıkevler’e aynı gün servis gelebilir mi?', a: 'Merkezimize yakın olduğu için planlama genellikle daha kolaydır. Kesin saat o günkü yoğunluğa göre WhatsApp’tan netleştirilir.' },
      { q: 'Karapürçek’e servis veriyor musunuz?', a: 'Evet. Aydınlıkevler ve Karapürçek ile Altındağ’ın tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: [],
  },
];

export const semtSayfalari = [...semtSayfalari1, ...semtSayfalari2, ...semtSayfalari3];
export const semtBySlug = Object.fromEntries(semtSayfalari.map((s) => [s.slug, s]));
