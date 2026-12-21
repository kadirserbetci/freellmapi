// Kurumsal sayfalar: Acil durum, Nasıl çalışıyoruz, Site haritası.
// Güvenlik metinleri bilgi merkezindeki onaylı rehberlerle aynıdır (soru-cevap: gaz kokusu, yanık kokusu;
// sözlük: karbon monoksit; arızalar: kombi su akıtıyor). 187 ve 112 düz metindir, bağlantı değildir.
import { site } from '../config.mjs';
import { services } from '../content/services.mjs';
import { semtSayfalari } from '../content/semt-sayfalari.mjs';
import { legalPages } from '../content/pages.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { blogCategories } from '../../content/blog-kategorileri.mjs';
import { kb, KB_ROOT } from '../../content/bilgi-merkezi.mjs';
import { MODELLER_YOLU } from '../../content/modeller.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, faqSchema } from './layout.mjs';
import { semtYolu } from './semt.mjs';
import { UCRET_YOLU } from './hesaplayici.mjs';
import { HOME, pageHero, SAHA_YOLU } from './pages.mjs';
import { breadcrumbs, section, ctaTrio, eylemSeti, finalCta, processSteps, faqList, sideCard, orderedDistricts } from './components.mjs';

export const ACIL_YOLU = '/acil-durum/';
export const NASIL_YOLU = '/nasil-calisiyoruz/';
export const HARITA_YOLU = '/site-haritasi/';

const KB = (p) => `${KB_ROOT}${p}/`;

// ---------------------------------------------------------------------------
// Acil durum
const ACILLER = [
  {
    id: 'gaz-kokusu', tur: 'gaz', ikon: 'alert', baslik: 'Gaz kokusu', numara: '187 Doğal Gaz Acil',
    giris: 'Çürük yumurtaya benzeyen koku, doğal gaza eklenen koku maddesinden gelir. Kokunun kaynağını bulmaya çalışmayın.',
    adimlar: [
      html`<strong>Kıvılcım çıkarabilecek hiçbir şeyi kullanmayın:</strong> lamba ve priz anahtarı, kapı zili, asansör düğmesi, cep telefonu ve çakmak buna dahildir.`,
      html`<strong>Ana gaz vanasını kapatın.</strong> Vana genellikle sayacın yanındadır; kolu boruya dik gelecek şekilde çevrilir.`,
      html`<strong>Kapı ve pencereleri açın</strong>, ortamı havalandırın.`,
      html`<strong>Binadan çıkın</strong>, komşuları kapıya vurarak uyarın ve 187 Doğal Gaz Acil hattını binanın dışından arayın.`,
    ],
    yapma: 'Kombiyi kapatmak için elektrik düğmesine veya fişe dokunmayın; kokunun geçtiğini düşünüp gaz vanasını kendiniz yeniden açmayın.',
    sonra: html`Kaçak giderilip gaz bağlantısının sızdırmazlığı kontrol edilmeden kombi çalıştırılmaz. <a href="${KB('kombi-soru-cevap/kombiden-gaz-kokusu-gelirse-ne-yapilir')}">Gaz kokusu rehberi</a>`,
  },
  {
    id: 'karbonmonoksit', tur: 'co', ikon: 'info', baslik: 'Karbon monoksit belirtisi', numara: '112 Acil Çağrı',
    giris: 'Karbon monoksit renksiz ve kokusuzdur. Baş ağrısı, baş dönmesi, bulantı, halsizlik ve uyku hâli evde birden fazla kişide aynı anda görülüyor ya da CO alarmı çalıyorsa ciddiye alın.',
    adimlar: [
      html`<strong>Kapı ve pencereleri açın</strong>, kombiyi kapatın ve ortamdan çıkın.`,
      html`<strong>Belirtisi olan kişiler için</strong> 112 Acil Çağrı’yı arayın.`,
      html`<strong>Kombiyi yeniden çalıştırmayın:</strong> önce baca kontrol edilmeli ve sorun giderilmelidir.`,
    ],
    sonra: html`Yıllık bakımda baca gazı analizi ve baca bağlantısının kontrolü bu riski azaltır. <a href="${KB('teknik-sozluk/karbonmonoksit')}">Karbon monoksit nedir?</a>`,
  },
  {
    id: 'su-kacagi', tur: 'su', ikon: 'drop', baslik: 'Kombi su akıtıyor',
    giris: 'Kombinin altından gelen su çoğu zaman acil değildir; ama su elektrik bağlantılarına ulaşıyorsa beklemeden müdahale gerekir.',
    adimlar: [
      html`<strong>Suyun nereden geldiğine bakın:</strong> emniyet ventilinin hortumu, yoğuşma gideri ya da kombinin gövdesi.`,
      html`<strong>Basınç göstergesini okuyun</strong> ve değeri not edin.`,
      html`<strong>Su elektrik bağlantılarına yakınsa</strong> kombiyi kapatın ve fişini çekin.`,
      html`<strong>Kombinin kapağını açmayın</strong>; servis kaydı açın.`,
    ],
    sonra: html`Su kombinin içinden geliyorsa ya da emniyet ventili sürekli su atıyorsa servis gerekir. <a href="${KB('kombi-arizalari/kombi-su-akitiyor')}">Kombi neden su akıtır?</a>`,
  },
  {
    id: 'yanik-kokusu', tur: 'elektrik', ikon: 'power', baslik: 'Yanık kokusu veya duman', numara: '112 Acil Çağrı',
    giris: 'Kablo yalıtımı, bir soket ya da pompa motoru aşırı ısınıyor olabilir. Keskin, boğucu bir yanma kokusu ise eksik yanmaya işaret edebilir.',
    adimlar: [
      html`<strong>Kombiyi kapatın ve sigortasını indirin.</strong> Fişe dokunmak güvenli değilse elektriği panodan kesin.`,
      html`<strong>Ortamı havalandırın.</strong>`,
      html`<strong>Duman ya da alev varsa</strong> binayı terk edin ve 112’yi arayın. Baş ağrısı veya bulantı hissediliyorsa da 112 aranır.`,
      html`<strong>Kombiyi servis kontrol edene kadar</strong> yeniden çalıştırmayın.`,
    ],
    sonra: html`<a href="${KB('kombi-soru-cevap/kombiden-yanik-kokusu-geliyorsa')}">Yanık kokusu rehberi</a>`,
  },
];

