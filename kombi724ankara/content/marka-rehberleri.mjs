import { BRAND_SLUGS } from '../src/content/markalar.mjs';
// Kombi marka rehberleri. Marka adları yalnızca cihazları tanımlamak ve bilgilendirmek amacıyla kullanılır.
// Kombi 7/24 Ankara bu markaların yetkili servisi veya temsilcisi değildir. Logolar yalnızca hizmet verilen cihazın markasını belirtmek için kullanılır.
// Model adları yalnızca incelenen üretici belgelerinde geçtiği şekilde anılır; ürün gamı zamanla değişebilir.

const IDENTIFY = `## Kombinizin modelini nasıl bulursunuz?

Model adı ve seri numarası, kombinin ön yüzünde, alt kısmında veya ön kapağın iç tarafındaki **bilgi etiketinde** yazar. Bu bilgi; doğru kılavuzu bulmak, hata kodlarını doğru yorumlamak ve uyumlu parça seçmek için gereklidir. Servis talebi oluştururken model bilgisini paylaşmanız tespiti hızlandırır.`;

const RANGE_NOTE = '> [!bilgi] Üreticilerin ürün gamı ve model adları dönemden döneme değişir. Güncel ürünler ve teknik belgeler için üreticinin resmi internet sitesini esas alın.';

const g = (slug, name, about, groups, notes, faq = [], codeSlug) => ({
  slug, name, codeSlug, about,
  desc: `${name} kombiler hakkında genel bilgiler, kombi ürün grupları, model bilgisinin bulunması, bakım notları, arıza belirtileri ve hata kodu kaynakları.`,
  body: `## ${name} hakkında\n\n${about}\n\n## Kombi ürün grupları\n\n${groups}\n\n${RANGE_NOTE}\n\n${IDENTIFY}\n\n## Kullanım ve servis notları\n\n${notes}`,
  faq: [
    [`Kombi 7/24 Ankara ${name} kombilere servis veriyor mu?`, `Evet; ${name} dahil farklı marka kombilere bakım ve onarım hizmeti veriyoruz. Kombi 7/24 Ankara, ${name} dahil hiçbir üreticinin yetkili servisi değildir. Garanti kapsamındaki işlemler için üreticinin yetkili servisine başvurulmalıdır.`],
    ...faq,
  ],
});

