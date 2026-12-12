import { BRAND_SLUGS } from '../src/content/markalar.mjs';
// Kombi marka rehberleri. Marka adları yalnızca cihazları tanımlamak ve bilgilendirmek amacıyla kullanılır.
// Kombi 7/24 Ankara bu markaların yetkili servisi veya temsilcisi değildir. Logolar yalnızca hizmet verilen cihazın markasını belirtmek için kullanılır.
// Model adları yalnızca incelenen üretici belgelerinde geçtiği şekilde anılır; ürün gamı zamanla değişebilir.

const IDENTIFY = `## Kombinizin modelini nasıl bulursunuz?

Model adı ve seri numarası, kombinin ön yüzünde, alt kısmında veya ön kapağın iç tarafındaki **bilgi etiketinde** yazar. Bu bilgi; doğru kılavuzu bulmak ve uyumlu parça seçmek için gereklidir. Servis talebi oluştururken model bilgisini paylaşmanız tespiti hızlandırır.`;

const RANGE_NOTE = '> [!bilgi] Üreticilerin ürün gamı ve model adları dönemden döneme değişir. Güncel ürünler ve teknik belgeler için üreticinin resmi internet sitesini esas alın.';

const g = (slug, name, about, groups, notes, faq = [], codeSlug) => ({
  slug, name, codeSlug, about,
  desc: `${name} kombiler hakkında genel bilgiler, kombi ürün grupları, model bilgisinin bulunması, bakım notları ve arıza belirtileri.`,
  body: `## ${name} hakkında\n\n${about}\n\n## Kombi ürün grupları\n\n${groups}\n\n${RANGE_NOTE}\n\n${IDENTIFY}\n\n## Kullanım ve servis notları\n\n${notes}`,
  faq: [
    [`Kombi 7/24 Ankara ${name} kombilere servis veriyor mu?`, `Evet; ${name} dahil farklı marka kombilere bakım ve onarım hizmeti veriyoruz. Kombi 7/24 Ankara, ${name} dahil hiçbir üreticinin yetkili servisi değildir. Garanti kapsamındaki işlemler için üreticinin yetkili servisine başvurulmalıdır.`],
    ...faq,
  ],
});