export function acilDurumPage() {
  const crumbs = [HOME, { name: 'Acil durumda ne yapılır?', path: ACIL_YOLU }];
  const body = html`${pageHero({
    crumbs,
    h1: 'Kombide acil durumda ne yapılır?',
    lead: 'Gaz kokusu, karbon monoksit belirtisi, su kaçağı ya da yanık kokusu: her durumda güvenle yapabileceklerinizi ve kimi aramanız gerektiğini kısaca anlattık. Önce can güvenliği, sonra kombi.',
    extra: html`<ul class="acil-ozet" aria-label="Durumlar">${ACILLER.map((a) => html`<li><a href="#${a.id}">${icon(a.ikon, 'ico')}<span>${a.baslik}</span></a></li>`)}</ul>`,
  })}
<section class="section section--tight" aria-labelledby="acil-uyari-baslik">
  <div class="wrap">
    <div class="note note--tehlike acil-uyari">
      <p class="note__title" id="acil-uyari-baslik">${icon('alert', 'ico')}Önce acil hatlar</p>
      <p>Kombi 7/24 Ankara bir acil yardım hattı değildir. Gaz kaçağında <strong>187 Doğal Gaz Acil</strong>, zehirlenme belirtisi, yangın veya yaralanmada <strong>112 Acil Çağrı</strong> aranır. Servis kaydını tehlike geçtikten sonra açın.</p>
    </div>
    <div class="acil-kart">
      ${ACILLER.map((a) => html`<article class="acil-kart__oge acil-kart__oge--${a.tur}" id="${a.id}" aria-labelledby="${a.id}-baslik">
        <div class="acil-kart__bas"><span class="acil-kart__ikon">${icon(a.ikon, 'ico')}</span><h2 id="${a.id}-baslik">${a.baslik}</h2>${a.numara ? html`<span class="acil-kart__numara">${a.numara}</span>` : ''}</div>
        <p>${a.giris}</p>
        <ol class="acil-kart__adim">${a.adimlar.map((x) => html`<li>${x}</li>`)}</ol>
        ${a.yapma ? html`<p class="acil-kart__yapma"><strong>Yapmayın:</strong> ${a.yapma}</p>` : ''}
        <p class="acil-kart__sonra">${a.sonra}</p>
      </article>`)}
    </div>
  </div>
</section>
${section({
  id: 'bekletmeyin',
  cls: 'section--alt',
  title: 'Acil değil, ama bekletmeyin',
  intro: 'Aşağıdaki durumlar can güvenliğini tehdit etmez; yine de kombinin bir an önce incelenmesi gerekir.',
  body: html`<div class="acil-bekleme">
    <ul class="checklist">
      <li>Kış günü kombi hiç çalışmıyor ve ev soğuyor.</li>
      <li>Basınç birkaç günde bir düşüyor ya da emniyet ventili sürekli su atıyor.</li>
      <li>Aynı hata kodu, bir kez resetledikten sonra tekrar ediyor.</li>
      <li>Petekler ısınmıyor ya da musluktan sıcak su gelmiyor.</li>
    </ul>
    <div class="acil-bekleme__eylem">
      <p>Servis kaydı açın ya da WhatsApp’tan arayın, yazın. Talepler ${site.hours.label} alınır; ziyaret saati ekip durumuna göre planlanır.</p>
      ${eylemSeti({ loc: 'acil-bekletmeyin' })}
    </div>
  </div>`,
})}
${finalCta({ title: 'Tehlike geçti, kombinin kontrol edilmesi mi gerekiyor?', text: 'Servis kaydı açın; kombiyi yerinde inceleyip arızanın nedenini ve ücreti işlemden önce söyleyelim.' })}`;
  return page({
    path: ACIL_YOLU,
    title: 'Kombide Acil Durum: Gaz Kokusu, Su Kaçağı | Kombi 7/24 Ankara',
    description: 'Gaz kokusu, karbon monoksit belirtisi, su kaçağı ve yanık kokusunda kombide ilk yapılacaklar. 187 Doğal Gaz Acil ve 112 Acil Çağrı ne zaman aranır, neler yapılmaz?',
    body,
    crumbs,
    pageType: 'guide',
  });
}