export const brandGuides = [
  g('vaillant', 'Vaillant',
    'Vaillant, kökeni 19. yüzyıla uzanan, Almanya merkezli bir ısıtma teknolojisi markasıdır ve Vaillant Group’un amiral markasıdır. Aynı grup bünyesinde Türkiye’de DemirDöküm ve Protherm markaları da yer alır.',
    'Türkiye’de Vaillant markası ağırlıklı olarak **duvar tipi yoğuşmalı kombiler** ile bilinir. İncelediğimiz belgelerden biri olan **ecoTEC intro** montaj ve bakım kılavuzu, hata kodu tablomuzun kaynağıdır. Markanın ayrıca yüksek kapasiteli ve sistem tipi cihazları bulunur.',
    '- Vaillant kombiler arıza kodlarını genellikle **“F.”** ile başlayan kodlarla gösterir (ör. F.22 düşük basınç, F.28 ateşleme başarısız).\n- Aynı grup altındaki markalarda benzer kod mantığı görülebilir; yine de her modelin kendi kılavuzu esastır.\n- Yoğuşmalı modellerde sifon ve yoğuşma giderinin bakımı, kış aylarında sorunsuz çalışma için önemlidir.',
    [['Vaillant F.28 kodu ne demek?', 'ecoTEC intro belgesine göre F.28, çalışmaya başlarken ateşlemenin başarısız olduğunu gösterir. Gaz vanası ve gaz beslemesi kontrol edildikten sonra bir kez reset denenir; tekrar ederse servis gerekir.']]),
  g('demirdokum', 'DemirDöküm',
    'DemirDöküm, 1950’lerde kurulmuş, Türkiye’nin köklü ısıtma markalarından biridir. 2007 yılından bu yana Vaillant Group bünyesindedir.',
    'DemirDöküm’ün kombi gamında **duvar tipi yoğuşmalı kombiler** öne çıkar. Hata kodu tablomuzun kaynakları **Nitromix P** montaj ve bakım kılavuzu ile **Nitromix Ioni** kullanma kılavuzudur. Markanın ayrıca farklı güç ve donanımda kombi, kazan ve ısı pompası ürünleri bulunur.',
    '- DemirDöküm kombilerde kodlar modele göre iki (ör. F.28) veya üç basamaklı (ör. F.028) yazılabilir; bu nedenle kodu ekranda göründüğü gibi not edin.\n- Düşük basınç uyarısı Nitromix Ioni belgesinde F.022 olarak tanımlanır.\n- Eski ve yeni model kodları aynı görünse bile anlamları farklı olabilir.',
    [['DemirDöküm F.022 ne anlama gelir?', 'Nitromix Ioni kullanma kılavuzuna göre kombide su yok, su az ya da su basıncı çok düşük demektir. Kombi soğukken basınç 1–1,5 bara tamamlanır; tekrar ederse kaçak araştırılmalıdır.']]),
  g('baymak', 'Baymak',
    'Baymak, Türkiye’de uzun yıllardır ısıtma ve sıcak su ürünleri üreten bir markadır ve Avrupa merkezli BDR Thermea Group bünyesinde yer alır.',
    'Baymak’ın kombi gamında **duvar tipi yoğuşmalı kombiler** bulunur. Hata kodu tablomuz **Duotec** serisi (24/28/33/42/45) kullanma kılavuzu ile **Luna Avant 24 FX** kullanma kılavuzuna dayanır.',
    '- Baymak kombilerde **E** ile başlayan kodlar genellikle reset gerektiren kilitlenmeleri, **F** ile başlayan kodlar ise koşul düzelince kendiliğinden kaybolabilen uyarıları gösterir (Luna Avant belgesi).\n- Aynı kod (ör. E01) farklı Baymak modellerinde benzer anlama gelse de açıklamalar modele göre değişebilir; tablomuzda modeller ayrı gösterilir.\n- Duotec belgesinde düşük su basıncı F37 olarak tanımlanır.',
    [['Baymak E01 kodu ne demek?', 'Duotec ve Luna Avant belgelerinde E01 ateşleme hatasını gösterir. Gaz vanası açık mı kontrol edilip bir kez reset denenir; tekrar ederse servis çağrılmalıdır.']]),
  g('bosch', 'Bosch',
    'Bosch, Almanya merkezli Bosch Grubu’nun markasıdır. Isıtma ürünleri Bosch Home Comfort çatısı altında sunulur; Türkiye’de Manisa’da ısıtma ürünleri üretim tesisi bulunmaktadır.',
    'Bosch’un Türkiye’deki kombi gamı ağırlıklı olarak **duvar tipi yoğuşmalı kombilerden** oluşur. Markanın Türkiye sitesi, arıza kodlarını kod kod açıklayan destek sayfaları yayımlar; hata kodu tablomuz bu sayfalardan derlenmiştir.',
    '- Bosch kombilerde kodlar harf-rakam birleşimiyle gösterilir (ör. EA alev algılanmıyor, CE düşük su basıncı, E9 sıcaklık sınırlayıcı).\n- Aynı grup içindeki Buderus markasında farklı bir kod listesi kullanılabilir; markayı ve modeli doğru belirlemek önemlidir.',
    [['Bosch EA kodu ne anlama gelir?', 'Bosch’un yayımladığı açıklamaya göre EA, alevin algılanmadığını gösterir. Gaz vanası kontrol edilip bir kez reset denenir; tekrar ederse servis gerekir.']]),
  g('buderus', 'Buderus',
    'Buderus, kökeni 18. yüzyıla uzanan Alman ısıtma markasıdır ve 2003’ten bu yana Bosch Grubu bünyesindedir.',
    'Buderus’un duvar tipi kombileri **Logamax plus** adıyla anılır. Hata kodu tablomuz **Logamax plus GB062-24 KD H V2** montaj ve bakım kılavuzuna dayanır. Marka ayrıca yer tipi kazanlar ve ticari ısıtma çözümleri sunar.',
    '- GB062 serisinde arıza kodları iki karakterli ekran kodlarıyla gösterilir (ör. 2E düşük basınç, 6A alev algılanmıyor).\n- Bazı kodlar yalnızca servis menüsünde görüntülenebilir; kullanıcı ekranında görünmeyen arızalar için kılavuzun ilgili bölümüne bakılmalıdır.',
    [['Buderus 2E kodu ne demek?', 'GB062 kılavuzuna göre ısıtma tesisatının doldurma basıncı çok düşüktür. Kombi soğukken basınç tamamlanır; sık tekrar ederse kaçak araştırılır.']]),
  g('viessmann', 'Viessmann',
    'Viessmann, 1917’de kurulmuş, Almanya merkezli bir ısıtma teknolojisi markasıdır. Şirketin iklim çözümleri bölümü 2024 yılında ABD merkezli Carrier Global bünyesine geçmiştir; ürünler Viessmann markasıyla sunulmaya devam etmektedir.',
    'Viessmann’ın gamında **yoğuşmalı duvar tipi kombiler (Vitodens ailesi)**, yer tipi kazanlar ve ısı pompaları bulunur. Bu çalışmada Viessmann için üreticinin yayımladığı Türkçe bir hata kodu tablosuna ulaşamadığımızdan kod listesi yayımlamıyoruz.',
    '- Viessmann cihazlarda arıza mesajları modele ve kumanda paneline göre farklı biçimlerde gösterilir.\n- Kodun anlamı için cihazın kullanma veya servis kılavuzu esas alınmalıdır.',
    [], 'viessmann'),
  g('eca', 'E.C.A.',
    'E.C.A., Türkiye’de ısıtma ve tesisat ürünleriyle tanınan, Elginkan Topluluğu’na ait yerli bir markadır.',
    'E.C.A.’nın gamında **duvar tipi yoğuşmalı kombiler**, şofben ve termosifon gibi sıcak su ürünleri ile tesisat ürünleri bulunur. Bu çalışmada E.C.A. kombiler için üreticinin yayımladığı ve doğrulayabildiğimiz Türkçe bir hata kodu tablosuna ulaşamadık; bu nedenle kod listesi yayımlamıyoruz.',
    '- E.C.A. kombilerin hata kodları modele göre değişir; kodu ekranda göründüğü gibi not edip kullanma kılavuzundan kontrol edin.\n- Kılavuz yoksa model adıyla üreticinin resmi sitesindeki doküman bölümünde arayabilirsiniz.',
    [], 'eca'),
  g('ariston', 'Ariston',
    'Ariston, İtalya merkezli Ariston Group’un (eski adıyla Ariston Thermo) ısıtma ve sıcak su markasıdır.',
    'Ariston’un gamında **duvar tipi yoğuşmalı kombiler**, elektrikli ve ısı pompalı su ısıtıcıları bulunur. Bu çalışmada Ariston için Türkçe, üretici kaynaklı bir kod tablosu doğrulanamadığından kod listesi yayımlamıyoruz.',
    '- Ariston kombilerde arıza kodları genellikle üç haneli sayısal kodlarla gösterilir; anlamları modele göre değişebilir.\n- Kullanma kılavuzundaki arıza tablosu esas alınmalıdır.',
    [], 'ariston'),
  g('alarko', 'Alarko',
    'Alarko kombileri, Alarko Holding ile Carrier’ın ortaklığı olan Alarko Carrier tarafından Türkiye’de sunulan ısıtma ürünleridir.',
    'Alarko’nun gamında **duvar tipi yoğuşmalı kombiler** ile iklimlendirme ve pompa ürünleri yer alır. Bu çalışmada Alarko kombiler için doğrulanmış bir Türkçe kod tablosuna ulaşılamadı.',
    '- Kodun anlamı için cihazın kullanma kılavuzuna bakın.\n- Model bilgisini etiketten not ederek servis talebinize ekleyin.',
    [], 'alarko'),
  g('airfel', 'Airfel',
    'Airfel, Türkiye’de ısıtma ve iklimlendirme ürünleri sunan bir markadır.',
    'Airfel’in gamında **duvar tipi yoğuşmalı kombiler** ve petek gibi ısıtma ürünleri bulunur. Bu çalışmada Airfel için doğrulanmış bir Türkçe kod tablosuna ulaşılamadı.',
    '- Airfel kombilerinin kod sistemleri modele göre farklılık gösterebilir; her model için kendi kılavuzu esastır.',
    [], 'airfel'),
  g('ferroli', 'Ferroli',
    'Ferroli, İtalya merkezli bir ısıtma ve iklimlendirme markasıdır.',
    'Ferroli’nin gamında **duvar tipi kombiler**, kazanlar ve sıcak su ürünleri bulunur. Bu çalışmada Ferroli için Türkçe, üretici kaynaklı bir kod tablosu doğrulanamadığından kod listesi yayımlamıyoruz.',
    '- Ferroli kombilerde arıza ve uyarı kodları modele göre farklı gruplanabilir; kılavuzdaki tablo esas alınmalıdır.',
    [], 'ferroli'),
  g('protherm', 'Protherm',
    'Protherm, Vaillant Group bünyesinde yer alan bir ısıtma markasıdır.',
    'Protherm’in gamında **duvar tipi kombiler** bulunur. Aynı grubun markalarıyla benzer kod mantığı görülebilse de bu çalışmada Protherm için doğrudan doğrulayabildiğimiz Türkçe bir kod tablosuna ulaşamadık.',
    '- Grup içindeki benzerliğe güvenerek başka bir markanın kod tablosunu Protherm cihazına uygulamayın; modelin kendi kılavuzu esastır.',
    [], 'protherm'),
];
brandGuides.sort((a, b) => BRAND_SLUGS.indexOf(a.codeSlug || a.slug) - BRAND_SLUGS.indexOf(b.codeSlug || b.slug));
