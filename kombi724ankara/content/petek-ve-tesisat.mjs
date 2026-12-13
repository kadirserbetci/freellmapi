// Petek ve kalorifer tesisatı bilgi merkezi.

export const radiators = [
  {
    slug: 'petek-nasil-calisir',
    title: 'Petek nasıl çalışır?',
    desc: 'Kalorifer peteği nasıl çalışır? Panel petek yapısı, ışınım ve taşınım yoluyla ısı yayılımı, giriş-çıkış bağlantıları, petek seçimi ve yerleşimin önemi.',
    image: 'petek-hava-alma-teknisyen', imageAlt: 'Panel tipi bir kalorifer peteği',
    related: ['petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir', 'petek-ve-kalorifer-tesisati/peteklerin-verimli-calismasi', 'petek-ve-kalorifer-tesisati/petek-vanalari-nasil-calisir'],
    body: `## Petek bir ısı yayıcıdır

Kombide ısınan su peteğin içinden geçerken ısısını peteğin metal yüzeyine, yüzey de odaya aktarır. Petekler odayı iki yolla ısıtır:

- **Taşınım (konveksiyon):** Peteğe değen hava ısınır, hafifleyip yükselir; yerine alttan soğuk hava gelir. Odada yavaş bir hava dolaşımı oluşur. Panel peteklerin arkasındaki kanatçıklar bu etkiyi artırır.
- **Işınım:** Sıcak yüzey, karşısındaki duvar, eşya ve insanları doğrudan ısıtır.

## Su peteğin içinde nasıl dolaşır?

Sıcak su genellikle peteğin üst bağlantısından girer, panelin içindeki dikey kanallardan aşağı inerken soğur ve alt bağlantıdan çıkar. Bu yüzden sağlıklı çalışan bir peteğin üstü altına göre biraz daha sıcaktır. Hava üstte, çamur ise altta birikir; ısınma sorunlarının yeri bu yüzden ipucu verir.

## Petek tipleri

| Tip | Özellik |
| --- | --- |
| Panel petek (tek/çift panel, kanatçıklı) | Konutlarda en yaygın; kompakt ve hızlı ısınır |
| Dilimli döküm/alüminyum petek | Eski binalarda; dilim sayısı artırılarak büyütülür |
| Havlupan | Banyolarda; ısıtma gücü sınırlıdır |

## Yerleşim

Petekler genellikle pencere altına yerleştirilir; pencereden gelen soğuk havayı ısıtarak cereyan hissini azaltır. Peteğin önünün mobilya veya kalın perdeyle kapatılması verimini belirgin biçimde düşürür.`,
    faq: [
      ['Peteğin üstü altından sıcak mı olmalı?', 'Evet, biraz fark normaldir. Ancak altı belirgin şekilde soğuksa çamur, üstü soğuksa hava birikmiştir.'],
      ['Petek büyüklüğü nasıl belirlenir?', 'Odanın ısı kaybına göre hesaplanır. Dış duvar, pencere alanı ve yalıtım belirleyicidir; büyük ve kuzey cepheli odalar daha büyük petek gerektirir.'],
    ],
  },
  {
    slug: 'petek-temizligi-nedir',
    title: 'Petek temizliği nedir?',
    desc: 'Petek temizliği nedir, nasıl yapılır? Peteklerin sökülmeden, banyodan bağlanan makineyle basınçlı hava ve suyla ilaçsız yıkanması; aşamalar, kombi bakımıyla birlikte yapılmasının önemi ve temizlik sonrası beklenenler.',
    parts: ['tesisat-filtresi', 'sirkulasyon-pompasi'],
    service: 'petek-temizligi',
    related: ['petek-ve-kalorifer-tesisati/petek-temizligi-ne-zaman-gerekir', 'petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir', 'petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir'],
    body: `## Tanım

Petek temizliği, kalorifer tesisatında zamanla oluşan **çamur (demir oksit), pas, tortu ve kireç** birikintilerinin peteklerden ve borulardan uzaklaştırılmasıdır. Amaç, suyun peteklerde serbestçe dolaşmasını ve ısının odaya aktarılmasını yeniden sağlamaktır.

## Makineli temizlik nasıl yapılır?

1. **Ön kontrol:** Peteklerin ısınma durumu, kombi basıncı, petek vanaları ve tesisat suyunun rengi değerlendirilir.
2. **Bağlantı:** Petek temizleme makinesi **banyodaki peteğin vanasından** tesisata bağlanır; kombi, yıkama suyundan etkilenmeyecek şekilde devre dışı bırakılır. **Petekler sökülmez.**
3. **Sırayla yıkama:** Diğer odalardaki peteklerin vanaları sırayla açılıp kapatılır; böylece akış her seferinde tek bir peteğe yönlendirilir. Makine **basınçlı hava ve suyu birlikte** verir; hava darbeleri peteğin içinde çökmüş çamuru ve tortuyu yerinden oynatır, su bu kiri dışarı taşır.
4. **Tahliye:** Kirli su makineden hortumla banyodaki gidere aktarılır. Her petekten temiz su gelene kadar yıkamaya devam edilir.
5. **Doldurma:** Tesisat temiz suyla doldurulur.
6. **Hava alma ve test:** Peteklerin havası en son alınır, basınç ayarlanır ve kombi çalıştırılarak her peteğin ısınması kontrol edilir.

> [!bilgi] Kombi 7/24 Ankara olarak petek temizliğinde **ilaç (kimyasal) kullanmıyoruz**. Temizlik yalnızca basınçlı hava ve suyla yapılır; kombi, temiz suyla doldurulmuş tesisatla çalışmaya devam eder.

## Evde kir ve dağınıklık olur mu?

Hayır. Petekler yerinden sökülmediği için odalarda kir ve su olmaz. Çalışma banyodan yapılır; diğer odalara yalnızca peteğin vanasını açıp kapatmak için girilir. Islanabilecek yerler yalnızca banyo ve kombinin bulunduğu küçük alandır. Bağlantıların altına kova konur, iş bitince bu alanlar temizlenir.

## Neden kombi bakımıyla birlikte yapılmalı?

Petek temizliği ile kombi bakımı birbirini tamamlar:

- **Petek temizliği** tesisattaki çamuru ve tortuyu alır; sıcak su peteklerde rahat dolaşır.
- **Kombi bakımı** brülörü, eşanjörü, fanı ve emniyet donanımlarını temizler ve kontrol eder; kombi suyu verimli ısıtır.

Yalnızca petekler temizlenirse kirli eşanjör ve brülör yüzünden kombi verimli çalışamaz. Yalnızca kombinin bakımı yapılırsa tesisattaki çamur kısa sürede yeniden eşanjöre ve pompaya taşınır. **Birinin yapılmaması, diğerinin etkisinin tam görülmemesine neden olur.** Bu yüzden ikisinin aynı ziyarette yaptırılması önerilir.

## Temizlikten sonra

- Petekler daha eşit ve hızlı ısınır.
- İlk günlerde tesisatta kalan havanın atılmasıyla basınç biraz düşebilir; kontrol edip tamamlayın.
- Tesisata bir **manyetik filtre** takılması, yeniden kirlenmeyi yavaşlatır.

> [!bilgi] Temizliğin etkisi tesisatın yaşına, boru malzemesine ve kirlilik derecesine göre değişir. Çok eski ve korozyona uğramış tesisatlarda temizlik sonrası küçük sızıntılar ortaya çıkabilir; bu durum temizlik öncesinde değerlendirilmelidir.`,
    faq: [
      ['Petek temizliği kaç saat sürer?', 'Petek sayısına ve kirliliğe göre değişir; ortalama bir daire için genellikle birkaç saat sürer.'],
      ['Petek temizliği kombiye zarar verir mi?', 'Doğru yapıldığında vermez; aksine kombinin pompa ve eşanjörünü çamurdan korur. Yıkama sırasında kombi devre dışı bırakılır; ilaç kullanılmadığı için kombiye kimyasal kalıntı da gitmez.'],
      ['Petek temizliğinde petekler sökülür mü?', 'Hayır. Makine banyodaki peteğin vanasından tesisata bağlanır; diğer peteklerin vanaları sırayla açılıp kapatılarak her petek yerinde yıkanır.'],
      ['Petek temizliğinde ilaç kullanılır mı?', 'Hayır. Petekler basınçlı hava ve suyla sırayla yıkanır; ardından tesisat temiz suyla doldurulur ve havası alınır.'],
      ['Petek temizliği ve kombi bakımı aynı gün yapılabilir mi?', 'Evet, ve önerilen de budur. İkisi birbirini tamamlar; biri yapılmazsa diğerinin etkisi tam görülmez.'],
    ],
  },
  {
    slug: 'petek-neden-isinmaz',
    title: 'Petek neden ısınmaz?',
    desc: 'Petek neden ısınmaz? Tek petek ya da tüm petekler soğuksa olası nedenler: hava, çamur, kapalı vana, termostatik vana pimi, kombi ve pompa sorunları; adım adım kontrol.',
    image: 'petek-teknisyen', imageAlt: 'Teknisyenin bir peteği kontrol etmesi',
    faults: ['kombi-petekleri-isitmiyor', 'kombi-peteklerin-tamamini-isitmiyor'],
    service: 'kombi-tamirati',
    related: ['petek-ve-kalorifer-tesisati/petek-neden-ustten-soguk-kalir', 'petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir', 'petek-ve-kalorifer-tesisati/petek-neden-yarim-isinir'],
    body: `## Önce sorunun kapsamını belirleyin

| Durum | Olası kaynak |
| --- | --- |
| **Hiçbir petek ısınmıyor** | Kombi, pompa, termostat, üç yollu vana, basınç |
| **Tek bir petek ısınmıyor** | O peteğin vanası, termostatik vana pimi, havası veya çamuru |
| **Uzak petekler ısınmıyor** | Tesisat dengesizliği, pompa kademesi, kirlilik |
| **Petek kısmen ısınıyor** | Üst soğuk: hava · Alt soğuk: çamur |

## Tek petek ısınmıyorsa

1. Peteğin giriş vanasının açık olduğunu kontrol edin.
2. Termostatik vana varsa kafasını en yüksek ayara getirin. Uzun süre kapalı kalan vanaların pimi sıkışabilir; kafayı söktüğünüzde görünen pim içeri basılı kalmışsa vana kapalı kalır.
3. Peteğin üst köşesindeki hava alma tapasından havasını alın.
4. Petek hâlâ soğuksa veya yalnızca üstten ısınıyorsa sorun büyük olasılıkla çamurdur.

## Hiçbir petek ısınmıyorsa

Sorun kombi tarafındadır: kombinin kış modunda olduğunu, oda termostatının ısı istediğini ve basıncın yeterli olduğunu kontrol edin. Ayrıntılar için [kombi neden petekleri ısıtmaz](/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-petekleri-isitmiyor/) sayfasına bakın.

> [!guvenli] Hava aldıktan sonra kombinin basıncını kontrol edip 1–1,5 bara tamamlamayı unutmayın.`,
    faq: [
      ['Termostatik vana pimi nasıl anlaşılır?', 'Vana kafası söküldüğünde ortadaki metal pim içeri basılıysa ve dışarı çıkmıyorsa sıkışmış olabilir. Zorlamak vanaya zarar verebileceğinden servis desteği önerilir.'],
      ['Petek hiç ısınmıyorsa temizlik çözer mi?', 'Sorun çamurdan kaynaklanıyorsa evet. Kapalı vana, hava veya kombi kaynaklı sorunlarda temizlik tek başına çözüm olmaz.'],
    ],
  },
  {
    slug: 'petek-neden-ustten-soguk-kalir',
    title: 'Petek neden üstten soğuk kalır?',
    desc: 'Peteğin üstü soğuk, altı sıcaksa neden? Petekte hava birikmesi, hava alma adımları, havanın sürekli geri gelmesinin nedenleri ve basınç kontrolü.',
    image: 'petek-hava-alma', imageAlt: 'Petek hava alma anahtarının kullanılması',
    service: 'kombi-tamirati',
    related: ['petek-ve-kalorifer-tesisati/peteklerde-hava-nasil-olusur', 'petek-ve-kalorifer-tesisati/tesisatta-hava-nasil-olusur', 'petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir'],
    body: `## Neden üst kısım?

Hava sudan hafif olduğu için peteğin en üstünde toplanır. Havanın kapladığı bölümde su olmadığından o kısım ısınmaz. Hava ne kadar fazlaysa soğuk bölge o kadar aşağıya iner.

## Belirtiler

- Peteğin üst kısmı soğuk veya ılık, alt kısmı sıcak.
- Petekten şırıltı, fokurdama sesi.
- Kombide basıncın yavaş yavaş düşmesi (otomatik purjörler havayı atarken).

## Ne yapmalı?

Peteğin havasını alın; adımlar [peteklerde hava nasıl oluşur ve nasıl alınır](/kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/peteklerde-hava-nasil-olusur/) sayfasında anlatılmıştır. Hava aldıktan sonra kombi basıncını kontrol edin.

## Hava sürekli geri geliyorsa

Petekten sık sık hava almak gerekiyorsa sorun yalnızca o petekte değildir:

- Tesisatta küçük bir **kaçak** varsa her su eklemede yeni hava ve oksijen girer.
- Tesisat içindeki **korozyon** gaz oluşturabilir.
- Pompa **düşük basınçta** çalışıyorsa hava emebilir.

Bu durumda servis kontrolü önerilir.`,
    faq: [
      ['Hava aldım ama üst kısım hâlâ soğuk, neden?', 'Hava tamamen alınmamış olabilir; tapadan kesintisiz su gelene kadar bekleyin. Ardından basıncı kontrol edin. Sorun sürerse petek içinde başka bir tıkanıklık olabilir.'],
      ['Üst kattaki petekler neden daha çok hava toplar?', 'Hava tesisatın en yüksek noktalarında birikir. Bu nedenle hava almaya en üstteki ve kombiye en uzak peteklerden başlamak faydalıdır.'],
    ],
  },
  {
    slug: 'petek-neden-alttan-soguk-kalir',
    title: 'Petek neden alttan soğuk kalır?',
    desc: 'Peteğin altı soğuk, üstü sıcaksa neden? Petek içinde çamur ve tortu birikmesi, belirtiler, petek temizliği ihtiyacı ve tesisatın yeniden kirlenmesinin önlenmesi.',
    service: 'petek-temizligi',
    parts: ['tesisat-filtresi'],
    related: ['petek-ve-kalorifer-tesisati/petek-temizligi-nedir', 'petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir', 'petek-ve-kalorifer-tesisati/petek-temizligi-ne-zaman-gerekir'],
    body: `## Neden alt kısım?

Tesisat suyunda dolaşan çamur, pas ve tortu parçacıkları sudan ağırdır. Su peteğin içinde yavaşladığında bu parçacıklar dibe çöker ve zamanla peteğin alt kanallarını doldurur. Dolan bölümden su geçemediği için o kısım soğuk kalır.

## Belirtiler

- Peteğin üstü sıcak, alt yarısı veya alt kenarı soğuk.
- Birden fazla petekte aynı durum.
- Hava almak sorunu çözmüyor.
- Hava alma tapasından gelen su koyu renkli (siyah, kahverengi).
- Evin ısınma süresi yıllar içinde uzamış.

## Çözüm

Çamur, peteğin içine yapışmış ve sıkışmış olduğundan hava almakla veya pompayı yükseltmekle çıkmaz. Kalıcı çözüm [petek temizliğidir](/kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/petek-temizligi-nedir/). Temizlikten sonra bir manyetik filtre takılması yeniden birikmeyi yavaşlatır.

> [!bilgi] Alt kısmı soğuk petekler yalnızca konforu değil kombiyi de etkiler: aynı çamur kombinin pompasına ve eşanjörüne de ulaşır.`,
    faq: [
      ['Peteği söküp yıkamak gerekir mi?', 'Makineli temizlik çoğu durumda peteği sökmeden yapılır. Çok ağır tıkanmış tek bir petek için sökerek yıkama gerekebilir.'],
      ['Yeni petek takılırsa sorun çözülür mü?', 'Tesisattaki çamur yeni peteğe de taşınır. Önce tesisatın temizlenmesi gerekir.'],
    ],
  },
  {
    slug: 'petek-neden-yarim-isinir',
    title: 'Petek neden yarım ısınır?',
    desc: 'Petek neden yarım ısınır? Sağ-sol veya çapraz ısınma farkı, düşük debi, vana kısıklığı, tesisat dengesizliği ve çamur; yarım ısınan peteğin teşhisi.',
    image: 'petek-teknisyen-vana', imageAlt: 'Petek vanasının ayarlanması',
    service: 'kombi-tamirati',
    related: ['petek-ve-kalorifer-tesisati/petek-neden-ustten-soguk-kalir', 'petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir', 'petek-ve-kalorifer-tesisati/petek-vanalari-nasil-calisir'],
    body: `## “Yarım ısınma”nın türleri

| Görünüm | Olası neden |
| --- | --- |
| Üst sıcak, alt soğuk | Çamur birikmesi |
| Alt sıcak, üst soğuk | Hava |
| Giriş tarafı sıcak, uzak taraf soğuk | Düşük debi: vana kısık, tesisat dengesiz veya pompa yetersiz |
| Ortası soğuk | Dilimli peteklerde bazı dilimlerin tıkanması |

## Giriş tarafı sıcak, uzak taraf soğuksa

Su peteğe girdiği taraftan ısısını verirken ilerledikçe soğur. Debi yeterliyse bu fark küçüktür. Debi düşükse su peteğin uzak ucuna ulaşmadan soğur:

- Petek vanası veya dönüş (ayar) vanası fazla kısılmış olabilir.
- Kombiye yakın petekler suyun çoğunu “çalıyor” olabilir (tesisat dengesizliği).
- Pompa kademesi tesisata göre düşük olabilir.
- Tesisat genelinde çamur kesitleri daraltmış olabilir.

## Ne yapabilirsiniz?

1. Peteğin giriş ve termostatik vanasını tam açın.
2. Havasını alın.
3. Kombiye yakın ve aşırı ısınan peteklerin vanalarını hafifçe kısarak uzak peteklere daha fazla su gitmesini sağlayın.
4. Sorun sürerse balans ayarı ve tesisat kontrolü için servis desteği alın.`,
    faq: [
      ['Balans ayarı nedir?', 'Her peteğe yeterli suyun gitmesi için dönüş vanalarının kademeli olarak ayarlanmasıdır. Yakın peteklerin fazla su almasını önler.'],
      ['Petek ters bağlanırsa yarım ısınır mı?', 'Giriş ve çıkışın yanlış yerlere bağlanması verimi düşürebilir ve bazı termostatik vanalarda ses yapabilir; kontrol edilmelidir.'],
    ],
  },
  {
    slug: 'peteklerde-hava-nasil-olusur',
    title: 'Peteklerde hava nasıl oluşur ve nasıl alınır?',
    desc: 'Peteklerde hava nasıl oluşur? Hava almanın adım adım yöntemi, hangi sırayla yapılacağı, hava alma anahtarı ve hava sonrası basınç ayarı.',
    image: 'petek-anahtari', imageAlt: 'Petek hava alma anahtarı',
    parts: ['otomatik-hava-purjoru', 'manometre'],
    related: ['petek-ve-kalorifer-tesisati/tesisatta-hava-nasil-olusur', 'petek-ve-kalorifer-tesisati/petek-neden-ustten-soguk-kalir', 'kombi-kullanimi/kombi-basinci-nasil-ayarlanir'],
    body: `## Hava peteğe nasıl gelir?

Tesisata her su eklendiğinde suyla birlikte çözünmüş hava da girer. Su ısındıkça bu hava kabarcık haline gelir ve tesisatın en yüksek noktalarında, yani peteklerin üst kısmında toplanır. Tesisattaki küçük kaçaklar ve korozyon da hava ve gaz oluşumunu artırır.

## Hava nasıl alınır?

**Gerekenler:** Petek hava alma anahtarı (veya modele göre düz tornavida), bez ve küçük bir kap.

1. **Kombiyi kapatın** veya ısıtmayı durdurun ve peteklerin biraz soğumasını bekleyin; sıcak su sıçrayabilir.
2. **Sırayı belirleyin:** Kombiye en uzak ve en yüksekteki petekten başlayın.
3. Anahtarı peteğin üst köşesindeki hava alma tapasına takın, altına bez ve kabı tutun.
4. Tapayı **yarım tur** kadar yavaşça açın; tıslama sesiyle hava çıkar.
5. Kesintisiz su gelmeye başlayınca tapayı kapatın. Fazla sıkmayın.
6. Diğer peteklerle devam edin.
7. **Kombi basıncını kontrol edin** ve gerekiyorsa soğukken 1–1,5 bara tamamlayın.
8. Kombiyi çalıştırın ve peteklerin ısınmasını kontrol edin.

> [!guvenli] Hava alma, kullanıcının güvenle yapabileceği bir işlemdir. Tapa dönmüyorsa, sıkışmışsa veya kapattıktan sonra su sızdırıyorsa zorlamayın.

## Ne sıklıkla?

Isıtma sezonunun başında bir kez ve ses ya da üstten soğuma fark edildiğinde. Sık sık hava alma ihtiyacı, tesisatta bir sorun olduğunu gösterir.`,
    faq: [
      ['Hava alırken kombi açık mı olmalı?', 'Önerilen, kombinin ısıtmasını kapatıp peteklerin biraz soğumasını beklemektir. Pompa çalışırken hava alınırsa havanın bir kısmı yeniden dolaşabilir.'],
      ['Hava aldıktan sonra kombi neden basınç hatası verdi?', 'Çıkan havanın yerini su doldurduğu için basınç düşer. Kombi soğukken basıncı tamamlayın.'],
    ],
  },
  {
    slug: 'petek-temizligi-ne-zaman-gerekir',
    title: 'Petek temizliği gerektiğini gösteren belirtiler',
    desc: 'Petek temizliği gerektiğini nasıl anlarsınız? Alttan soğuk petekler, koyu tesisat suyu, pompa sesi, uzayan ısınma süresi ve basit kontrollerle kirlilik teşhisi.',
    image: 'petek-teknisyen', imageAlt: 'Petek kontrolü yapan teknisyen',
    service: 'petek-temizligi',
    related: ['petek-ve-kalorifer-tesisati/petek-temizligi-nedir', 'petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir', 'petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir'],
    body: `## Temizlik ihtiyacını gösteren belirtiler

| Belirti | Ne anlatır? |
| --- | --- |
| Peteklerin alt kısmı soğuk | Çamur birikmiş |
| Hava alma tapasından gelen su koyu/siyah | Tesisatta demir oksit (magnetit) var |
| Evin ısınma süresi yıllar içinde uzadı | Isı yayan yüzey azaldı |
| Kombiye uzak petekler ısınmıyor | Kesitler daralmış, debi düşmüş |
| Pompadan ses, sık aşırı ısınma | Çamur kombiye ulaşıyor |
| Termostatik vanalar sık sıkışıyor | Tortu vanalara yerleşiyor |

## Basit kontroller

1. **Dokunma testi:** Kombi çalışırken peteklerin alt ve üst kısmına dokunun (sıcağa dikkat). Altın belirgin soğuk olması tipik işarettir.
2. **Su rengi:** Hava alırken bir bardağa birkaç damla su alın. Berrak su iyi, koyu gri-siyah su çamur işaretidir.
3. **Isınma süresi:** Aynı dış sıcaklıkta evin eskisinden daha geç ısınıp ısınmadığını gözlemleyin.

## Hangi durumlarda temizlik önerilmez?

Çok eski, korozyona uğramış ve kaçak geçmişi olan tesisatlarda temizlik sonrası zayıf noktalar ortaya çıkabilir. Bu durumda tesisatın durumu önceden değerlendirilir.

Temizliğin hangi mevsimde ve ne sıklıkla yapılması gerektiği ise [petek temizliği ne zaman yapılmalı](/blog/petek-temizligi-ne-zaman-yapilmali/) yazımızda anlatılmıştır.`,
    faq: [
      ['Petek temizliği kaç yılda bir yapılmalı?', 'Sabit bir süre yoktur; tesisatın durumuna bağlıdır. Belirtiler ortaya çıktığında yapılması önerilir.'],
      ['Yeni tesisatta petek temizliği gerekir mi?', 'Yeni tesisatta montaj artıkları ve yağlar bulunabilir; ilk doldurmadan önce yıkama yapılması iyi bir uygulamadır.'],
    ],
  },
  {
    slug: 'kalorifer-tesisati-nasil-calisir',
    title: 'Kalorifer tesisatı nasıl çalışır?',
    desc: 'Kombili kalorifer tesisatı nasıl çalışır? Gidiş-dönüş hatları, kolektörlü ve seri bağlantı, boru malzemeleri, vanalar, hava ve basınç; tesisatın temel yapısı.',
    image: 'bakir-tesisat', imageAlt: 'Bakır tesisat boruları',
    service: 'petek-temizligi',
    related: ['petek-ve-kalorifer-tesisati/petek-nasil-calisir', 'kombi-nasil-calisir/sirkulasyon-sisteminin-gorevi', 'petek-ve-kalorifer-tesisati/isinma-sistemi-neden-verimsiz-calisir'],
    body: `## Temel yapı

Kombili bir dairenin kalorifer tesisatı şu parçalardan oluşur:

- **Kombi:** Isı kaynağı, pompa ve genleşme tankı içerir.
- **Gidiş hattı:** Isınmış suyu peteklere taşır.
- **Dönüş hattı:** Soğuyan suyu kombiye geri getirir.
- **Petekler ve vanaları:** Isıyı odaya verir; giriş vanası (veya termostatik vana) ve dönüş (ayar) vanası bulunur.
- **Hava alma noktaları:** Peteklerin üst köşelerinde.

## Bağlantı tipleri

| Tip | Nasıl? | Özellik |
| --- | --- | --- |
| Kolektörlü (yıldız) | Her petek kollektörden ayrı gidiş-dönüş borusuyla beslenir | Dengeli dağılım, kolay ayar; yeni konutlarda yaygın |
| Dağıtım hatlı (ikili boru) | Petekler ortak gidiş-dönüş hattına sırayla bağlanır | Eski binalarda yaygın; balans ayarı daha önemli |

## Boru malzemeleri

Eski tesisatlarda siyah çelik boru, yenilerinde bakır veya çok katmanlı/PEX plastik borular yaygındır. Oksijen bariyeri olmayan plastik borular zamanla tesisata oksijen geçirerek korozyonu artırabilir.

## Tesisatı sağlıklı tutan üç şey

1. **Doğru basınç:** Soğukken 1–1,5 bar.
2. **Temiz su:** Çamur ve havadan arınmış.
3. **Dengeli dağılım:** Her peteğe yeterli su.`,
    faq: [
      ['Kolektör nedir?', 'Tesisat suyunu peteklere dağıtan ve dönüşleri toplayan dağıtım parçasıdır. Genellikle dolap içinde, vanalı ve bazen debi göstergelidir.'],
      ['Tesisat ne kadar dayanır?', 'Malzemeye, suyun kalitesine ve bakıma bağlıdır. Sık su eklenen ve çamurlu tesisatlarda korozyon hızlanır.'],
    ],
  },
  {
    slug: 'sirkulasyon-pompasi-nasil-calisir',
    title: 'Sirkülasyon pompası tesisatta nasıl çalışır?',
    desc: 'Sirkülasyon pompası kalorifer tesisatında nasıl çalışır? Pompa ile tesisat direnci ilişkisi, kademe seçimi, uzak peteklerin ısınması ve büyük tesisatlarda ek pompa.',
    image: 'sirkulasyon-pompasi', imageAlt: 'Sirkülasyon pompası',
    parts: ['sirkulasyon-pompasi'],
    related: ['kombi-nasil-calisir/pompanin-calisma-prensibi', 'petek-ve-kalorifer-tesisati/kombi-pompasinin-gorevi-nedir', 'petek-ve-kalorifer-tesisati/petek-neden-yarim-isinir'],
    body: `## Pompa ve tesisat bir bütündür

Pompanın ne kadar su dolaştırabileceği yalnızca pompaya değil, tesisatın **direncine** de bağlıdır. Uzun borular, çok sayıda dirsek, küçük çaplı borular, kısık vanalar ve çamur direnci artırır; direnç arttıkça pompa daha az su dolaştırır.

## Pratikte ne anlama gelir?

- Kombiye yakın petekler kısa ve dirençsiz yoldan beslendiği için suyun çoğunu alır.
- Uzak petekler daha uzun ve dirençli yolda olduğundan yeterli suyu alamayabilir.
- Pompa kademesi artırılırsa uzak petekler iyileşebilir; ancak yakın peteklerde akış sesi ve vanalarda ıslık başlayabilir.

Bu yüzden önce **balans** ve **temizlik**, sonra pompa ayarı düşünülmelidir.

## Kademe ve otomatik ayar

Eski pompalarda kademe elle seçilir. Yeni yüksek verimli pompalar ise basınç farkını sabit veya oransal tutacak şekilde devrini kendiliğinden ayarlar; termostatik vanalar kısıldıkça devri düşürür.

## Büyük tesisatlarda

Çok katlı müstakil evlerde veya kombiye çok uzak bölümlerde kombinin dahili pompası yetersiz kalabilir. Bu durumda hidrolik ayırıcı ve ek pompa gibi çözümler tesisat projesine göre değerlendirilir.`,
    faq: [
      ['Pompa kademesini yükseltmek her zaman iyi mi?', 'Hayır. Elektrik tüketimi ve akış sesi artar; asıl sorun çamur veya balans ise kalıcı çözüm sağlamaz.'],
      ['Tesisata ikinci pompa eklenebilir mi?', 'Bazı tesisatlarda gerekir; ancak yanlış eklenen pompa kombinin pompasıyla çakışabilir. Proje ve hidrolik değerlendirme gerekir.'],
    ],
  },
  {
    slug: 'kalorifer-filtresi-ne-ise-yarar',
    title: 'Kalorifer filtresi ne işe yarar?',
    desc: 'Kalorifer filtresi ve manyetik filtre ne işe yarar? Tesisattaki çamuru ve metal parçacıkları tutarak kombiyi korur; nereye takılır, ne sıklıkla temizlenir.',
    highlight: ['tesisat-filtresi'],
    parts: ['tesisat-filtresi', 'sirkulasyon-pompasi'],
    service: 'petek-temizligi',
    related: ['kombi-parcalari/tesisat-filtresi', 'petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir', 'petek-ve-kalorifer-tesisati/petek-temizligi-nedir'],
    body: `## Görevi

Kalorifer filtresi, peteklerden dönen suyun içindeki **çamur, pas, kum ve metal parçacıkları** kombiye girmeden tutar. Bu parçacıklar kombinin pompasında aşınmaya, eşanjörde tıkanmaya, üç yollu vana ve sensörlerde sıkışmaya yol açar.

## Tipleri

- **Süzgeçli (Y tipi) filtre:** İnce bir elekle kaba parçacıkları tutar.
- **Manyetik filtre:** Güçlü bir mıknatısla, kalorifer tesisatındaki en yaygın kirlilik olan **demir oksit (magnetit)** parçacıklarını yakalar; ayrıca suyu yavaşlatarak manyetik olmayan tortunun da çökmesini sağlar.

## Nereye takılır?

Genellikle kombinin hemen altına, **dönüş hattı** üzerine takılır. Böylece peteklerden gelen su kombiye girmeden süzülür. Bakım için iki yanında vana bulunması kullanımı kolaylaştırır.

## Bakımı

Filtre, tuttuğu kirle dolar; temizlenmezse akışı kısıtlar. Yıllık bakımda ve petek temizliğinden sonraki ilk haftalarda kontrol edilip temizlenmesi önerilir. Temizlik sırasında tutulan çamur miktarı, tesisatın durumu hakkında da bilgi verir.

> [!bilgi] Filtre, peteklerde zaten birikmiş çamuru temizlemez. Ağır kirlenmiş bir tesisatta önce petek temizliği yapılır, ardından filtre takılarak temizlik korunur.`,
    faq: [
      ['Her kombiye filtre gerekir mi?', 'Zorunlu değildir; ancak özellikle eski ve çamurlu tesisatlarda kombiyi korumak için önerilir.'],
      ['Filtreyi kendim temizleyebilir miyim?', 'Filtre tipine göre değişir; vanaların kapatılması ve sonrasında basıncın ayarlanması gerektiğinden bakımda yapılması önerilir.'],
    ],
  },
  {
    slug: 'tesisat-suyu-neden-kirlenir',
    title: 'Tesisat suyu neden kirlenir?',
    desc: 'Kalorifer tesisat suyu neden kararır ve çamurlanır? Korozyon, oksijen girişi, sık su ekleme, karışık metaller ve kirliliğin kombiye etkileri; önleme yolları.',
    image: 'petek-bosaltma', imageAlt: 'Tesisattan boşaltılan koyu renkli su',
    parts: ['tesisat-filtresi', 'ana-esanjor', 'sirkulasyon-pompasi'],
    service: 'petek-temizligi',
    related: ['petek-ve-kalorifer-tesisati/petek-temizligi-nedir', 'petek-ve-kalorifer-tesisati/kalorifer-filtresi-ne-ise-yarar', 'petek-ve-kalorifer-tesisati/tesisatta-hava-nasil-olusur'],
    body: `## Siyah çamurun kaynağı: korozyon

Kalorifer suyundaki koyu renkli çamurun büyük kısmı **demir oksittir**. Çelik petekler ve borular, suyun içindeki oksijenle tepkimeye girerek yavaş yavaş paslanır. Kapalı bir tesisatta oksijen kısa sürede tükendiği için bu süreç normalde yavaştır; ancak tesisata sürekli yeni oksijen giriyorsa hızlanır.

## Korozyonu hızlandıran nedenler

1. **Sık su ekleme:** Her yeni su, oksijen ve kireç getirir. Kaçakların en büyük zararlarından biri budur.
2. **Hava girişi:** Düşük basınçta çalışan pompalar veya kaçaklar hava emebilir.
3. **Oksijen geçiren borular:** Bariyersiz plastik borular zamanla suya oksijen geçirir.
4. **Farklı metallerin bir arada olması:** Bakır, alüminyum ve çeliğin aynı tesisatta bulunması galvanik korozyona yol açabilir.
5. **Uygun olmayan kimyasallar:** Tesisata yanlış ürün eklenmesi.

## Kirliliğin sonuçları

- Peteklerin alt kısmı soğur.
- Pompa aşınır, sıkışır.
- Eşanjörde tıkanma ve aşırı ısınma görülür.
- Termostatik vanalar ve sensörler sıkışır.

## Önleme

- Kaçakları hızla giderin; basıncı sık doldurmak zorunda kalmayın.
- Petek temizliğini kombi bakımıyla birlikte yaptırın; temiz tesisat ve bakımlı kombi birbirini korur.
- Dönüş hattına manyetik filtre takın.`,
    faq: [
      ['Tesisat suyunun rengi ne olmalı?', 'Temiz bir tesisatta su berrak veya hafif bulanıktır. Koyu gri-siyah renk çamur, kahverengi-turuncu renk pas belirtisidir.'],
      ['Tesisat suyunu her yıl değiştirmek gerekir mi?', 'Hayır. Gereksiz değişim yeni oksijen ve kireç getirir. Su yalnızca temizlik veya onarım gerektiğinde değiştirilir.'],
    ],
  },
  {
    slug: 'peteklerin-verimli-calismasi',
    title: 'Peteklerin verimli çalışması nasıl sağlanır?',
    desc: 'Petekler nasıl daha verimli ısıtır? Peteğin önünü açmak, petek arkası yalıtım, hava ve çamurdan arındırma, balans, termostatik vana ve doğru sıcaklık.',
    image: 'termostatik-vana', imageAlt: 'Termostatik vanalı petek',
    related: ['enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir', 'petek-ve-kalorifer-tesisati/termostatik-vana-nedir', 'petek-ve-kalorifer-tesisati/isinma-sistemi-neden-verimsiz-calisir'],
    body: `## Isının odaya ulaşmasını kolaylaştırın

- **Peteğin önünü açın:** Kanepe, dolap ve petek örtüleri hava dolaşımını engeller.
- **Perdeleri ayarlayın:** Uzun perdeler peteğin önünü kapatıyorsa ısı pencere ile perde arasında kalır. Perdenin petek üstünde bitmesi daha iyidir.
- **Petek arkasına yansıtıcı:** Dış duvara bakan peteklerin arkasına yansıtıcı yalıtım levhası, ısının duvara kaçmasını azaltabilir.

## Tesisatı sağlıklı tutun

- Sezon başında **havasını alın**.
- Alttan soğuyan petekler varsa **petek temizliği** yaptırın.
- **Balans** ayarıyla her peteğe yeterli su gitmesini sağlayın.

## Akıllı ayar

- Kombinin kalorifer sıcaklığını gereğinden yüksek tutmayın.
- Az kullanılan odalarda **termostatik vanaları** düşük kademeye alın; tamamen kapatmayın.
- Oda termostatının bulunduğu odadaki termostatik vanayı en yüksek konumda bırakın.

## Petekleri boyamak

Petekleri metalik boyalarla boyamak ısı yayılımını bir miktar azaltabilir. Yeniden boyanacaksa uygun petek boyası tercih edilmelidir.`,
    faq: [
      ['Petek önüne çamaşır asmak zararlı mı?', 'Isının odaya yayılmasını engeller ve nemi artırır; kısa süreli olsa bile verimi düşürür.'],
      ['Petek temizliği sonrası verim ne kadar artar?', 'Tesisatın kirlilik derecesine göre değişir; alttan soğuk petekler ısıyı yeniden tüm yüzeyden yaymaya başlar.'],
    ],
  },
  {
    slug: 'tesisatta-hava-nasil-olusur',
    title: 'Tesisatta hava nasıl oluşur?',
    desc: 'Kalorifer tesisatında hava neden oluşur? Su ekleme, kaçaklar, korozyon gazı, düşük basınç ve oksijen geçiren borular; sürekli hava sorunun kalıcı çözümü.',
    highlight: ['otomatik-hava-purjoru', 'sirkulasyon-pompasi'],
    parts: ['otomatik-hava-purjoru', 'sirkulasyon-pompasi', 'su-basinc-sensoru'],
    faults: ['kombi-pompa-sesi', 'kombi-ses-yapiyor'],
    related: ['petek-ve-kalorifer-tesisati/peteklerde-hava-nasil-olusur', 'petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir', 'kombi-arizalari/kombi-su-eksiltiyor'],
    body: `## Havanın kaynakları

1. **Su ekleme:** Şebeke suyu çözünmüş hava içerir. Su ısındıkça bu hava ayrışır ve kabarcık oluşturur. Her doldurma, yeni bir hava girişi demektir.
2. **Kaçaklar:** Küçük sızıntılar su kaybettirir; su eklendikçe hava da eklenir. Bazı noktalarda düşük basınç oluşursa kaçaktan doğrudan hava da emilebilir.
3. **Korozyon:** Çelik ve alüminyum parçaların korozyonu tesisatta hidrojen gazı oluşturabilir. Sürekli “hava” alınan ama kaçağı görünmeyen tesisatlarda bu olasılık değerlendirilir.
4. **Düşük basınç:** Tesisatın en yüksek noktasında basınç atmosfer basıncının altına düşerse otomatik purjörler ve rakorlardan hava girebilir.
5. **Oksijen geçiren borular:** Bariyersiz plastik borular zamanla suya oksijen geçirir.

## Belirtiler

- Petek üstlerinin soğuması
- Pompa ve borularda şırıltı, gurultu
- Sık hava alma ihtiyacı ve buna bağlı basınç düşüşü

## Kalıcı çözüm

Hava almak belirtiyi giderir; sürekli hava oluşuyorsa kaynağı bulunmalıdır. Kaçak tespiti, doğru dolum basıncı, otomatik purjörlerin kontrolü ve gerekiyorsa korozyon önleyici uygulama bu sürecin parçasıdır.`,
    faq: [
      ['Yeni doldurulan tesisatta neden çok hava olur?', 'Taze şebeke suyu çözünmüş hava içerir; ilk ısıtmalarda ayrışır. Birkaç gün boyunca hava alma ve basınç kontrolü normaldir.'],
      ['Otomatik purjör havayı tamamen atar mı?', 'Yalnızca bulunduğu noktaya ulaşan havayı atar. Petek üstlerinde biriken hava petekten alınmalıdır.'],
    ],
  },
  {
    slug: 'tesisattaki-su-basinci-neden-onemlidir',
    title: 'Tesisattaki su basıncı neden önemlidir?',
    desc: 'Kalorifer tesisatında su basıncı neden önemli? Pompanın hava emmesi, üst kat peteklerin ısınması, kaynama ve güvenlik sınırları; basınç ile verim ilişkisi.',
    image: 'manometre-bar', imageAlt: 'Basınç göstergesi',
    highlight: ['basinc'],
    parts: ['manometre', 'genlesme-tanki', 'emniyet-ventili', 'su-basinc-sensoru'],
    related: ['kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali', 'kombi-nasil-calisir/genlesme-sisteminin-calisma-prensibi', 'kombi-arizalari/kombi-basinc-dusuruyor'],
    body: `## Basınç üç şeyi korur

1. **Dolaşım:** Pompanın emiş tarafında yeterli basınç olmazsa su buhar ve hava kabarcıkları oluşturur (kavitasyon); pompa ses yapar ve yıpranır.
2. **Yüksek noktalar:** Tesisatın en üst noktasındaki petekte de basıncın atmosfer basıncının üzerinde kalması gerekir; aksi halde bu noktalardan hava girer ve petek ısınmaz.
3. **Kaynama sınırı:** Basınç arttıkça suyun kaynama sıcaklığı yükselir. Yeterli basınç, eşanjör yüzeyinde yerel kaynamayı ve buna bağlı sesleri azaltır.

## Fazla basınç da sorundur

Su ısındıkça genleşir. Soğukken fazla doldurulmuş bir tesisat çalışırken emniyet ventilinin açılma değerine (genellikle 3 bar) yaklaşır; ventil su atar, tesisata yeni su ve oksijen girer.

## Basınç ve yükseklik

Su sütununun her 10 metresi yaklaşık 1 bar basınç oluşturur. Kombinin en üst petekten birkaç metre aşağıda olduğu dubleks ve müstakil evlerde dolum basıncı bu farkı karşılayacak şekilde belirlenir.

## Özet

Doğru basınç; sessiz, dengeli ve uzun ömürlü bir tesisatın temelidir. Soğukken 1–1,5 bar aralığı çoğu daire tipi tesisat için uygundur; kesin değer için kombinizin kılavuzu ve tesisat yapısı esas alınır.`,
    faq: [
      ['Basınç düşükken kombi çalışırsa ne olur?', 'Çoğu kombi düşük basınçta çalışmayı reddeder. Çalışabilen eski modellerde pompa hava emer, eşanjör aşırı ısınabilir.'],
      ['Basınç neden sabah düşük, akşam yüksek?', 'Su soğuyunca büzülür, ısınınca genleşir. Birkaç onda bir barlık fark normaldir.'],
    ],
  },
  {
    slug: 'petek-vanalari-nasil-calisir',
    title: 'Petek vanaları nasıl çalışır?',
    desc: 'Petek vanaları nasıl çalışır? Giriş vanası, dönüş (balans) vanası, termostatik vana ve hava alma tapası; vanaların doğru kullanımı ve sık yapılan hatalar.',
    image: 'petek-teknisyen-vana', imageAlt: 'Petek vanasının kontrol edilmesi',
    related: ['petek-ve-kalorifer-tesisati/termostatik-vana-nedir', 'petek-ve-kalorifer-tesisati/petek-neden-yarim-isinir', 'petek-ve-kalorifer-tesisati/peteklerde-hava-nasil-olusur'],
    body: `## Bir peteğin üzerindeki vanalar

| Vana | Yeri | Görevi |
| --- | --- | --- |
| Giriş vanası (ana vana) | Genellikle üst veya alt giriş bağlantısı | Peteğe su girişini açar-kapatır |
| Termostatik vana | Giriş tarafında, numaralı kafalı | Oda sıcaklığına göre akışı otomatik ayarlar |
| Dönüş (ayar/balans) vanası | Çıkış bağlantısı, çoğunlukla kapaklı | Peteğe giden debiyi sınırlar; tesisat dengesi için |
| Hava alma tapası | Üst köşe | Peteğe biriken havayı alır |

## Giriş vanası

El ile açılıp kapatılır. Isıtma sezonunda açık tutulur. Bir peteği geçici olarak kapatmak için kullanılabilir; ancak uzun süre kapalı kalan petekler donma ve nem açısından risk oluşturabilir.

## Dönüş (balans) vanası

Genellikle bir kapağın altındadır ve alyan veya tornavidayla ayarlanır. Montaj veya servis sırasında belirli bir açıklığa getirilir; kombiye yakın peteklerde daha kısık, uzak peteklerde daha açık tutularak suyun eşit dağılması sağlanır. Bu ayarın gelişigüzel değiştirilmesi dengeyi bozabilir.

## Sık yapılan hatalar

- Isınmayan peteğin dönüş vanasını tamamen kapatmak.
- Termostatik vanayı kullanmak yerine giriş vanasıyla sürekli oynamak.
- Vanaları zorlamak; uzun süre hareket etmemiş vanalar sıkışmış olabilir.`,
    faq: [
      ['Petek vanası sızdırıyorsa ne yapmalı?', 'Somun gevşemişse hafif sıkmak yardımcı olabilir; sızıntı sürerse keçe veya vana değişimi gerekir. Basıncı da kontrol edin.'],
      ['Petek vanasını kapatınca ev nem yapar mı?', 'Isıtılmayan odalarda yüzeyler soğur ve yoğuşma riski artar. Az kullanılan odalarda vanayı tamamen kapatmak yerine düşük kademede tutmak önerilir.'],
    ],
  },
  {
    slug: 'termostatik-vana-nedir',
    title: 'Termostatik vana nedir?',
    desc: 'Termostatik vana nedir, nasıl çalışır? Oda sıcaklığına göre petek akışını ayarlayan vananın çalışma prensibi, numaraların anlamı, doğru kullanım ve tasarrufa etkisi.',
    image: 'termostatik-vana', imageAlt: 'Peteğe takılı termostatik vana kafası',
    related: ['enerji-verimliligi/termostatik-vana-ile-oda-bazli-isitma', 'petek-ve-kalorifer-tesisati/petek-vanalari-nasil-calisir', 'kombi-kullanimi/petek-sicakligi-nasil-ayarlanir'],
    body: `## Nasıl çalışır?

Termostatik vananın kafasında sıcaklıkla genleşen bir **sıvı, mum veya gaz** dolu hazne bulunur. Oda ısındıkça hazne genleşir ve vananın içindeki pimi iterek akışı kısar; oda soğudukça hazne büzülür, vana açılır. Böylece her petek, elektrik gerektirmeden kendi odasının sıcaklığını korumaya çalışır.

## Numaralar ne anlama gelir?

Kafadaki rakamlar (genellikle * ve 1–5) hedef oda sıcaklığına karşılık gelir. Değerler üreticiye göre değişmekle birlikte birçok modelde:

| Konum | Yaklaşık oda sıcaklığı |
| --- | --- |
| * (kar tanesi) | Donma koruması |
| 1 | ~12–14 °C |
| 2 | ~16 °C |
| 3 | ~20 °C |
| 4 | ~24 °C |
| 5 | ~28 °C ve üzeri |

## Doğru kullanım

- Vanayı odaya göre ayarlayıp bırakın; sürekli açıp kapatmanız gerekmez.
- Kafanın üstünü perde, mobilya veya örtüyle kapatmayın; vana yanlış ölçer.
- Oda termostatının bulunduğu odada termostatik vanayı en yüksek konumda tutun.
- Yaz başında vanaları en yüksek konuma alın; uzun süre kapalı kalan vanaların pimi sıkışabilir.

## Kombiyle uyum

Termostatik vanaların çoğu kısıldığında tesisattaki akış azalır. Kombinin by-pass’ı ve uygun pompa ayarı bu durumu karşılar; ancak aşırı kısılmış bir tesisatta kombi kısa döngüye girebilir.`,
    faq: [
      ['Termostatik vana tasarruf sağlar mı?', 'Odaların gereğinden fazla ısınmasını önleyerek sağlar. Özellikle güneş alan veya az kullanılan odalarda etkisi belirgindir.'],
      ['Termostatik vana ile oda termostatı birlikte kullanılır mı?', 'Evet. Oda termostatı kombiyi, termostatik vanalar ise odaları ayrı ayrı kontrol eder; termostatın olduğu odadaki vana tam açık bırakılır.'],
    ],
  },
  {
    slug: 'kombi-pompasinin-gorevi-nedir',
    title: 'Kombi pompasının görevi nedir?',
    desc: 'Kombi pompası ne işe yarar? Kısa ve sade anlatım: suyu peteklere dolaştırması, pompa çalışmazsa ne olur, pompanın sağlığı için kullanıcının yapabilecekleri.',
    highlight: ['sirkulasyon-pompasi'],
    parts: ['sirkulasyon-pompasi'],
    faults: ['kombi-pompa-sesi', 'kombi-petekleri-isitmiyor'],
    related: ['kombi-parcalari/sirkulasyon-pompasi', 'petek-ve-kalorifer-tesisati/sirkulasyon-pompasi-nasil-calisir'],
    body: `## Kısaca

Kombi pompası, kombide ısınan suyu peteklere gönderen ve peteklerden soğuyan suyu kombiye geri getiren elektrikli bir sirkülasyon pompasıdır. Pompa olmasa kombi ısı üretse bile bu ısı peteklere ulaşmazdı.

## Pompa çalışmazsa ne olur?

- Petekler ısınmaz.
- Kombi kısa sürede aşırı ısınır ve güvenlik nedeniyle kilitlenir.
- Kombiden kaynama veya fokurdama sesi gelebilir.

## Pompanın sağlığı için

1. **Basıncı doğru tutun** (soğukken 1–1,5 bar); düşük basınç pompanın hava emmesine yol açar.
2. **Peteklerin havasını alın**; hava pompada ses yapar.
3. **Yazın kombinin elektriğini kesmeyin**; kombi pompayı ara sıra döndürerek sıkışmayı önler.
4. **Çamurlu tesisatı temizletin**; çamur pompayı aşındırır.

Pompanın teknik ayrıntıları, arıza belirtileri için [sirkülasyon pompası](/kombi-teknik-bilgi-merkezi/kombi-parcalari/sirkulasyon-pompasi/) sayfasına bakabilirsiniz.`,
    faq: [
      ['Pompa sesi tehlikeli mi?', 'Genellikle hava veya aşınma kaynaklıdır ve doğrudan tehlike oluşturmaz; ancak ısınma sorunlarına dönüşebileceği için kontrol edilmelidir.'],
      ['Pompa ne kadar dayanır?', 'Tesisatın temizliğine ve çalışma koşullarına bağlıdır. Temiz ve havasız tesisatta uzun yıllar çalışabilir.'],
    ],
  },
  {
    slug: 'isinma-sistemi-neden-verimsiz-calisir',
    title: 'Isınma sistemi neden verimsiz çalışır?',
    desc: 'Kombili ısınma sistemi neden verimsiz çalışır? Kombi, tesisat, petek ve bina kaynaklı verim kayıpları; ölçülebilir belirtiler ve iyileştirme sırası.',
    image: 'isinma-maliyeti', imageAlt: 'Isınma maliyetini simgeleyen görsel',
    service: 'petek-temizligi',
    related: ['enerji-verimliligi/kombinin-dusuk-verimle-calismasinin-nedenleri', 'enerji-verimliligi/isi-kayiplari-nereden-olur', 'kombi-arizalari/kombi-gec-isitiyor'],
    body: `## Verim kaybının dört kaynağı

| Kaynak | Örnek | Belirti |
| --- | --- | --- |
| Kombi | Kirli eşanjör, bozuk yanma ayarı, kısa döngü | Fatura artışı, sık yanıp sönme |
| Tesisat | Çamur, hava, dengesizlik | Alttan/üstten soğuk petekler, uzak odalar soğuk |
| Petekler | Önü kapalı, yetersiz boyut | Petek sıcak ama oda soğuk |
| Bina | Yalıtım eksikliği, pencere ve kapı sızıntıları | Hızlı soğuma, cereyan |

## İyileştirme sırası

1. **Ucuz ve hızlı adımlar:** Hava alma, basınç kontrolü, peteklerin önünü açma, sıcaklık ve termostat ayarları.
2. **Bakım:** Kombi bakımı ve yanma ayarı kontrolü.
3. **Tesisat:** Gerekirse petek temizliği, filtre ve balans ayarı.
4. **Bina:** Pencere contaları, kapı altı sızıntıları, petek arkası yansıtıcı; uzun vadede yalıtım.

## Ölçerek ilerleyin

Değişikliklerin etkisini görmek için benzer dış sıcaklıklardaki tüketimi ve evin ısınma süresini not edin. Tek seferde birden fazla değişiklik yapmak hangi adımın işe yaradığını görmeyi zorlaştırır.`,
    faq: [
      ['Kombiyi değiştirmek verimi artırır mı?', 'Eski ve konvansiyonel bir kombinin yerine doğru kapasitede yoğuşmalı kombi verimi artırabilir; ancak tesisat ve bina kaynaklı kayıplar giderilmezse beklenen kazanç azalır.'],
      ['Isı kaybı en çok nereden olur?', 'Binaya göre değişir; yalıtımsız dış duvarlar, çatı ve pencereler genellikle en büyük paya sahiptir.'],
    ],
  },
];