// ---------------------------------------------------------------------------
// Nasıl çalışıyoruz
const UCRET_ETKENLERI = [
  ['Kombi tipi', 'Yoğuşmalı kombilerde sifon, yoğuşma gideri ve yanma ayarı gibi ek adımlar bulunur.'],
  ['İşlemin kapsamı', 'Bakım, arıza onarımı, revizyon ya da petek temizliği farklı işlem ve süre gerektirir.'],
  ['Cihazın durumu', 'Uzun süre bakım görmemiş, kireçlenmiş ya da kurumlanmış cihazda temizlik daha uzun sürer.'],
  ['Parça ihtiyacı', 'Değişmesi gereken parça varsa gerekçesi ve ücreti önceden söylenir; onayınız alınır.'],
];
const HAZIRLIK = [
  ['tag', 'Marka ve model', 'Kombinin önündeki ya da altındaki bilgi etiketinde yazar.'],
  ['code', 'Ekrandaki kod', 'Göründüğü gibi yazın; mümkünse fotoğrafını çekin.'],
  ['gauge', 'Basınç değeri', 'Son günlerde ibrenin gösterdiği değerleri not edin.'],
  ['info', 'Belirtiler', 'Ne zaman başladı, ısıtmada mı sıcak suda mı oluyor, ses ya da koku var mı?'],
  ['wrench', 'Kombiye erişim', 'Kombinin önünü ve altını boşaltın; dolap içindeyse kapaklarını açın.'],
  ['calendar', 'Geçmiş', 'Son bakım tarihi, daha önce değişen parçalar ve garanti durumu.'],
];
const NASIL_SSS = [
  { q: 'Servis ne zaman gelir?', a: 'Talebinizi aldığımızda konumunuza ve o günkü yoğunluğa göre en yakın uygun zamanı planlarız; kesin saat WhatsApp’tan netleştirilir. 7/24 ifadesi talep alımını anlatır; ziyaret saati ekip durumuna göre belirlenir.' },
  { q: 'Ücreti ne zaman öğrenirim?', a: 'Kombi görüldükten ve arıza tespiti yapıldıktan sonra, işleme başlamadan önce. Onay vermezseniz işlem yapılmaz. Servis ücreti, adrese geliş ve arıza tespiti için alınan ziyaret ücretidir.' },
  { q: 'Parça değişmesi gerekirse ne olur?', a: 'Değişmesi gereken parça varsa gerekçesi ve ücreti önceden söylenir; onayınız alınmadan parça değiştirilmez.' },
  { q: 'Garantisi devam eden kombime bakıyor musunuz?', a: 'Garanti süresi devam eden cihazlarda işlemleri üreticinin yetkili servisine yaptırmanızı öneririz. Garanti süresi dolmuş cihazlarda bakım, arıza tespiti ve onarım için servis kaydı oluşturabilirsiniz.' },
  { q: 'Servis kaydı formundaki bilgilerim nereye gidiyor?', a: 'Form bilgilerinizi sitemizde saklamaz. Talebiniz hazır bir WhatsApp mesajı olarak açılır; mesajı siz gönderirsiniz.' },
];