export const brandGuides = [
  g('vaillant', 'Vaillant',
    'Vaillant, kökeni 19. yüzyıla uzanan, Almanya merkezli bir ısıtma teknolojisi markasıdır ve Vaillant Group’un amiral markasıdır. Aynı grup bünyesinde Türkiye’de DemirDöküm ve Protherm markaları da yer alır.',
    'Türkiye’de Vaillant markası ağırlıklı olarak **duvar tipi yoğuşmalı kombiler** ile bilinir. Markanın ayrıca yüksek kapasiteli ve sistem tipi cihazları bulunur.',
    '- Yoğuşmalı modellerde sifon ve yoğuşma giderinin bakımı, kış aylarında sorunsuz çalışma için önemlidir.\n- Servis talebinde model adını ve kombinin yaşını yazmanız, doğru parçayla gelmemizi kolaylaştırır.',
    []),
  g('demirdokum', 'DemirDöküm',
    'DemirDöküm, 1950’lerde kurulmuş, Türkiye’nin köklü ısıtma markalarından biridir. 2007 yılından bu yana Vaillant Group bünyesindedir.',
    'DemirDöküm’ün kombi gamında **duvar tipi yoğuşmalı kombiler** öne çıkar. Markanın ayrıca farklı güç ve donanımda kombi, kazan ve ısı pompası ürünleri bulunur.',
    '- Eski ve yeni seriler birbirine benzeyebilir; bilgi etiketindeki model adını esas alın.\n- Yoğuşmalı modellerde yıllık bakımda sifon ve yoğuşma gideri de temizlenir.',
    []),
  g('baymak', 'Baymak',
    'Baymak, Türkiye’de uzun yıllardır ısıtma ve sıcak su ürünleri üreten bir markadır ve Avrupa merkezli BDR Thermea Group bünyesinde yer alır.',
    'Baymak’ın kombi gamında **duvar tipi yoğuşmalı kombiler** bulunur.',
    '- Baymak gamında eski ve yeni seriler (Luna, Eco, Duotec) bir arada kullanılır; etiketteki model adını not edin.\n- Bakım, ısıtma sezonu başlamadan yapıldığında kış ortası arızaları azalır.',
    []),
  g('bosch', 'Bosch',
    'Bosch, Almanya merkezli Bosch Grubu’nun markasıdır. Isıtma ürünleri Bosch Home Comfort çatısı altında sunulur; Türkiye’de Manisa’da ısıtma ürünleri üretim tesisi bulunmaktadır.',
    'Bosch’un Türkiye’deki kombi gamı ağırlıklı olarak **duvar tipi yoğuşmalı kombilerden** oluşur.',
    '- Bosch ve Buderus aynı grupta olsa da cihazlar farklıdır; markayı ve modeli etiketten doğru belirlemek önemlidir.\n- Yoğuşmalı modellerde yoğuşma giderinin tıkanmaması için düzenli bakım önerilir.',
    []),
  g('buderus', 'Buderus',
    'Buderus, kökeni 18. yüzyıla uzanan Alman ısıtma markasıdır ve 2003’ten bu yana Bosch Grubu bünyesindedir.',
    'Buderus’un duvar tipi kombileri **Logamax plus** adıyla anılır. Marka ayrıca yer tipi kazanlar ve ticari ısıtma çözümleri sunar.',
    '- Buderus duvar tipi kombilerde model adı “Logamax” ile başlar; etiketteki tam adı not edin.\n- Yıllık bakımda yanma ayarı ve yoğuşma gideri kontrol edilir.',
    []),
  g('viessmann', 'Viessmann',
    'Viessmann, 1917’de kurulmuş, Almanya merkezli bir ısıtma teknolojisi markasıdır. Şirketin iklim çözümleri bölümü 2024 yılında ABD merkezli Carrier Global bünyesine geçmiştir; ürünler Viessmann markasıyla sunulmaya devam etmektedir.',
    'Viessmann’ın gamında **yoğuşmalı duvar tipi kombiler (Vitodens ailesi)**, yer tipi kazanlar ve ısı pompaları bulunur.',
    '- Viessmann cihazlarda kumanda paneli modele göre farklıdır; etiketteki model adını not edin.\n- Cihazın kullanma kılavuzu esas alınmalıdır.',
    [], 'viessmann'),
  g('eca', 'E.C.A.',
    'E.C.A., Türkiye’de ısıtma ve tesisat ürünleriyle tanınan, Elginkan Topluluğu’na ait yerli bir markadır.',
    'E.C.A.’nın gamında **duvar tipi yoğuşmalı kombiler**, şofben ve termosifon gibi sıcak su ürünleri ile tesisat ürünleri bulunur.',
    '- Model adını etiketten not edip servis talebinize ekleyin.\n- Kılavuz yoksa model adıyla üreticinin resmi sitesindeki doküman bölümünde arayabilirsiniz.',
    [], 'eca'),
  g('ariston', 'Ariston',
    'Ariston, İtalya merkezli Ariston Group’un (eski adıyla Ariston Thermo) ısıtma ve sıcak su markasıdır.',
    'Ariston’un gamında **duvar tipi yoğuşmalı kombiler**, elektrikli ve ısı pompalı su ısıtıcıları bulunur.',
    '- Ariston gamında Clas, Genus ve Cares gibi seriler bulunur; etiketteki model adını not edin.\n- Cihazın kullanma kılavuzu esas alınmalıdır.',
    [], 'ariston'),
  g('alarko', 'Alarko',
    'Alarko kombileri, Alarko Holding ile Carrier’ın ortaklığı olan Alarko Carrier tarafından Türkiye’de sunulan ısıtma ürünleridir.',
    'Alarko’nun gamında **duvar tipi yoğuşmalı kombiler** ile iklimlendirme ve pompa ürünleri yer alır.',
    '- Model bilgisini etiketten not ederek servis talebinize ekleyin.',
    [], 'alarko'),
  g('airfel', 'Airfel',
    'Airfel, Türkiye’de ısıtma ve iklimlendirme ürünleri sunan bir markadır.',
    'Airfel’in gamında **duvar tipi yoğuşmalı kombiler** ve petek gibi ısıtma ürünleri bulunur.',
    '- Airfel kombilerinde model adı bilgi etiketinde yazar; her model için kendi kılavuzu esastır.',
    [], 'airfel'),
  g('ferroli', 'Ferroli',
    'Ferroli, İtalya merkezli bir ısıtma ve iklimlendirme markasıdır.',
    'Ferroli’nin gamında **duvar tipi kombiler**, kazanlar ve sıcak su ürünleri bulunur.',
    '- Ferroli kombilerde model adı bilgi etiketinde yazar; servis talebinize eklemeniz yeterlidir.',
    [], 'ferroli'),
  g('protherm', 'Protherm',
    'Protherm, Vaillant Group bünyesinde yer alan bir ısıtma markasıdır.',
    'Protherm’in gamında **duvar tipi kombiler** bulunur.',
    '- Protherm, DemirDöküm ve Vaillant ile aynı gruptadır; yine de her modelin kendi kılavuzu esastır.',
    [], 'protherm'),
];
brandGuides.sort((a, b) => BRAND_SLUGS.indexOf(a.codeSlug || a.slug) - BRAND_SLUGS.indexOf(b.codeSlug || b.slug));
