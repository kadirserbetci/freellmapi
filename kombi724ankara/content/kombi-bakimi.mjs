// Kombi bakımı bilgi merkezi. Mevsimsel ve sıklık odaklı yazılar blogdadır (kış öncesi bakım, bakım sıklığı).

export const maintenance = [
  {
    slug: 'kombi-bakimi-nasil-yapilir',
    title: 'Kombi bakımı nasıl yapılır?',
    desc: 'Kombi bakımında neler yapılır? Profesyonel bakımın adımları: yanma odası, brülör, eşanjör, elektrotlar, sifon, genleşme tankı, baca gazı analizi ve güvenlik testleri.',
    image: 'kombi-teknisyen-kontrol', imageAlt: 'Kombiyi kontrol eden teknisyen',
    service: 'kombi-bakimi',
    parts: ['bruler', 'ana-esanjor', 'atesleme-elektrodu', 'iyonizasyon-elektrodu', 'genlesme-tanki', 'kondens-sifonu'],
    related: ['kombi-bakimi/bakimin-onemi', 'kombi-bakimi/baca-gazi-analizi-nedir', 'kombi-bakimi/yogusmali-kombi-bakimi'],
    body: `## Bakımın kapsamı

Profesyonel bir kombi bakımı yalnızca “toz almak” değildir; cihazın güvenli, verimli ve kılavuzdaki değerlere uygun çalıştığının doğrulanmasıdır. Aşağıdaki liste genel bir bakımın adımlarını gösterir; kapsam cihaz tipine göre değişir.

## Kontrol listesi

1. **Ön görüşme:** Kullanıcıdan son dönemdeki sorunlar, sesler, hata kodları ve basınç davranışı dinlenir.
2. **Dış kontroller:** Gaz, su ve elektrik bağlantıları; baca bağlantısı ve baca ucu; kombinin altındaki vana ve rakorlar.
3. **Çalışma testi (açmadan önce):** Isıtma ve sıcak su modlarında çalışma, ateşleme, alev kararlılığı.
4. **Yanma odası:** Kapak açılır; brülör, ana eşanjör (yanma tarafı), ateşleme ve iyonizasyon elektrotları kontrol edilir, gerekirse temizlenir.
5. **Contalar:** Yanma odası ve baca contalarının sağlamlığı.
6. **Fan ve hava yolu:** Fan, prosestat hortumları veya fan devri.
7. **Hidrolik grup:** Pompa, üç yollu vana, akış sensörü, emniyet ventili ve purjörde kaçak ve çalışma kontrolü.
8. **Genleşme tankı:** Ön basınç kontrolü ve gerekirse ayarı.
9. **Yoğuşmalı kombilerde:** Sifonun sökülüp temizlenmesi, gider hattının kontrolü.
10. **Filtreler:** Şebeke suyu giriş süzgeci ve varsa tesisat filtresi.
11. **Baca gazı analizi:** CO, CO₂/O₂ ve atık gaz sıcaklığının ölçülmesi, üretici değerleriyle karşılaştırılması.
12. **Güvenlik testleri:** Alev denetimi ve güvenlik zincirinin doğru tepki verdiğinin kontrolü.
13. **Son kontrol ve rapor:** Basınç ayarı, sızdırmazlık, kullanıcıya bulguların ve önerilerin aktarılması.

## Bakımdan sonra

Bakım kayıt altına alınmalı; değişen parçalar ve ölçüm değerleri not edilmelidir. Bakım sırasında fark edilen ancak hemen yapılması gerekmeyen işlemler (ör. ileride değişmesi gereken bir parça) ayrıca belirtilmelidir.

> [!dikkat] Kombi bakımı gaz, yanma ve elektrik sistemlerine müdahale içerdiği için yetkin personel tarafından yapılmalıdır. Kullanıcının yapabileceği işlemler basınç kontrolü ve peteklerin havasını almakla sınırlıdır.`,
    faq: [
      ['Bakımda parça değişir mi?', 'Her bakımda değişmez. Kontrollerde aşınmış veya arızalı bir parça bulunursa ücreti işlemden önce bildirilerek onayınızla değiştirilir.'],
      ['Bakım sırasında evde bulunmam gerekir mi?', 'Evet; cihazın geçmişini aktarmanız ve bakım sonunda bulguları dinlemeniz faydalıdır.'],
    ],
  },
  {
    slug: 'bakimin-onemi',
    title: 'Kombi bakımı neden önemlidir?',
    desc: 'Kombi bakımı neden önemli? Güvenlik, verim, arıza önleme, cihaz ömrü ve garanti açısından periyodik bakımın faydaları; bakım yapılmadığında ne olur?',
    image: 'servis-ziyareti', imageAlt: 'Servis ziyaretine gelen teknisyen',
    service: 'kombi-bakimi',
    related: ['kombi-bakimi/bakimsiz-kombide-gorulen-sorunlar', 'kombi-bakimi/kombi-bakimi-nasil-yapilir', 'kombi-kullanimi/kombi-bakimi-ne-zaman-yapilir'],
    body: `## Dört temel neden

### 1. Güvenlik
Bakımda yanma kalitesi ölçülür, baca ve contaların sızdırmazlığı kontrol edilir, güvenlik düzeneklerinin doğru tepki verdiği doğrulanır. Karbon monoksit riski taşıyan sorunlar çoğu zaman belirti vermeden gelişir; bu nedenle düzenli kontrol önemlidir.

### 2. Verim
Kirli bir eşanjör ve bozuk bir gaz-hava oranı, aynı ısı için daha fazla gaz harcanması demektir. Bakım, cihazın üretici değerlerine yakın çalışmasını sağlar.

### 3. Arızaların önlenmesi
Tıkanmaya başlamış bir sifon, aşınmış bir elektrot veya ön basıncı düşmüş bir genleşme tankı, kış ortasında arızaya dönüşmeden yaz ve sonbahar aylarında giderilebilir.

### 4. Cihaz ömrü
Kireç, kurum ve çamurun erken fark edilmesi; eşanjör, pompa ve kart gibi pahalı parçaların korunmasına yardımcı olur.

## Garanti

Bazı üreticiler garantinin devamını yıllık bakım şartına bağlar ve bu bakımın kendi yetkili servisleri tarafından yapılmasını ister. Garanti süresi devam eden cihazlarda garanti belgesindeki koşulları kontrol edin.

## Ne zaman?

Genel öneri yılda bir kez, ısıtma sezonu öncesindedir. Bakım sıklığıyla ilgili ayrıntılar için [kombi bakımı ne sıklıkla yapılmalı](/blog/kombi-bakimi-ne-siklikla-yapilmali/) yazımıza bakabilirsiniz.`,
    faq: [
      ['Kombi çalışıyorsa bakım gerekir mi?', 'Evet. Çalışan bir kombide de verim kaybı, kurumlanma veya güvenlik açısından önemli değişiklikler olabilir; bunlar ancak ölçümle görülür.'],
      ['Bakım faturayı düşürür mü?', 'Verim kaybına yol açan sorunlar giderildiğinde tüketim azalabilir; ne kadar azalacağı cihazın durumuna bağlıdır.'],
    ],
  },
  {
    slug: 'yogusmali-kombi-bakimi',
    title: 'Yoğuşmalı kombi bakımı',
    desc: 'Yoğuşmalı kombi bakımında neler farklıdır? Sifon ve yoğuşma gideri temizliği, eşanjörün yoğuşma tarafı, ön karışımlı brülör, CO₂ ayarı ve baca eğimi kontrolü.',
    image: 'kondens-isitici-kablo', imageAlt: 'Yoğuşmalı kombinin kondens gider borusu',
    highlight: ['yogusma'],
    service: 'kombi-bakimi',
    parts: ['kondens-sifonu', 'yogusma-gideri', 'ana-esanjor', 'bruler', 'fan-motoru'],
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'kombi-kullanimi/yogusmali-kombi-nasil-kullanilir', 'kombi-bakimi/baca-gazi-analizi-nedir'],
    body: `## Yoğuşmalı kombiye özgü kontroller

Yoğuşmalı kombilerde standart bakım adımlarına ek olarak aşağıdaki noktalar önem kazanır:

1. **Kondens sifonu:** Sökülür, içindeki tortu temizlenir, yeniden suyla doldurularak takılır. Boş bırakılan sifon atık gazın gider hattına kaçmasına yol açabilir.
2. **Yoğuşma gideri:** Eğimi, bağlantıları ve donmaya karşı güzergâhı kontrol edilir.
3. **Eşanjörün yoğuşma tarafı:** Yoğuşma suyunun taşıdığı tortu eşanjör kanallarında birikebilir; üretici talimatına göre temizlenir.
4. **Brülör ve contalar:** Ön karışımlı brülör yüzeyi ve brülör kapağı contaları kontrol edilir; bazı modellerde sökülen contaların yenilenmesi önerilir.
5. **Elektrot aralığı:** Ateşleme/iyonizasyon elektrotlarının konumu kılavuz değerine göre kontrol edilir.
6. **Yanma ayarı:** CO₂ veya O₂ değeri en düşük ve en yüksek güçte ölçülür; gerekiyorsa üreticinin yöntemine göre ayarlanır.
7. **Baca:** Kombiye doğru eğim ve bağlantı contaları kontrol edilir.

## Neden daha hassas?

Yoğuşmalı kombilerin yüksek verimi, gaz-hava oranının dar bir aralıkta tutulmasına ve yoğuşma suyunun sorunsuz tahliyesine bağlıdır. Bu iki noktadaki küçük bozulmalar hem verimi düşürür hem de kilitlenmelere yol açar.

> [!bilgi] Yoğuşmalı kombilerde yanma ayarı ölçüm cihazı olmadan yapılmamalıdır. Gaz valfi üzerindeki ayar noktalarına “kulakla” veya “alev rengine bakarak” müdahale edilmez.`,
    faq: [
      ['Yoğuşmalı kombi bakımı daha uzun mu sürer?', 'Sifon, gider ve yanma ayarı kontrolleri nedeniyle konvansiyonel kombiye göre biraz daha uzun sürebilir.'],
      ['Sifonu kendim temizleyebilir miyim?', 'Sifon kombinin kapağı açılarak sökülür ve yeniden suyla doldurulması gerekir; bu nedenle bakımda yapılması önerilir.'],
    ],
  },
  {
    slug: 'bakimsiz-kombide-gorulen-sorunlar',
    title: 'Bakımsız kombide görülen sorunlar',
    desc: 'Bakım yapılmayan kombide zamanla hangi sorunlar ortaya çıkar? Kurumlanma, kireç, ateşleme sorunları, sifon tıkanması, genleşme tankı ve güvenlik riskleri.',
    image: 'saha-revizyon', imageAlt: 'Ön kapağı açılmış, bakım gerektiren bir kombi',
    service: 'kombi-bakimi',
    parts: ['ana-esanjor', 'bruler', 'atesleme-elektrodu', 'kondens-sifonu', 'genlesme-tanki'],
    related: ['kombi-bakimi/bakimin-onemi', 'kombi-bakimi/kombi-ic-temizligi-ve-revizyon-farki', 'kombi-arizalari/kombi-fazla-gaz-yakiyor'],
    body: `## Zamanla gelişen sorunlar

| Sorun | Nasıl gelişir? | Sonuç |
| --- | --- | --- |
| Eşanjörde kurum | Yanma tarafında toz ve kurum birikir | Verim düşer, tüketim artar |
| Elektrotlarda aşınma | Uçlar oksitlenir, aralık açılır | Ateşleme ve alev algılama hataları |
| Brülör kirlenmesi | Delikler kısmen tıkanır | Düzensiz alev, ses, CO riski |
| Sifon tıkanması | Tortu birikir | Kilitlenme, su sızıntısı |
| Genleşme tankı ön basıncı | Zamanla düşer | Basınç dalgalanması, ventilden su |
| Conta yaşlanması | Isı ile sertleşir | Sızdırmazlık kaybı |
| Fan kirlenmesi | Pervanede birikinti | Ses, hava akışı hataları |

## Sessiz riskler

Bazı sorunlar kullanıcı tarafından fark edilmez: bozulan yanma ayarı, baca contasındaki küçük bir sızıntı veya düşen alev sinyali gibi. Bunlar ancak ölçüm ve kontrolle ortaya çıkar. Bu nedenle “kombi çalışıyor, bakım gerekmez” düşüncesi yanıltıcıdır.

## Ne zaman revizyon gerekir?

Uzun süre bakım görmemiş ve birden fazla sorun biriktirmiş cihazlarda standart bakım yeterli olmayabilir; kapsamlı iç temizlik ve parça yenilemeyi içeren [revizyon](/kombi-teknik-bilgi-merkezi/kombi-bakimi/kombi-ic-temizligi-ve-revizyon-farki/) gündeme gelir.`,
    faq: [
      ['Kaç yıl bakım yapılmazsa sorun çıkar?', 'Kesin bir süre yoktur; kullanım yoğunluğuna, su kalitesine ve cihaz tipine bağlıdır. Belirtiler genellikle sessizce birikir.'],
      ['Bakımsız kombi tehlikeli midir?', 'Bakımsızlık, yanma ve sızdırmazlık sorunlarının fark edilmemesine yol açabilir. Karbon monoksit dedektörü ve düzenli bakım önerilir.'],
    ],
  },
  {
    slug: 'baca-gazi-analizi-nedir',
    title: 'Baca gazı analizi nedir?',
    desc: 'Kombi baca gazı analizi nedir? CO, CO₂, O₂ ve atık gaz sıcaklığı ölçümü, ölçümün neden yapıldığı, sonuçların yorumlanması ve yanma ayarıyla ilişkisi.',
    highlight: ['baca-sistemi', 'bruler'],
    service: 'kombi-bakimi',
    parts: ['baca-sistemi', 'bruler', 'gaz-valfi', 'fan-motoru'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'kombi-bakimi/kombi-bakimi-nasil-yapilir'],
    body: `## Ne ölçülür?

Baca gazı analizi, kombinin baca bağlantısındaki ölçüm noktasından alınan atık gaz örneğinin bir analiz cihazıyla incelenmesidir. Genellikle şu değerler ölçülür:

| Değer | Neyi anlatır? |
| --- | --- |
| CO (karbon monoksit) | Yanmanın ne kadar tam olduğunu; yüksekse eksik yanma vardır |
| CO₂ (karbondioksit) veya O₂ (oksijen) | Gaz-hava oranını; fazla veya az hava olup olmadığını |
| Atık gaz sıcaklığı | Isının ne kadarının bacadan kaçtığını |
| Hesaplanan verim (cihaza göre) | Yaklaşık yanma verimini |

Bazı analizlerde ayrıca yanma havası tarafında atık gaz geri dönüşü olup olmadığı kontrol edilir.

## Neden önemlidir?

- **Güvenlik:** Yüksek CO, sağlık açısından tehlikeli bir yanma sorununu gösterir.
- **Verim:** Yanlış gaz-hava oranı verimi düşürür ve eşanjörü kurumlandırır.
- **Doğru ayar:** Yoğuşmalı kombilerde gaz ayarı, ölçülen CO₂/O₂ değerine göre yapılır.

## Sonuçlar nasıl değerlendirilir?

Ölçülen değerler, cihazın kılavuzunda belirtilen aralıklarla karşılaştırılır. Aynı değer bir modelde normal, başka bir modelde ayar gerektiren bir durum olabilir; bu nedenle genel bir “doğru sayı” yoktur.`,
    faq: [
      ['Baca gazı analizi her bakımda yapılmalı mı?', 'Yapılması önerilir; özellikle yoğuşmalı kombilerde ve yanma parçalarına müdahale edildikten sonra.'],
      ['Analiz sonucu kötü çıkarsa ne olur?', 'Nedene göre brülör ve eşanjör temizliği, baca kontrolü, elektrot veya gaz ayarı yapılır; tehlikeli bir değer varsa cihaz düzeltilene kadar kullanılmamalıdır.'],
    ],
  },
  {
    slug: 'servis-gelmeden-once-yapilacaklar',
    title: 'Servis gelmeden önce yapılacaklar',
    desc: 'Kombi servisi gelmeden önce neler hazırlanmalı? Hata kodu ve model bilgisi, basınç kaydı, kombiye erişim, belgeler; arızanın hızlı tespiti için pratik liste.',
    image: 'kombi-alt-kontrol', imageAlt: 'Kombinin alt bağlantılarını kontrol eden teknisyen',
    service: 'kombi-ariza-tespiti',
    related: ['kombi-bakimi/kombi-bakimi-nasil-yapilir', 'kombi-arizalari/kombi-hata-kodu-veriyor'],
    body: `## Bilgileri hazırlayın

- **Marka ve model:** Kombinin ön yüzünde veya alt kısmındaki etiketten.
- **Hata kodu:** Ekranda göründüğü gibi; mümkünse fotoğrafı.
- **Belirtiler:** Ne zaman başladı, hangi modda oluyor (ısıtma/sıcak su), ses veya koku var mı?
- **Basınç kaydı:** Son günlerdeki basınç değerleri.
- **Geçmiş:** Son bakım tarihi, daha önce değişen parçalar, garanti durumu.

Bu bilgileri servis kaydı formunda veya WhatsApp mesajınızda iletmeniz, doğru parçayla gelinmesine ve ziyaret süresinin kısalmasına yardımcı olur.

## Erişimi kolaylaştırın

- Kombinin önündeki ve altındaki alanı boşaltın.
- Kombi bir dolap içindeyse kapaklarını açın.
- Balkondaki kombilerde zemini ıslanmaya karşı koruyun.
- Evcil hayvanları çalışma alanından uzak tutun.

## Kendiniz denemeyin

Servis gelmeden önce kombinin kapağını açmayın, gaz veya elektrik bağlantılarını kurcalamayın. Bu, hem güvenlik riski oluşturur hem de arıza tespitini zorlaştırabilir.

> [!guvenli] Güvenle yapabilecekleriniz: basıncı kontrol etmek, gaz vanasının açık olduğunu görmek, bir kez reset denemek ve sonucu not etmek.`,
    faq: [
      ['Model bilgisini nerede bulabilirim?', 'Kombinin ön kapağında, alt kısmında veya kapağın iç tarafındaki bilgi etiketinde; ayrıca garanti belgesinde yazar.'],
      ['Fotoğraf göndermek faydalı mı?', 'Evet. Ekrandaki kodun, kombinin genel görünümünün ve varsa su sızıntısının fotoğrafı tespiti hızlandırır.'],
    ],
  },
  {
    slug: 'kombi-ic-temizligi-ve-revizyon-farki',
    title: 'Kombi bakımı ile revizyonu arasındaki fark',
    desc: 'Kombi bakımı ile kombi revizyonu arasındaki fark nedir? Kapsam, süre, hangi durumda hangisinin gerektiği ve revizyonun yeni kombi almaya göre değerlendirilmesi.',
    image: 'saha-revizyon', imageAlt: 'Revizyon için ön kapağı açılmış kombi',
    service: 'kombi-revizyonu',
    related: ['kombi-bakimi/bakimsiz-kombide-gorulen-sorunlar', 'kombi-bakimi/kombi-bakimi-nasil-yapilir'],
    body: `## Kısaca

| | Periyodik bakım | Revizyon |
| --- | --- | --- |
| Amaç | Çalışan cihazı kontrol etmek, temizlemek, ayarlamak | Yıpranmış cihazı kapsamlı biçimde elden geçirmek |
| Sıklık | Yılda bir | Gerektiğinde (genellikle yıllar içinde bir kez) |
| Kapsam | Kontrol, temizlik, ölçüm, ayar | Bakım + kapsamlı söküm, iç temizlik, yıpranmış parçaların toplu yenilenmesi |
| Parça değişimi | Gerekirse tekil | Planlı ve çoklu |
| Süre | Birkaç saat | Daha uzun; parça temini gerekebilir |

## Revizyon ne zaman düşünülür?

- Cihaz uzun süre bakımsız kalmışsa
- Birden fazla parçada aşınma ve sık arıza varsa
- Eşanjör ve hidrolik grupta ağır kireç/çamur birikmişse
- Cihazın yeniden güvenilir hale getirilmesi, yeni cihaz almaya göre mantıklıysa

## Revizyon mu, yeni kombi mi?

Karar; cihazın yaşı, parça bulunabilirliği, yapılacak işlemlerin toplam maliyeti ve yeni bir cihazın sağlayacağı verim kazancı birlikte değerlendirilerek verilmelidir. Revizyon öncesinde yapılacak işlemler ve ücreti açıkça bildirilmelidir.`,
    faq: [
      ['Revizyon kombinin ömrünü uzatır mı?', 'Yıpranmış parçaların yenilenmesi ve iç temizlik, cihazın güvenilir çalışma süresini uzatabilir; ancak ana gövde ve eşanjörün durumu belirleyicidir.'],
      ['Revizyon her kombiye yapılabilir mi?', 'Parçaları temin edilebilen ve ana bileşenleri sağlam cihazlara yapılabilir. Değerlendirme yerinde yapılır.'],
    ],
  },
];