export function nasilCalisiyoruzPage() {
  const crumbs = [HOME, { name: 'Nasıl çalışıyoruz?', path: NASIL_YOLU }];
  const body = html`${pageHero({
    crumbs,
    h1: 'Nasıl çalışıyoruz?',
    lead: 'Servis talebinden teslime kadar her adımda ne olacağını, ücretin ne zaman bildirildiğini ve servis gelmeden önce neleri hazırlayabileceğinizi anlatıyoruz.',
    ctas: ctaTrio({ loc: 'nasil-hero' }),
  })}
${section({
  id: 'adimlar',
  title: 'Servis dört adımda ilerler',
  body: processSteps(),
})}
<section class="section section--alt" aria-labelledby="ayrinti-baslik">
  <div class="wrap content-grid">
    <article class="prose">
      <h2 id="ayrinti-baslik">Adım adım ne olur?</h2>
      <h3>1. Talep</h3>
      <p>WhatsApp’tan arayabilir, yazabilir ya da <a href="/servis-kaydi/">servis kaydı formunu</a> doldurabilirsiniz. Markayı, belirtiyi, varsa ekrandaki kodu ve ilçe ile mahallenizi yazmanız yeterli. Form bilgilerinizi sitemizde saklamaz; talep, hazır bir WhatsApp mesajı olarak açılır.</p>
      <h3>2. Ön bilgi ve randevu</h3>
      <p>Talebinizi inceleyip size dönüyoruz. Belirtiye göre olası nedenleri anlatıyor, güvenle yapabileceğiniz kontrolleri söylüyoruz. Ziyaret zamanını konumunuza ve o günkü yoğunluğa göre birlikte belirliyoruz.</p>
      <h3>3. Yerinde teşhis ve ücret onayı</h3>
      <p>Teknisyen kombiyi çalıştırarak kontrol eder: gaz, su, elektrik ve baca bağlantıları, ateşleme ve emniyet elemanları. Arızanın nedeni, yapılacak işlem ve ücret işleme başlamadan önce size söylenir. Onay vermezseniz işlem yapılmaz.</p>
      <h3>4. İşlem, test ve teslim</h3>
      <p>Onayınızla işlem yapılır. Kombi ısıtma ve sıcak su modlarında çalıştırılır; basınç ve bağlantılar kontrol edilerek teslim edilir.</p>
      <h2>Ücret nasıl belirlenir?</h2>
      <p>Sitede fiyat yayımlamıyoruz; ücret, kombinin durumu görülmeden doğru söylenemez. Teklifi belirleyen başlıca etkenler:</p>
      <ul>${UCRET_ETKENLERI.map(([t, d]) => html`<li><strong>${t}.</strong> ${d}</li>`)}</ul>
      <p>Servis ücreti, adrese geliş ve arıza tespiti için alınan ziyaret ücretidir. Kombinizin bilgileriyle <a href="${UCRET_YOLU}">fiyat teklifi isteyebilirsiniz</a>.</p>
    </article>
    <div class="content-grid__side">${sideCard({ loc: 'nasil-yan' })}</div>
  </div>
</section>
${section({
  id: 'hazirlik',
  title: 'Servis gelmeden önce hazırlık',
  intro: 'Bu bilgiler doğru parçayla gelmemize ve ziyaretin kısa sürmesine yardımcı olur.',
  body: html`<ul class="hazirlik">${HAZIRLIK.map(([ic, t, d]) => html`<li><span class="hazirlik__ikon">${icon(ic, 'ico')}</span><div><strong>${t}</strong><p>${d}</p></div></li>`)}</ul>
  <div class="note note--guvenli hazirlik__not"><p class="note__title">${icon('shield', 'ico')}Kendiniz denemeyin</p><p>Servis gelmeden önce kombinin kapağını açmayın, gaz veya elektrik bağlantılarını kurcalamayın. Güvenle yapabilecekleriniz: basıncı okumak, gaz vanasının açık olduğunu görmek, bir kez reset denemek ve sonucu not etmek. <a href="${KB('kombi-bakimi/servis-gelmeden-once-yapilacaklar')}">Ayrıntılı liste</a></p></div>`,
})}
${section({
  id: 'ilkeler',
  cls: 'section--alt',
  title: 'Çalışma ilkelerimiz',
  body: html`<ul class="ilke-liste">
    <li>${icon('gauge', 'ico ico--lg')}<strong>Önce teşhis, sonra işlem</strong><p>Kombi çalıştırılarak kontrol edilir; arızanın nedeni bulunmadan parça değiştirilmez.</p></li>
    <li>${icon('shield', 'ico ico--lg')}<strong>Ücret önceden, onay sizden</strong><p>Yapılacak işlem ve ücret işlemden önce söylenir; onayınız olmadan işlem yapılmaz.</p></li>
    <li>${icon('check', 'ico ico--lg')}<strong>Test ederek teslim</strong><p>Kombi ısıtma ve sıcak su modlarında çalıştırılır; basınç ve bağlantılar kontrol edilir.</p></li>
    <li>${icon('clock', 'ico ico--lg')}<strong>7/24 servis talebi</strong><p>Talepler ${site.hours.label} alınır; ziyaret saati ekip durumuna göre birlikte planlanır.</p></li>
    <li>${icon('lock', 'ico ico--lg')}<strong>Bilgileriniz sitede saklanmaz</strong><p>Servis kaydı formu bilgilerinizi bir sunucuya göndermez; talebiniz WhatsApp mesajı olarak açılır.</p></li>
    <li>${icon('info', 'ico ico--lg')}<strong>Bağımsız teknik servis</strong><p>${site.independentNotice}</p></li>
  </ul>`,
})}
${section({
  id: 'sss',
  title: 'Sık sorulanlar',
  body: html`<div class="narrow">${faqList(NASIL_SSS, { idPrefix: 'nasil' })}</div>`,
})}
${finalCta({})}`;
  return page({
    path: NASIL_YOLU,
    title: 'Nasıl Çalışıyoruz: Servis Süreci ve Ücret | Kombi 7/24 Ankara',
    description: 'Kombi 7/24 Ankara’da servis nasıl işler? Talep, randevu, yerinde teşhis ve ücret onayı, işlem ve test; servis gelmeden önce hazırlık ve çalışma ilkelerimiz.',
    body,
    crumbs,
    schema: [faqSchema(NASIL_SSS)],
    pageType: 'page',
  });
}

