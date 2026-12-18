// Kombi kullanım rehberi — günlük kullanım soruları, sade Türkçe, adım adım.
// Düğme ve menü adları modele göre değiştiğinden genel ifade kullanılır; kılavuz esastır.

const MODEL_NOTE = '> [!bilgi] Düğmelerin yeri, simgeler ve menü adları markaya ve modele göre değişir. Burada genel adımları anlattık; kombinizin kullanma kılavuzu her zaman esastır.';

export const usage = [
  {
    slug: 'kombi-nasil-acilir',
    title: 'Kombi nasıl açılır?',
    desc: 'Kombi nasıl açılır? Elektrik ve gaz kontrolü, açma düğmesi, basınç kontrolü, mod seçimi ve ilk çalıştırmada dikkat edilmesi gerekenler; adım adım.',
    image: 'kombi-panel-ekran', imageAlt: 'Kombi kontrol panelinde düğmeye basılması',
    parts: ['manometre', 'elektronik-ana-kart'],
    related: ['kombi-kullanimi/kombi-nasil-kapatilir', 'kombi-kullanimi/kombi-kis-moduna-nasil-alinir', 'kombi-kullanimi/kombi-basinci-nasil-kontrol-edilir'],
    body: `## Açmadan önce

1. **Elektrik:** Kombinin fişinin prize takılı olduğunu ve prizde elektrik bulunduğunu kontrol edin.
2. **Gaz:** Kombinin altındaki gaz vanasının açık olduğundan emin olun. Vana kolu boruya **paralel** ise açık, **dik** ise kapalıdır.
3. **Basınç:** Manometrede (ya da ekranda) basıncın soğuk kombide 1–1,5 bar aralığında olduğuna bakın. Düşükse [basıncı ayarlayın](/kombi-teknik-bilgi-merkezi/kombi-kullanimi/kombi-basinci-nasil-ayarlanir/).

## Açma

1. Kombinin **açma-kapama** düğmesine basın (bazı modellerde bu bir mod düğmesidir; bazılarında ayrı bir şalter bulunur).
2. Ekran açıldığında kısa bir başlangıç testi görülebilir.
3. İstediğiniz modu seçin: yalnızca **sıcak su** (yaz) ya da **sıcak su + ısıtma** (kış).
4. Kalorifer ve sıcak su sıcaklıklarını ayarlayın.

## İlk çalıştırmada

Uzun süre kapalı kalan bir kombi ilk çalıştırmada birkaç kez ateşleme deneyebilir; gaz hattındaki hava çıkınca normale döner. Ateşleme hatası tekrar ederse bir kez reset deneyin, düzelmezse servis çağırın.

${MODEL_NOTE}`,
    faq: [
      ['Gaz vanası açık mı kapalı mı nasıl anlarım?', 'Çoğu vanada kol boru doğrultusundaysa açık, boruya dik duruyorsa kapalıdır.'],
      ['Kombi açılınca neden hemen yanmaz?', 'Önce güvenlik kontrolleri ve fan ön havalandırması yapılır; bu birkaç saniye sürer. Ayrıca bir ısıtma veya sıcak su talebi olması gerekir.'],
    ],
  },
  {
    slug: 'kombi-nasil-kapatilir',
    title: 'Kombi nasıl kapatılır?',
    desc: 'Kombi nasıl kapatılır? Bekleme konumu, yalnızca ısıtmanın kapatılması, elektriğin ve gazın kesilmesi; hangi durumda hangisinin tercih edilmesi gerektiği.',
    parts: ['sirkulasyon-pompasi'],
    related: ['kombi-kullanimi/kombi-yazin-kapatilir-mi', 'kombi-kullanimi/kombi-uzun-sure-kullanilmayacaksa', 'kombi-kullanimi/kombi-gece-kapatilmali-mi'],
    body: `## Üç farklı “kapatma”

| Ne yapıyorsunuz? | Nasıl? | Ne zaman? |
| --- | --- | --- |
| Yalnızca ısıtmayı kapatmak | Yaz moduna almak veya kalorifer ayarını kapatmak | Bahar ve yaz aylarında |
| Bekleme (stand-by) | Kombinin kapatma düğmesi; elektrik ve gaz açık kalır | Kısa süreli kullanılmayacaksa |
| Tamamen kapatmak | Kapatma düğmesi + elektriğin ve gazın kesilmesi | Taşınma, uzun süreli yokluk (donma riski yoksa), servis öncesi |

## Bekleme konumunun faydası

Bekleme konumunda kombi ısıtma veya sıcak su yapmaz, ancak **donma koruması** ve **pompa sıkışma önleme** gibi korumalar çalışmaya devam eder. Bu nedenle çoğu durumda kombiyi tamamen kapatmak yerine bekleme konumuna almak daha doğrudur.

## Tamamen kapatma adımları

1. Kombiyi kapatma düğmesiyle kapatın.
2. Fişini prizden çekin (veya bağlı olduğu sigortayı kapatın).
3. Kombinin altındaki gaz vanasını kapatın.

> [!dikkat] Kış aylarında, özellikle kombi balkon gibi soğuk bir alandaysa, kombinin elektriğini ve gazını kesmek donma riski doğurur. Uzun süre evde olmayacaksanız [kombi uzun süre kullanılmayacaksa](/kombi-teknik-bilgi-merkezi/kombi-kullanimi/kombi-uzun-sure-kullanilmayacaksa/) rehberine bakın.

${MODEL_NOTE}`,
    faq: [
      ['Kombiyi prizden çekmek zarar verir mi?', 'Zarar vermez; ancak donma koruması ve pompa koruması çalışamaz. Kısa süreler için bekleme konumu tercih edilmelidir.'],
      ['Gaz kokusu varsa kombiyi nasıl kapatmalıyım?', 'Elektrik düğmelerine dokunmayın, ana gaz vanasını kapatın, pencereleri açın, binayı terk edin ve dışarıdan 187’yi arayın.'],
    ],
  },
  {
    slug: 'kombi-kis-moduna-nasil-alinir',
    title: 'Kombi kış moduna nasıl alınır?',
    desc: 'Kombi kış moduna nasıl alınır? Kış (ısıtma + sıcak su) modunun seçilmesi, kalorifer sıcaklığı ayarı, termostat ve sezon başında yapılması gereken kontroller.',
    image: 'termostat-ayari', imageAlt: 'Oda termostatının ayarlanması',
    parts: ['manometre'],
    related: ['kombi-kullanimi/kombi-yaz-modunda-nasil-kullanilir', 'kombi-kullanimi/petek-sicakligi-nasil-ayarlanir', 'kombi-bakimi/kis-oncesi-kombi-hazirligi'],
    body: `## Kış modu nedir?

Kış modunda kombi hem **kalorifer (ısıtma)** hem **sıcak su** hizmeti verir. Ekranda genellikle hem petek hem musluk simgesi görünür. Bazı modellerde ayrı bir mod düğmesi, bazılarında kalorifer sıcaklık düğmesinin “kapalı” konumundan çevrilmesi yeterlidir.

## Adım adım

1. Basıncı kontrol edin; soğukken 1–1,5 bar olmalıdır.
2. Mod düğmesiyle **kış / ısıtma + sıcak su** modunu seçin.
3. Kalorifer sıcaklığını ayarlayın. Başlangıç için konvansiyonel kombilerde orta değerler, yoğuşmalı kombilerde mümkün olduğunca düşük değerler uygundur; ev ısınmazsa kademeli artırın.
4. Oda termostatı varsa pilini kontrol edip istediğiniz oda sıcaklığına ayarlayın.
5. Petek vanalarının açık olduğunu kontrol edin.

## Sezonun ilk günleri

- Peteklerden ses geliyorsa veya üstleri soğuksa **havasını alın**, ardından basıncı tamamlayın.
- Yaz boyunca çalışmayan pompa sıkışmışsa kombi kısa sürede aşırı ısınma hatası verebilir; bu durumda servis çağırın.
- Sezon öncesi bakım yaptırmadıysanız şimdi iyi bir zamandır.

${MODEL_NOTE}`,
    faq: [
      ['Kış modunda kombi sürekli mi çalışır?', 'Hayır. Isıtma talebi (termostat veya kazan suyu sıcaklığı) olduğunda çalışır, gerisinde bekler.'],
      ['Kış moduna geçince petekler ısınmıyorsa?', 'Termostat ayarını, petek vanalarını ve basıncı kontrol edin; peteklerin havasını alın. Sorun sürerse arıza rehberimize bakın.'],
    ],
  },
  {
    slug: 'kombi-yaz-modunda-nasil-kullanilir',
    title: 'Kombi yaz modunda nasıl kullanılır?',
    desc: 'Kombi yaz modu nedir, nasıl kullanılır? Yalnızca sıcak su modu, sıcak su sıcaklığı, elektriği açık bırakmanın önemi ve yaz aylarında kombinin korunması.',
    image: 'dus-sicak-su', imageAlt: 'Duşta akan sıcak su',
    parts: ['sirkulasyon-pompasi', 'plakali-esanjor'],
    related: ['kombi-kullanimi/kombi-yazin-kapatilir-mi', 'kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'kombi-kullanimi/kombi-kis-moduna-nasil-alinir'],
    body: `## Yaz modu

Yaz modunda kombi yalnızca **sıcak su** üretir; ısıtma devresi devre dışıdır. Ekranda genellikle yalnızca musluk simgesi görünür. Musluk açıldığında kombi yanar, kapandığında söner.

## Nasıl geçilir?

Mod düğmesiyle **yaz / yalnızca sıcak su** seçeneğini seçin ya da kalorifer sıcaklık düğmesini “kapalı” konumuna getirin (modele göre).

## Yaz modunda öneriler

- **Sıcak su sıcaklığı:** Yazın şebeke suyu daha ılık olduğundan sıcak su ayarını biraz düşürmek konforu bozmaz, kireç oluşumunu yavaşlatır. Çoğu ev için 40–50 °C yeterlidir.
- **Elektriği açık bırakın:** Kombi yaz modunda da pompayı belirli aralıklarla kısa süre çalıştırarak sıkışmayı önler. Elektrik kesik kalırsa sonbaharda pompa sıkışmış olabilir.
- **Basıncı ara sıra kontrol edin:** Isıtma çalışmasa da tesisatta kaçak varsa basınç düşer.

> [!guvenli] Yaz ayları, ısıtma sezonu öncesi kombi bakımı ve petek temizliği için en uygun zamandır; servis yoğunluğu da daha azdır.

${MODEL_NOTE}`,
    faq: [
      ['Yaz modunda kombi gaz harcar mı?', 'Yalnızca sıcak su kullanıldığında harcar. Bekleme sırasında gaz tüketimi yoktur.'],
      ['Yaz modunda petekler neden ılık oluyor?', 'Sıcak su kullanırken peteklerin ısınması üç yollu vanada sorun olduğunu gösterebilir; kontrol ettirin.'],
    ],
  },
  {
    slug: 'kombi-basinci-nasil-kontrol-edilir',
    title: 'Kombi basıncı nasıl kontrol edilir?',
    desc: 'Kombi basıncı ne zaman ve nasıl kontrol edilir? Soğuk ve sıcak basınç farkı, kontrol sıklığı, basınç kaydı tutma ve hangi değerlerin sorun işareti olduğu.',
    image: 'termomanometre', imageAlt: 'Basınç göstergesi',
    parts: ['manometre', 'su-basinc-sensoru', 'genlesme-tanki'],
    related: ['kombi-kullanimi/kombide-basinc-nasil-okunur', 'kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali', 'kombi-kullanimi/kombi-basinci-nasil-ayarlanir'],
    body: `## Ne zaman kontrol etmeli?

- **Isıtma sezonu boyunca haftada bir**, kombi soğukken (örneğin sabah ısıtma başlamadan veya kombi bir süre çalışmadıktan sonra).
- Peteklerin **havasını aldıktan sonra** mutlaka.
- Kombi **düşük basınç uyarısı** verdiğinde.
- Kombinin altında **su izi** gördüğünüzde.

## Neye bakmalı?

1. **Soğuk basınç:** Çoğu kombi için 1–1,5 bar.
2. **Çalışırken basınç:** Isınınca birkaç onda bir bar yükselmesi normaldir; genellikle 2 bar civarını geçmemelidir.
3. **Değişim hızı:** Basınç birkaç günde bir düşüyorsa kaçak, ısınınca 2,5 barı aşıyorsa genleşme tankı sorunu düşünülür.

## Basınç kaydı tutun

Aşağıdaki gibi basit bir not, servis teknisyeninin işini çok kolaylaştırır:

| Tarih | Saat | Kombi durumu | Basınç |
| --- | --- | --- | --- |
| Pazartesi | 07:00 | Soğuk | 1,3 bar |
| Pazartesi | 21:00 | Çalışıyor | 1,8 bar |
| Perşembe | 07:00 | Soğuk | 1,0 bar |

Bu örnekte üç günde 0,3 bar düşüş, incelenmesi gereken bir kaçağa işaret eder.

${MODEL_NOTE}`,
    faq: [
      ['Basıncı kombi sıcakken kontrol etsem olur mu?', 'Olur ama değer daha yüksek görünür. Karşılaştırma için her zaman aynı koşulda, tercihen soğukken bakın.'],
      ['Dijital ekranda basınç görünmüyorsa?', 'Bazı modellerde basınç bir tuşla veya bilgi menüsünden görüntülenir; bazılarında yalnızca kombinin altındaki manometrede bulunur.'],
    ],
  },
  {
    slug: 'kombi-basinci-nasil-ayarlanir',
    title: 'Kombi basıncı nasıl ayarlanır?',
    desc: 'Kombi basıncı nasıl yükseltilir? Doldurma musluğunun bulunması, adım adım su ekleme, fazla basıncın düşürülmesi ve basınç ayarında yapılan yaygın hatalar.',
    highlight: ['doldurma-muslugu', 'manometre'],
    parts: ['doldurma-muslugu', 'manometre', 'su-basinc-sensoru'],
    faults: ['kombi-basinc-dusuruyor', 'kombi-dusuk-basincta-calismiyor'],
    related: ['kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali', 'kombi-kullanimi/kombide-basinc-nasil-okunur', 'kombi-arizalari/kombi-su-eksiltiyor'],
    body: `## Basıncı yükseltmek (su eklemek)

1. **Kombiyi kapatın veya soğumasını bekleyin.** Basınç soğukken ayarlanmalıdır.
2. **Doldurma musluğunu bulun.** Çoğu kombide cihazın alt kısmında, bağlantıların arasında mavi/siyah küçük bir vana kolu veya çevirmeli bir düğmedir. Bazı modellerde ayrı bir doldurma hortumu bulunur.
3. **Musluğu yavaşça açın** ve manometreyi izleyin. Suyun tesisata girdiğini hafif bir akış sesinden anlayabilirsiniz.
4. **1–1,5 bara ulaşınca musluğu tamamen kapatın.**
5. Kombiyi açın; düşük basınç uyarısı kaldıysa normal çalışmaya döner. Gerekirse reset edin.
6. Birkaç dakika sonra basıncın sabit kaldığından emin olun.

## Basıncı düşürmek

Basınç fazla yükseldiyse (örneğin 2,5 bar), kombiyi kapatın ve bir peteğin **hava alma tapasından** kısa süreliğine su alarak basıncı düşürün. Akan su sıcak olabilir; bez ve kap kullanın. Ardından basıncın 1,5 bar civarında olduğunu kontrol edin.

## Yaygın hatalar

- Basıncı kombi sıcakken ayarlamak (soğuyunca düşer).
- Doldurma musluğunu tam kapatmamak (basınç kendiliğinden yükselir).
- Sık sık su eklemeyi alışkanlık haline getirmek (kaçak bulunmalıdır).

> [!dikkat] Doldurma musluğunu bulamıyor veya emin olamıyorsanız, kombinin üzerindeki diğer vanaları (gaz vanası dahil) kurcalamayın; servis desteği isteyin.

${MODEL_NOTE}`,
    faq: [
      ['Kombi basıncı kaç bara ayarlanmalı?', 'Soğuk tesisatta çoğu kombi için 1–1,5 bar. Kesin değer için kılavuza bakın; çok katlı binada yüksek tesisatlarda farklı değer önerilebilir.'],
      ['Ne sıklıkla su eklemek normal?', 'Sezonda birkaç kez küçük eklemeler olabilir. Haftalık veya aylık ekleme ihtiyacı bir kaçağı gösterir.'],
    ],
  },
  {
    slug: 'kombi-sicakligi-nasil-ayarlanir',
    title: 'Kombi sıcaklığı nasıl ayarlanır?',
    desc: 'Kombi sıcaklık ayarı nasıl yapılır? Kalorifer ve sıcak su sıcaklığı arasındaki fark, önerilen aralıklar, konforu ve tasarrufu dengeleyen ayar mantığı.',
    image: 'kombi-reset-dugmesi', imageAlt: 'Kombi panelinde sıcaklık ekranı ve ayar düğmeleri',
    parts: ['ntc-sensoru', 'elektronik-ana-kart'],
    related: ['kombi-kullanimi/petek-sicakligi-nasil-ayarlanir', 'kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'kombi-nasil-calisir/kombi-sicakligi-nasil-kontrol-eder'],
    body: `## İki ayrı sıcaklık

Kombilerde genellikle iki ayrı sıcaklık ayarı bulunur:

| Ayar | Neyi belirler? | Simge |
| --- | --- | --- |
| Kalorifer (ısıtma) sıcaklığı | Peteklere giden suyun sıcaklığı | Petek / radyatör |
| Sıcak su sıcaklığı | Musluktan gelen suyun sıcaklığı | Musluk / damla |

Bu ayarlar **oda sıcaklığını** doğrudan belirlemez. Oda sıcaklığını kontrol etmenin yolu oda termostatı veya termostatik vanalardır.

## Önerilen başlangıç değerleri

- **Kalorifer:** Konvansiyonel kombilerde 60–70 °C; yoğuşmalı kombilerde ev yeterince ısındığı sürece 50–60 °C gibi daha düşük değerler. Çok soğuk günlerde artırılabilir.
- **Sıcak su:** Çoğu kullanım için 45–50 °C.

## Ayar mantığı

- Ev geç ısınıyorsa kalorifer sıcaklığını **kademeli** artırın (5 °C adımlarla).
- Ev çabuk ısınıp aşırı sıcak oluyorsa kalorifer sıcaklığını düşürün veya oda termostatı kullanın.
- Sıcak suyu musluktan soğuk su karıştırarak kullanıyorsanız, kombideki sıcak su ayarı gereğinden yüksektir.

${MODEL_NOTE}`,
    faq: [
      ['Kombiyi en yüksek sıcaklığa almak tasarruflu mu?', 'Genellikle hayır. Yüksek sıcaklık ısı kayıplarını ve yoğuşmalı kombilerde verim kaybını artırır.'],
      ['Ekranda gördüğüm sıcaklık oda sıcaklığı mı?', 'Çoğu modelde hayır; ekrandaki değer kalorifer suyu veya sıcak su sıcaklığıdır. Oda sıcaklığı termostatta görünür.'],
    ],
  },
  {
    slug: 'petek-sicakligi-nasil-ayarlanir',
    title: 'Petek sıcaklığı nasıl ayarlanır?',
    desc: 'Petek sıcaklığı kaç derece olmalı, nasıl ayarlanır? Kombi kalorifer sıcaklığı, termostatik vanalar, dış hava sıcaklığına göre ayar ve yoğuşmalı kombilerde düşük sıcaklık.',
    image: 'termostatik-vana', imageAlt: 'Peteğe takılı termostatik vana kafası',
    parts: ['ntc-sensoru'],
    related: ['kombi-kullanimi/kombi-sicakligi-nasil-ayarlanir', 'petek-ve-kalorifer-tesisati/termostatik-vana-nedir', 'enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi'],
    body: `## Petek sıcaklığını ne belirler?

Peteklere giden suyun sıcaklığı, kombideki **kalorifer sıcaklık ayarıdır**. Her peteğin ne kadar ısı vereceği ise o peteğin vanası veya **termostatik vanası** ile ayarlanır. Böylece kombiden genel sıcaklığı, vanalardan oda bazında dağılımı kontrol edersiniz.

## Kaç derece olmalı?

Tek doğru bir değer yoktur; dış sıcaklık, binanın yalıtımı ve peteklerin büyüklüğü belirler. Pratik bir yaklaşım:

| Dış hava | Konvansiyonel kombi | Yoğuşmalı kombi |
| --- | --- | --- |
| Ilıman (5–12 °C) | 50–60 °C | 40–50 °C |
| Soğuk (0–5 °C) | 60–70 °C | 50–60 °C |
| Çok soğuk (0 °C altı) | 70 °C ve üzeri | 55–65 °C |

Değerler yön göstermek içindir; evin ısındığı en düşük ayarı bulmak hedeftir.

## Oda bazında ayar

- Az kullanılan odalarda termostatik vanayı düşük kademeye alın; vanaları tamamen kapatmayın (donma ve nem riski).
- Oda termostatının bulunduğu odada termostatik vana varsa yüksek kademede bırakın; aksi halde termostat ile vana birbirini etkiler.

> [!guvenli] Petek yüzeyinin elle dokunulamayacak kadar sıcak olması, kazan suyu sıcaklığının yüksek olduğunu gösterir. Küçük çocuklu evlerde düşük sıcaklıklar güvenlik açısından da avantajlıdır.`,
    faq: [
      ['Petekler sıcak ama ev soğuk, neden?', 'Isı kaybı fazla olabilir (yalıtım, pencere), petekler yetersiz olabilir veya peteğin önü kapalıdır. Ayrıca petek yalnızca üstten ısınıyorsa hava/çamur sorunu vardır.'],
      ['Termostatik vana numaraları kaç derece?', 'Numaraların karşılık geldiği sıcaklık üreticiye göre değişir. Birçok modelde orta kademe yaklaşık 20 °C civarına denk gelir.'],
    ],
  },
  {
    slug: 'oda-termostati-nasil-kullanilir',
    title: 'Oda termostatı nasıl kullanılır?',
    desc: 'Oda termostatı nasıl kullanılır? Termostat tipleri, doğru konum, gündüz-gece programı, kombi ayarlarıyla uyum ve oda termostatının tüketime etkisi.',
    image: 'akilli-termostat', imageAlt: 'Duvara monte dijital oda termostatı',
    parts: ['elektronik-ana-kart'],
    faults: ['kombi-devreye-girmiyor', 'kombi-kisa-araliklarla-calisiyor'],
    related: ['enerji-verimliligi/oda-termostati-tuketimi-nasil-etkiler', 'kombi-kullanimi/kombi-gece-kapatilmali-mi', 'kombi-kullanimi/petek-sicakligi-nasil-ayarlanir'],
    body: `## Oda termostatı ne yapar?

Oda termostatı, bulunduğu odanın sıcaklığını ölçer ve ayarladığınız değerin altına düşünce kombiye “ısıt” der, ulaşınca keser. Böylece kombi, evin gerçek ihtiyacına göre çalışır.

## Termostat tipleri

- **Mekanik/dijital aç-kapa termostat:** Kombiye yalnızca “çalış/dur” bilgisi verir.
- **Programlanabilir termostat:** Gün ve saat bazında farklı sıcaklıklar ayarlanabilir.
- **Kablosuz termostat:** Kombinin yanındaki alıcıyla haberleşir; pili düzenli değiştirilmelidir.
- **Akıllı ve modülasyonlu termostatlar:** Uzaktan erişim sağlar; bazıları kombiye ne kadar ısı gerektiğini de iletir (kombi ile uyumlu olmalıdır).

## Doğru konum

Termostatı; evin en çok kullanılan yaşam alanında, yerden yaklaşık 1,5 m yükseklikte, iç duvara takın. **Uzak tutun:** petek ve sobalar, doğrudan güneş, mutfak ocağı, dış kapı ve cereyan.

## Pratik ayarlar

1. Gündüz konfor sıcaklığını belirleyin (çoğu ev için 20–22 °C).
2. Gece ve evde kimse yokken 2–4 °C daha düşük bir değer ayarlayın.
3. Kombinin kalorifer sıcaklığını çok düşük tutmayın; aksi halde termostat ısı istese de ev geç ısınır.
4. Termostatın bulunduğu odadaki termostatik vanayı en yüksek konuma alın.

> [!bilgi] Kablosuz termostatların pili bittiğinde kombi ısıtma talebi alamaz; “kombi çalışmıyor” sanılan birçok durumun nedeni budur.`,
    faq: [
      ['Termostatı yüksek ayarlamak evi daha hızlı ısıtır mı?', 'Hayır. Termostat yalnızca ne zaman duracağını belirler; ısınma hızını kombinin kalorifer sıcaklığı ve gücü belirler.'],
      ['Termostat hangi odaya konmalı?', 'En çok vakit geçirilen ve dış etkilerden en az etkilenen odaya; çoğunlukla salona.'],
    ],
  },
  {
    slug: 'kombi-ekonomik-nasil-kullanilir',
    title: 'Kombi ekonomik nasıl kullanılır?',
    desc: 'Kombi nasıl ekonomik kullanılır? Konforu bozmadan doğal gaz tasarrufu için sıcaklık ayarları, termostat kullanımı, havalandırma, bakım ve petek düzeni.',
    image: 'termostatik-vana-hesap', imageAlt: 'Termostatik vana kafaları ve hesap makinesi',
    related: ['enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir', 'kombi-kullanimi/oda-termostati-nasil-kullanilir', 'kombi-kullanimi/kombi-gece-kapatilmali-mi'],
    body: `## En etkili 8 alışkanlık

1. **Oda sıcaklığını 1 °C düşürün.** Konfor sıcaklığını biraz düşürmek tüketimi belirgin biçimde azaltır.
2. **Oda termostatı kullanın** ve gece/yokluk için daha düşük sıcaklık programlayın.
3. **Kalorifer sıcaklığını gereğinden yüksek tutmayın.** Özellikle yoğuşmalı kombilerde düşük sıcaklık verimi artırır.
4. **Sıcak su sıcaklığını 45–50 °C civarında tutun.** Musluktan soğuk su karıştırmanız gerekiyorsa ayar yüksektir.
5. **Havalandırmayı kısa ve yoğun yapın.** Pencereyi 5–10 dakika tam açmak, saatlerce aralık bırakmaktan daha az ısı kaybettirir.
6. **Peteklerin önünü açın.** Kalın perde, kanepe ve petek örtüleri ısının odaya yayılmasını engeller.
7. **Yıllık bakımı aksatmayın.** Kirli eşanjör ve bozuk yanma ayarı tüketimi artırır.
8. **Petekleri temiz ve havasız tutun.** Alttan soğuk petekler aynı ısı için kombinin daha uzun çalışmasına yol açar.

## Kapatıp açmak mı, kısmak mı?

Gün içinde birkaç saatliğine evden çıkarken kombiyi tamamen kapatmak yerine sıcaklığı 2–4 °C düşürmek çoğu evde daha dengelidir. Uzun yokluklarda ise donma riskini gözeterek düşük bir koruma sıcaklığı bırakılır.

> [!bilgi] Tasarruf oranları binaya ve kullanım alışkanlıklarına göre büyük farklılık gösterir. Bu nedenle kesin yüzde vermiyoruz; önerilerin etkisini faturalarınızı benzer hava koşullarında karşılaştırarak görebilirsiniz.`,
    faq: [
      ['Eco modu ne işe yarar?', 'Modele göre değişir; bazı kombilerde sıcak su ön ısıtmasını kapatır, bazılarında daha düşük sıcaklıkla çalışır. Kılavuzdan kontrol edin.'],
      ['Kombiyi gün boyu düşük sıcaklıkta çalıştırmak mı daha ekonomik?', 'Çoğu evde sabit ve makul bir sıcaklık, büyük iniş-çıkışlardan daha dengelidir; ancak uzun yokluklarda sıcaklığı düşürmek tasarruf sağlar.'],
    ],
  },
  {
    slug: 'kombi-uzun-sure-kullanilmayacaksa',
    title: 'Kombi uzun süre kullanılmayacaksa ne yapılır?',
    desc: 'Tatile giderken veya ev uzun süre boş kalacaksa kombi ne yapılmalı? Kış ve yaz için ayrı öneriler, donma koruması, basınç ve dönüşte yapılacak kontroller.',
    image: 'karli-ev', imageAlt: 'Karla kaplı bir ev',
    related: ['kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur', 'kombi-kullanimi/kombi-nasil-kapatilir', 'kombi-kullanimi/kombi-yazin-kapatilir-mi'],
    body: `## Kış aylarında

Ev boşken bile tesisatın ve kombinin donmaması gerekir.

1. Kombiyi **kapatmayın**; elektrik ve gaz açık kalsın.
2. Oda termostatını düşük bir koruma sıcaklığına (örneğin 10–12 °C) ayarlayın veya termostatın “tatil/donma koruma” modunu kullanın.
3. Termostat yoksa kalorifer sıcaklığını düşük ama kapalı olmayan bir değere ayarlayın.
4. Petek vanalarını kapatmayın.
5. Basıncı kontrol edin; gidişten önce 1–1,5 bar olsun.
6. Mümkünse bir komşu veya yakınınızdan ara sıra kontrol isteyin.

## Yaz aylarında

1. Kombiyi **yaz moduna** alın veya bekleme konumunda bırakın.
2. Elektriği açık bırakın; pompa sıkışma önleme işlevi çalışsın.
3. Kombinin gazını kapatmak isterseniz bu, yaz aylarında genellikle sorun oluşturmaz; dönüşte açmayı unutmayın.

## Dönüşte

- Gaz vanasını (kapattıysanız) açın, basıncı kontrol edin.
- Sıcak suyu açıp kombinin normal çalıştığını görün.
- Uzun süre kapalı kalan kombi ilk ateşlemede birkaç deneme yapabilir.

> [!dikkat] Kış aylarında evin elektriğini veya gazını tamamen kesmek, kombi ve tesisat için donma riski taşır. Donan tesisat çatlayabilir ve ciddi su hasarına yol açabilir.`,
    faq: [
      ['Tatile giderken kombiyi kapatmalı mıyım?', 'Kışın kapatmayın, düşük sıcaklıkta bırakın. Yazın bekleme konumu yeterlidir.'],
      ['Tesisat suyunu boşaltmak gerekir mi?', 'Uzun süre ısıtılmayacak ve donma riski yüksek bir evde boşaltma düşünülebilir; ancak bu işlem servis tarafından yapılmalı ve geri doldurma ile hava alma gerektirir.'],
    ],
  },
  {
    slug: 'kombi-donmaya-karsi-nasil-korunur',
    title: 'Kombi donmaya karşı nasıl korunur?',
    desc: 'Kombi donmaya karşı nasıl korunur? Donma koruması nasıl çalışır, balkondaki kombiler, yoğuşma giderinin donması ve donmuş boruların güvenle çözülmesi.',
    image: 'buzlanmis-tesisat', imageAlt: 'Buzlanmış dış ortam boruları',
    parts: ['yogusma-gideri', 'kondens-sifonu', 'ntc-sensoru'],
    faults: ['kombi-donma-korumasina-geciyor'],
    related: ['kombi-kullanimi/kombi-uzun-sure-kullanilmayacaksa', 'kombi-parcalari/yogusma-gideri'],
    body: `## Kombinin kendi koruması

Çoğu kombide yerleşik bir **donma koruması** bulunur: kombi içindeki su sıcaklığı belirli bir değerin altına düşünce pompa, gerekirse brülör kısa süre çalışır. Bu korumanın çalışması için kombinin **elektriğinin ve gazının açık**, basıncının yeterli olması gerekir.

Bu koruma yalnızca kombinin içini korur. Dış ortamdan geçen borular, sayaç bağlantıları ve yoğuşma gideri ayrıca korunmalıdır.

## Balkondaki kombiler

Ankara’da kapalı balkonlara monte edilmiş kombiler sık görülür. Bu alanlar gece dondurucu sıcaklıklara inebilir.

- Balkonun pencerelerini dondurucu gecelerde kapalı tutun.
- Kombinin altındaki açıkta kalan boruların yalıtımlı olmasını sağlayın.
- Kombiyi bu dönemde bekleme konumundan çıkarmayın veya tamamen kapatmayın.

## Yoğuşma giderinin donması

Yoğuşmalı kombilerin dışarıdan geçen ince gider borusu en hassas noktadır. Donan gider, kombinin kilitlenmesine yol açar.

**Donmuş gider borusu nasıl çözülür?**
1. Borunun donmuş bölümünü bulun (genellikle dış duvar çıkışı ve dirsekler).
2. Üzerine **ılık** su dökün veya ılık bezle sarın. Kaynar su kullanmayın.
3. Su akmaya başlayınca kombiyi reset edin.

> [!tehlike] Donmuş borular veya kombi üzerinde açık alev, ısı tabancası ya da kaynar su kullanmayın. Kalıcı çözüm için gider güzergâhının iç ortama alınması veya yalıtılması servis tarafından değerlendirilmelidir.`,
    faq: [
      ['Kombi donarsa ne olur?', 'İçindeki su donarak eşanjör, pompa veya borularda çatlağa yol açabilir. Donmuş bir kombiyi çalıştırmaya zorlamayın; servis çağırın.'],
      ['Donma koruması gaz harcar mı?', 'Gerekirse brülörü kısa süre çalıştırdığı için az miktarda harcar; bu, donma hasarına göre çok küçük bir maliyettir.'],
    ],
  },
  {
    slug: 'kombi-bakimi-ne-zaman-yapilir',
    title: 'Kombi bakımı ne zaman yapılır?',
    desc: 'Kombi bakımı ne zaman ve ne sıklıkla yapılmalı? Yıllık bakımın zamanlaması, bakımın erken gerektiği durumlar ve garanti koşullarıyla ilişkisi.',
    image: 'kombi-teknisyen-ayar', imageAlt: 'Kombi kontrol panelinde ayar yapan teknisyen',
    related: ['kombi-bakimi/kombi-bakimi-nasil-yapilir', 'kombi-bakimi/kis-oncesi-kombi-hazirligi', 'kombi-bakimi/bakimin-onemi'],
    body: `## Genel öneri: yılda bir kez

Üreticilerin büyük çoğunluğu kombilerin **yılda bir kez** bakımdan geçirilmesini önerir. En uygun zaman, ısıtma sezonu başlamadan önceki dönemdir (yaz sonu ve sonbahar başı). Bu dönemde hem olası sorunlar soğuklar başlamadan giderilir hem de servis yoğunluğu daha azdır.

## Bakımın daha erken gerektiği durumlar

- Kombi sık hata kodu veriyor veya reset istiyorsa
- Gaz tüketimi belirgin şekilde arttıysa
- Alev rengi değiştiyse veya is kokusu varsa
- Kaynama, uğultu gibi yeni sesler başladıysa
- Basınç sık düşüyorsa
- Yoğuşmalı kombide gider sık tıkanıyorsa

## Garanti ve bakım

Bazı üreticiler, garantinin devamı için yıllık bakımın kendi yetkili servisleri tarafından yapılmasını şart koşar. Garanti süresi devam eden cihazlarda garanti belgenizdeki bakım koşullarını kontrol edin.

## Bakımı kaydedin

Bakım tarihini, yapılan işlemleri ve değişen parçaları not etmek, sonraki arızalarda tespiti kolaylaştırır. Birçok kombi de belirli çalışma süresinden sonra ekranda bakım hatırlatması gösterir.`,
    faq: [
      ['Yeni kombiye bakım gerekir mi?', 'Evet. Yeni cihazlarda da ilk yıl sonunda yanma ayarı, sifon ve bağlantıların kontrolü önerilir.'],
      ['Bakım kaç saat sürer?', 'Cihazın tipine ve durumuna göre değişir; standart bir bakım genellikle bir-iki saat içinde tamamlanır.'],
    ],
  },
  {
    slug: 'kombi-surekli-acik-kalmali-mi',
    title: 'Kombi sürekli açık kalmalı mı?',
    desc: 'Kombi sürekli açık mı kalmalı yoksa kapatılmalı mı? Bekleme konumunun faydaları, termostatla sürekli çalışma, enerji tüketimi ve güvenlik açısından değerlendirme.',
    related: ['kombi-kullanimi/kombi-gece-kapatilmali-mi', 'kombi-kullanimi/kombi-yazin-kapatilir-mi', 'kombi-kullanimi/kombi-ekonomik-nasil-kullanilir'],
    body: `## “Açık” ne demek?

Kombinin açık olması, sürekli yandığı anlamına gelmez. Açık bir kombi yalnızca **talep olduğunda** (termostat ısı istediğinde veya musluk açıldığında) yanar; geri kalan zamanda bekler. Bu bekleme sırasında gaz tüketmez, çok az elektrik harcar.

## Açık bırakmanın faydaları

- **Donma koruması** çalışır.
- **Pompa ve vana sıkışma önleme** işlevleri çalışır.
- Sıcak su istendiğinde hemen hazırdır.
- Oda termostatıyla birlikte, ev ihtiyaç duydukça otomatik ısıtılır.

## Ne zaman kapatılabilir?

- Uzun süreli yaz yokluklarında (donma riski yokken).
- Taşınma, tadilat veya servis öncesinde.
- Gaz kokusu, su sızıntısı, yanık kokusu gibi acil durumlarda.

## Isıtmanın sürekli açık kalması

Kışın ısıtmanın sürekli açık kalması, ancak bir **oda termostatıyla** birlikte mantıklıdır. Termostat yoksa kombi evin ısınıp ısınmadığını bilmeden çalışır; bu durumda sıcaklık ayarını düşük tutmak veya termostat taktırmak önerilir.`,
    faq: [
      ['Bekleme konumunda kombi elektrik harcar mı?', 'Ekran ve kart için çok az elektrik harcar; bu tüketim genellikle ihmal edilebilir düzeydedir.'],
      ['Kombiyi sürekli açık bırakmak güvenli mi?', 'Bakımlı bir kombi güvenlik sistemleri sayesinde açık bırakılmak üzere tasarlanmıştır. Düzenli bakım ve karbon monoksit dedektörü önerilir.'],
    ],
  },
  {
    slug: 'kombi-gece-kapatilmali-mi',
    title: 'Kombi gece kapatılmalı mı?',
    desc: 'Kombi gece kapatılmalı mı, kısılmalı mı? Gece sıcaklık düşürmenin tüketime etkisi, binanın ısıl ataleti, sabah ısınma süresi ve önerilen ayarlar.',
    image: 'kis-apartman', imageAlt: 'Kış gecesinde apartmanlar',
    related: ['kombi-kullanimi/oda-termostati-nasil-kullanilir', 'kombi-kullanimi/kombi-surekli-acik-kalmali-mi', 'enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir'],
    body: `## Kısa cevap

Çoğu evde geceleri kombiyi **tamamen kapatmak yerine oda sıcaklığını 2–4 °C düşürmek** daha dengeli bir çözümdür.

## Neden tamamen kapatmak her zaman avantajlı değil?

- Ev gece boyunca fazla soğursa, sabah aynı konfora dönmek için kombi uzun süre yüksek güçte çalışır.
- Yalıtımı zayıf, soğuk cepheli evlerde duvarlar ve eşyalar da soğur; sabah ısınma süresi uzar.
- Yoğuşmalı kombiler düşük sıcaklıkta uzun süre çalışırken daha verimlidir; sabah yüksek güçte “toparlama” bu avantajı azaltır.

## Ne zaman kapatmak mantıklı?

- İyi yalıtımlı ve gece çok az soğuyan evlerde fark küçüktür; tercihe bağlıdır.
- Ilık bahar ve sonbahar gecelerinde ısıtmaya hiç gerek olmayabilir.

## Önerilen gece ayarı

1. Programlanabilir termostatla yatma saatinden yarım saat önce sıcaklığı 2–4 °C düşürün.
2. Kalkış saatinden yarım-bir saat önce konfor sıcaklığına dönecek şekilde programlayın.
3. Termostat yoksa geceleri kalorifer sıcaklığını bir miktar düşürmek de benzer etki yapar.

> [!bilgi] En doğru ayar evinize göre değişir. Birkaç hafta boyunca farklı gece ayarlarını deneyip sabah konforu ve fatura üzerinden karşılaştırabilirsiniz.`,
    faq: [
      ['Gece kombiyi kapatınca sabah daha çok gaz harcar mı?', 'Ev çok soğuduysa sabah ısınma için daha uzun çalışır. Toplamda tasarruf olup olmayacağı evin yalıtımına bağlıdır.'],
      ['Gece kaç derece uygun?', 'Uyku için genellikle 17–19 °C konforlu kabul edilir; bebek, yaşlı veya hasta bulunan evlerde daha yüksek tutulabilir.'],
    ],
  },
  {
    slug: 'kombi-yazin-kapatilir-mi',
    title: 'Kombi yazın kapatılır mı?',
    desc: 'Kombi yazın kapatılmalı mı? Yaz modu ile tamamen kapatmanın farkı, pompa sıkışması, elektrik ve gazın açık bırakılması, yaz bakımı fırsatı.',
    related: ['kombi-kullanimi/kombi-yaz-modunda-nasil-kullanilir', 'kombi-kullanimi/kombi-nasil-kapatilir', 'kombi-bakimi/kombi-bakimi-nasil-yapilir'],
    body: `## Isıtmayı kapatın, kombiyi değil

Yazın ısıtmaya ihtiyaç olmadığı için kombiyi **yaz moduna** almak yeterlidir. Kombi sıcak su vermeye devam eder, ısıtma devresi çalışmaz.

## Neden elektriği açık bırakmalı?

Birçok kombi, uzun süre çalışmayan pompa ve üç yollu vananın kireç ve tortu nedeniyle sıkışmasını önlemek için bunları belirli aralıklarla kısa süreliğine çalıştırır. Kombinin elektriği yaz boyunca kesik kalırsa bu koruma işlemez; sonbaharda ilk çalıştırmada pompa sıkışmış olabilir.

## Sıcak su kullanılmayacaksa

Yaz boyunca evde bulunmayacaksanız kombiyi bekleme konumuna alabilir, isterseniz gaz vanasını kapatabilirsiniz. Elektriği açık bırakmanız yine de önerilir.

## Yaz: bakım için en iyi zaman

Isıtma sezonu dışında yapılan bakım ve petek temizliği, olası arızaların soğuklar başlamadan giderilmesini sağlar.`,
    faq: [
      ['Yazın kombinin fişini çekersem ne olur?', 'Kombi sıcak su veremez ve pompa koruma işlevi çalışmaz. Kısa sürelerde sorun olmaz; uzun sürelerde sıkışma riski artar.'],
      ['Yaz modunda petekler ısınır mı?', 'Hayır. Isınıyorsa üç yollu vana sıcak su kullanımında tam konum değiştirmiyor olabilir.'],
    ],
  },
  {
    slug: 'kombi-su-basinci-ne-kadar-olmali',
    title: 'Kombi su basıncı ne kadar olmalı?',
    desc: 'Kombi su basıncı kaç bar olmalı? Soğuk ve çalışma basıncı, minimum ve maksimum değerler, çok katlı tesisatlarda basınç ve değerlerin neden önemli olduğu.',
    image: 'manometre-bar', imageAlt: 'Bar cinsinden manometre',
    highlight: ['basinc'],
    parts: ['manometre', 'genlesme-tanki', 'emniyet-ventili', 'su-basinc-sensoru'],
    related: ['kombi-kullanimi/kombide-basinc-nasil-okunur', 'kombi-kullanimi/kombi-basinci-nasil-ayarlanir', 'petek-ve-kalorifer-tesisati/tesisattaki-su-basinci-neden-onemlidir'],
    body: `## Özet tablo

| Durum | Tipik değer | Anlamı |
| --- | --- | --- |
| Soğuk kombi | 1–1,5 bar | Doğru dolum aralığı |
| Çalışan kombi | 1,5–2 bar civarı | Isınmayla normal artış |
| 0,5–0,8 bar altı | Düşük | Birçok kombi çalışmaz |
| 2,5 bar üzeri | Yüksek | Kontrol gerektirir |
| 3 bar | Emniyet ventili açılma değeri | Su tahliyesi başlar |

Kesin değerler için kombinizin kullanma kılavuzu esastır.

## Neden 1–1,5 bar?

Tesisatın en üst noktasındaki petekte bile yeterli basınç kalmalı ve pompa hava emmemelidir. Öte yandan su ısındıkça genleşeceği için soğukken fazla doldurmak, çalışırken basıncın emniyet sınırına yaklaşmasına yol açar. 1–1,5 bar bu iki koşulu dengeleyen aralıktır.

## Kombinin üstünde petek varsa

Dubleks evlerde veya kombinin alt katta olduğu tesisatlarda, en üstteki petek kombiden birkaç metre yüksekte olabilir. Her 10 metre yükseklik yaklaşık 1 bar basınç farkı demektir; bu tür tesisatlarda doğru dolum basıncı servis tarafından belirlenmelidir.`,
    faq: [
      ['Basınç 2 bar olursa sorun var mı?', 'Kombi çalışırken 2 bar normal olabilir. Soğukken 2 bar ise biraz yüksektir; ısınınca 2,5 barı aşabilir.'],
      ['Basınç 0 gösteriyorsa ne yapmalı?', 'Önce kombi soğukken doldurmayı deneyin. Basınç hiç yükselmiyorsa veya hızla düşüyorsa ciddi bir kaçak olabilir; servis çağırın.'],
    ],
  },
  {
    slug: 'kombide-basinc-nasil-okunur',
    title: 'Kombide basınç nasıl okunur?',
    desc: 'Kombi basıncı nasıl okunur? İbreli manometre ve dijital ekran, renkli bölgeler, bar ölçeği, termomanometre ve okumada yapılan yaygın hatalar.',
    image: 'termomanometre', imageAlt: 'Bar ve santigrat ölçekli termomanometre',
    parts: ['manometre', 'su-basinc-sensoru'],
    related: ['kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali', 'kombi-kullanimi/kombi-basinci-nasil-kontrol-edilir'],
    body: `## İbreli manometre

- Ölçek genellikle **0–4 bar** arasıdır.
- Bazı manometrelerde 1–2 bar arası **yeşil**, 0–1 bar ve 3 bar üzeri **kırmızı** bölge olarak işaretlenir.
- Bazı modellerde ikinci bir ayarlanabilir ibre bulunur; bu, sizin veya servisin işaretlediği referans değeri gösterir.
- **Termomanometrelerde** aynı kadranda sıcaklık ölçeği de vardır; basınç ve sıcaklık ibrelerini karıştırmayın (birimlere bakın: bar ve °C).

## Dijital ekran

- Bazı kombiler basıncı sürekli gösterir (ör. “1.3 bar” veya yalnızca “1.3”).
- Bazılarında bilgi/menü düğmesiyle görüntülenir.
- Düşük basınçta genellikle damla veya ünlem simgesi yanıp söner.

## Doğru okuma için

1. Kombi **soğukken** okuyun; sıcakken değer yüksek görünür.
2. İbreye tam karşıdan bakın; yandan bakmak değeri farklı gösterebilir.
3. Hem ibreli hem dijital gösterge varsa ikisini karşılaştırın. Büyük fark, birinin arızalı olabileceğini gösterir.
4. Değeri tarih ve saatle not edin.

${MODEL_NOTE}`,
    faq: [
      ['Manometre nerede bulunur?', 'Çoğu kombide ön panelde ya da kombinin altında, bağlantıların yanında yer alır. Dijital modellerde ekranda görünür.'],
      ['“bar” ne demek?', 'Basınç birimidir. 1 bar yaklaşık deniz seviyesindeki atmosfer basıncına eşittir; kombi manometreleri atmosfer basıncının üzerindeki farkı gösterir.'],
    ],
  },
  {
    slug: 'kombi-ekranindaki-semboller',
    title: 'Kombi ekranındaki semboller ne anlama gelir?',
    desc: 'Kombi ekranındaki semboller: alev, petek, musluk, kar tanesi, anahtar, damla ve reset simgeleri genel olarak ne anlatır? Modele göre farklılıklar ve kılavuzun önemi.',
    image: 'kombi-reset-dugmesi', imageAlt: 'Kombi kontrol paneli ekranı',
    parts: ['elektronik-ana-kart', 'manometre'],
    faults: ['kombi-ekranda-hata-gosteriyor', 'kombi-hata-kodu-veriyor'],
    related: ['kombi-arizalari/kombi-ekranda-hata-gosteriyor', 'kombi-kullanimi/kombi-nasil-acilir'],
    body: `## Sık görülen simgeler (genel anlamlarıyla)

| Simge | Genellikle ne anlatır? |
| --- | --- |
| Alev | Brülör yanıyor. Bazı modellerde alev boyutu gücü gösterir. Çarpı işaretli alev ateşleme/alev hatası olabilir. |
| Petek / radyatör | Isıtma modu açık veya ısıtma yapılıyor. |
| Musluk | Sıcak su modu açık veya sıcak su kullanılıyor. |
| Kar tanesi | Donma koruması devrede. |
| Anahtar / İngiliz anahtarı | Bakım zamanı ya da servis gerektiren bir durum. |
| Damla, “bar” veya ünlem | Su basıncı uyarısı. |
| Reset / “R” / ok işareti | Kombi kilitlendi, reset bekliyor. |
| Termometre / °C | Gösterilen değer bir sıcaklık. |
| Eco / yaprak | Ekonomi modu. |

## Neden “genellikle”?

Simgeler bir standarda bağlı değildir. Aynı simge farklı markalarda farklı anlamlar taşıyabilir; örneğin anahtar simgesi bazı modellerde bakım hatırlatması, bazılarında ise arıza anlamına gelir. Simgenin **yanıp sönmesi** ile **sabit yanması** da farklı anlamlara gelebilir.

${MODEL_NOTE}

## Kod ile birlikte görünüyorsa

Simgenin yanında harf ve rakamlardan oluşan bir kod varsa, [markalara göre hata kodları](/kombi-hata-kodlari/) sayfalarımızda kodun üretici belgelerindeki anlamını arayabilirsiniz.`,
    faq: [
      ['Kar tanesi simgesi neden yanıyor?', 'Birçok modelde donma korumasının devrede olduğunu gösterir; kombinin bulunduğu ortam veya su çok soğumuştur.'],
      ['Anahtar simgesi yanarken kombi çalışıyorsa?', 'Bakım hatırlatması olabilir. Kılavuzunuzdan kontrol edin ve bakım planlayın.'],
    ],
  },
  {
    slug: 'kombi-sicak-su-ayari-nasil-yapilir',
    title: 'Kombi sıcak su ayarı nasıl yapılır?',
    desc: 'Kombi sıcak su sıcaklığı kaç derece olmalı, nasıl ayarlanır? Konfor, kireç ve tasarruf dengesi; duş ve bulaşık için öneriler, haşlanma riskine karşı dikkat.',
    image: 'dus-sicak-su', imageAlt: 'Duşta akan sıcak su',
    parts: ['plakali-esanjor', 'ntc-sensoru', 'debi-sensoru'],
    faults: ['kombi-sicak-su-dalgali', 'kombi-sicak-su-vermiyor'],
    related: ['kombi-kullanimi/kombi-sicakligi-nasil-ayarlanir', 'kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi'],
    body: `## Nasıl ayarlanır?

Kombinin musluk simgeli düğmesi veya ekranındaki sıcak su ayarıyla sıcaklığı değiştirin. Ayar hemen etkili olur; bir sonraki musluk açılışında yeni sıcaklık uygulanır.

## Kaç derece?

- **Duş ve günlük kullanım:** 40–50 °C çoğu ev için yeterlidir.
- **Kireçli su:** Yüksek sıcaklık plakalı eşanjörde kireç oluşumunu hızlandırır; mümkün olduğunca düşük tutun.
- **Haşlanma riski:** Küçük çocuk, yaşlı veya hareket kısıtlılığı olan kişilerin bulunduğu evlerde yüksek sıcaklıklardan kaçının.

## Pratik ölçüt

Duşta bataryayı **sonuna kadar sıcak** tarafa çevirdiğinizde su konforlu sıcaklıktaysa ayarınız doğrudur. Sürekli soğuk su karıştırmanız gerekiyorsa ayar gereğinden yüksektir; bu hem enerji hem kireç açısından kayıptır.

## Kışın sıcak su neden azalır?

Şebeke suyu kışın daha soğuk gelir. Kombinin gücü sabit olduğu için aynı sıcaklığı daha düşük debide sağlayabilir. Bu normaldir; musluğu biraz kısarak daha sıcak su elde edebilirsiniz.

${MODEL_NOTE}`,
    faq: [
      ['Sıcak su ayarını yükseltmek daha çok gaz harcatır mı?', 'Karıştırmadan doğrudan kullanılıyorsa evet. Ayrıca yüksek sıcaklık kireç oluşumunu hızlandırır.'],
      ['Ayarlanan sıcaklıkta su gelmiyorsa?', 'Debi çok yüksek olabilir veya plakalı eşanjör kireçlenmiş olabilir. Sorun sürerse arıza rehberimize bakın.'],
    ],
  },
  {
    slug: 'yogusmali-kombi-nasil-kullanilir',
    title: 'Yoğuşmalı kombi nasıl kullanılır?',
    desc: 'Yoğuşmalı kombi nasıl verimli kullanılır? Düşük kazan suyu sıcaklığı, termostat ve dış hava sensörü, yoğuşma giderinin korunması ve sık yapılan kullanım hataları.',
    image: 'kombi-modern-duvar', imageAlt: 'Mutfak duvarına monte modern bir kombi',
    parts: ['kondens-sifonu', 'yogusma-gideri', 'ana-esanjor'],
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir', 'kombi-bakimi/yogusmali-kombi-bakimi'],
    body: `## Altın kural: düşük sıcaklık, uzun süre

Yoğuşmalı kombi, peteklerden dönen su ne kadar soğuksa o kadar verimli çalışır. Bu nedenle:

1. **Kalorifer sıcaklığını** evin ısındığı en düşük değere ayarlayın (çoğu evde 50–60 °C yeterli olur; çok soğuk günlerde artırılabilir).
2. **Oda termostatı** veya varsa **dış hava sensörü** kullanın; kombinin kazan suyu sıcaklığını ihtiyaca göre düşürmesine izin verin.
3. Kısa süreli yüksek sıcaklık yerine uzun süreli düşük sıcaklık tercih edin.

## Yoğuşma giderini koruyun

- Gider borusunun bükülmediğinden, ezilmediğinden emin olun.
- Dış ortamdan geçiyorsa kışın donmaya karşı kontrol edin; donmuşsa ılık suyla çözün.
- Guruldama sesi veya alev hatası tıkanmış sifonun işareti olabilir.

## Sık yapılan hatalar

- Konvansiyonel kombi alışkanlığıyla sıcaklığı en yükseğe almak.
- Bütün termostatik vanaları kısmak (kombi kısa döngüye girer).
- Yoğuşma giderinin tahliye ettiği suyu “kaçak” sanmak; gider hattından su gelmesi normaldir.

${MODEL_NOTE}`,
    faq: [
      ['Yoğuşmalı kombi geç mi ısıtır?', 'Düşük sıcaklıkta çalıştırıldığında ısınma biraz daha uzun sürebilir; ancak toplam tüketim genellikle daha düşüktür.'],
      ['Yoğuşmalı kombiden gelen buhar normal mi?', 'Evet. Soğuk havalarda baca ucundan beyaz buhar çıkması yoğuşmalı kombilerde olağandır.'],
    ],
  },
];