// ---------------------------------------------------------------------------
// Site haritası: sitenin bütün bölümleri; bilgi merkezi ve blog yazıları kendi dizin sayfalarında listelenir.
const baglanti = (href, ad) => html`<li><a href="${href}">${ad}</a></li>`;

export function siteHaritasiPage() {
  const crumbs = [HOME, { name: 'Site haritası', path: HARITA_YOLU }];
  const semtByIlce = new Map();
  for (const st of semtSayfalari) {
    if (!semtByIlce.has(st.ilce)) semtByIlce.set(st.ilce, []);
    semtByIlce.get(st.ilce).push(st);
  }
  const body = html`<section class="phero phero--light phero--compact"><div class="wrap">${breadcrumbs(crumbs)}<h1>Site haritası</h1><p class="phero__lead">Sitedeki bütün bölümler tek sayfada. Bilgi merkezi rehberleri ve blog yazıları kendi bölüm sayfalarında listelenir.</p></div></section>
<div class="wrap haritasi">
  <section class="haritasi__grup" aria-labelledby="h-servis">
    <h2 id="h-servis">Kombi servisi</h2>
    <ul>
      ${baglanti('/', 'Ana sayfa')}
      ${baglanti('/hizmetler/', 'Tüm hizmetler')}
      ${services.map((s) => baglanti(`/hizmetler/${s.slug}/`, esc(s.name)))}
      ${baglanti(UCRET_YOLU, 'Fiyat teklifi')}
      ${baglanti('/servis-kaydi/', 'Servis kaydı')}
      ${baglanti(MODELLER_YOLU, 'Kombi modelleri')}
    </ul>
  </section>
  <section class="haritasi__grup" aria-labelledby="h-marka">
    <h2 id="h-marka">Markalar</h2>
    <ul>
      ${baglanti('/markalar/', 'Tüm markalar')}
      ${BRANDS.map((b) => baglanti(brandPath(b.slug), `${esc(b.name)} kombi servisi`))}
    </ul>
  </section>
  <section class="haritasi__grup" aria-labelledby="h-bilgi">
    <h2 id="h-bilgi">Kombi Teknik Bilgi Merkezi</h2>
    <ul>
      ${baglanti(KB_ROOT, 'Bilgi merkezi ana sayfası')}
      ${kb.categories.map((c) => baglanti(c.path, `${esc(c.name)} (${c.count})`))}
    </ul>
  </section>
  <section class="haritasi__grup" aria-labelledby="h-blog">
    <h2 id="h-blog">Blog</h2>
    <ul>
      ${baglanti('/blog/', 'Tüm yazılar')}
      ${blogCategories.map((c) => baglanti(`/blog/kategori/${c.slug}/`, esc(c.name)))}
    </ul>
  </section>
  <section class="haritasi__grup" aria-labelledby="h-kurumsal">
    <h2 id="h-kurumsal">Kurumsal</h2>
    <ul>
      ${baglanti('/hakkimizda/', 'Hakkımızda')}
      ${baglanti(NASIL_YOLU, 'Nasıl çalışıyoruz?')}
      ${baglanti(SAHA_YOLU, 'Sahadan gerçek kareler')}
      ${baglanti(ACIL_YOLU, 'Acil durumda ne yapılır?')}
      ${baglanti('/sss/', 'Sıkça sorulan sorular')}
      ${baglanti('/iletisim/', 'İletişim')}
      ${baglanti('/gorsel-kaynaklari/', 'Görsel kaynakları')}
    </ul>
  </section>
  <section class="haritasi__grup" aria-labelledby="h-yasal">
    <h2 id="h-yasal">Yasal metinler</h2>
    <ul>${Object.entries(legalPages).map(([slug, p]) => baglanti(`/${slug}/`, esc(p.h1)))}</ul>
  </section>
  <section class="haritasi__grup haritasi__grup--bolge" aria-labelledby="h-bolge">
    <h2 id="h-bolge">Hizmet bölgeleri</h2>
    <p class="haritasi__bolge-giris"><a href="/bolgeler/">Tüm bölgeler</a>: 9 ilçe ve semt sayfaları</p>
    <div class="haritasi__ilceler">
      ${orderedDistricts.map((d) => html`<div class="haritasi__ilce">
        <h3><a href="/bolgeler/${d.path}/">${d.name} kombi servisi</a></h3>
        ${(semtByIlce.get(d.slug) || []).length ? html`<ul class="haritasi__semtler" aria-label="${d.name} semtleri">${semtByIlce.get(d.slug).map((st) => baglanti(semtYolu(st), esc(st.ad)))}</ul>` : ''}
      </div>`)}
    </div>
  </section>
</div>`;
  return page({
    path: HARITA_YOLU,
    title: 'Site Haritası | Kombi 7/24 Ankara',
    description: 'Kombi 7/24 Ankara sitesindeki bütün bölümler: kombi servisi hizmetleri, hizmet bölgeleri ve semtler, markalar, Kombi Teknik Bilgi Merkezi, blog ve kurumsal sayfalar.',
    body,
    crumbs,
    pageType: 'hub',
  });
}
