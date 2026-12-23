// Marka sayfaları: /markalar/ (logo duvarı) ve /markalar/<marka>-kombi-servisi/.
// Logolar üreticilerin kurumsal renkleriyle, yalnızca hizmet verilen cihazın markasını belirtmek için kullanılır;
// her sayfada bağımsız servis bildirimi yer alır (yetkili servis izlenimi verilmez).
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { services } from '../content/services.mjs';
import { districts } from '../content/districts.mjs';
import { site } from '../config.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { img } from './components.mjs';
import { HOME, finalCta, hizmetSatirlari, ikiBas, kapakEylem, kesifBandi, markaIzgarasi, pageHero, sayfaIci, sideCard, sssBolumu } from './ic.mjs';
import { brandGuides } from '../../content/marka-rehberleri.mjs';
import { kb, KB_ROOT } from '../../content/bilgi-merkezi.mjs';
import { mahalleSayisi } from '../content/mahalleler.mjs';
import { MODELLER_YOLU, markaModelListesi } from '../../content/modeller.mjs';
import { etiketBolumu, modelListesiHtml } from './modeller.mjs';

const HUB = { name: 'Kombi Markaları', path: '/markalar/' };
const guideOf = (slug) => brandGuides.find((g) => g.slug === slug);
export const modelSayisi = (slug) => markaModelListesi(slug).length;
/** Marka kartının bağlantısı: modeli olan markada doğrudan model listesine gider */
export const markaModelHref = (b) => (modelSayisi(b.slug) ? `${brandPath(b.slug)}#modeller` : brandPath(b.slug));

const FOREIGN = new Set(['vaillant', 'bosch', 'buderus', 'viessmann', 'ariston', 'protherm', 'ferroli']);
/** Büyük harfe çevrilen düğmelerde yabancı marka adı Türkçe kurala göre “VİESSMANN” olmasın */
export const brandNameHtml = (b) => (FOREIGN.has(b.slug) ? html`<span lang="en">${esc(b.name)}</span>` : esc(b.name));

/** Bağımsız servis bildirimi (metin config'te, birebir) */
export const DISCLAIMER = site.independentNotice;

/** Marka ve model sayfalarının üstünde okunur bildirim kutusu */
export const independentNote = () => html`<aside class="indep" aria-label="Bağımsız servis bildirimi">${icon('info', 'ico')}<p>${DISCLAIMER}</p></aside>`;
export const independentBox = () => html`<div class="wrap indep-wrap">${independentNote()}</div>`;

/** Üretici logosu, kendi kurumsal renkleriyle */
export const brandLogo = (b, { eager = false } = {}) =>
  html`<img class="brandlogo" src="/images/markalar/${b.logo.file}" width="${b.logo.w}" height="${b.logo.h}" alt="${esc(b.name)} logosu" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;

/** Rehber sayfaları için marka kartı: marka servis sayfasına bağlanır */
export const brandSideCard = (slug, { eager = true } = {}) => {
  const b = BRANDS.find((x) => x.slug === slug);
  if (!b) return '';
  return html`<div class="yanmarka">
    ${brandLogo(b, { eager })}
    <a class="link-strong" href="${brandPath(b.slug)}">${brandNameHtml(b)} kombi bakım ve tamiri${icon('chev-r', 'ico ico--sm')}</a>
  </div>`;
};

export function brandHubPage() {
  const crumbs = [HOME, HUB];
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'secim',
    h1: 'Hizmet verdiğimiz kombi markaları',
    lead: 'Ankara’da Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko başta olmak üzere <strong>tüm marka kombilere</strong> bakım, arıza tespiti ve onarım hizmeti veriyoruz. Modelinizi seçtiğinizde servis kaydı marka ve modeliyle hazır açılır.',
    ctas: kapakEylem({ loc: 'markalar-hero' }),
    media: html`<div class="secim">
      <h2 id="markalar">Markanızı seçin</h2>
      ${markaIzgarasi()}
      <p class="markaana__not"><a class="link-strong" href="${MODELLER_YOLU}">Tüm markaların kombi modelleri${icon('chev-r', 'ico ico--sm')}</a></p>
    </div>`,
  })}
${independentBox()}
${hataKoduBolumu()}
${etiketBolumu()}
${finalCta({ title: 'Kombinizin markası listede yok mu?', text: 'Kombinizin markasını ve modelini yazmanız yeterli; ona da bakıyoruz.' })}`;
  return page({
    path: HUB.path,
    title: 'Kombi Markaları: Bakım ve Onarım Hizmeti | Kombi 7/24 Ankara',
    description: 'Ankara’da tüm marka kombilere bakım ve onarım: Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston ve diğerleri. Bağımsız kombi teknik servisi.',
    body,
    crumbs,
    pageType: 'hub',
  });
}

export function brandPage(b) {
  const path = brandPath(b.slug);
  const crumbs = [HOME, HUB, { name: `${b.name} Kombi Servisi`, path }];
  const guide = guideOf(b.slug);
  const n = modelSayisi(b.slug);
  const waMsg = `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${b.name} kombim için teknik servis desteği almak istiyorum.`;
  const formHref = `/servis-kaydi/?marka=${encodeURIComponent(b.name)}`;
  const faq = [
    ...(guide?.faq || []).map(([q, a]) => ({ q, a })),
    { q: `${b.name} kombim garantideyse ne yapmalıyım?`, a: `Garanti süresi devam eden cihazlarda işlemleri üreticinin yetkili servisine yaptırmanızı öneririz. Garanti süresi dolmuş cihazlarda bakım, arıza tespiti ve onarım için servis kaydı oluşturabilirsiniz.` },
    { q: `${b.name} kombi için servis kaydında neleri belirtmeliyim?`, a: 'Kombinin model adını (bilgi etiketinde yazar), ekrandaki hata kodunu, yaşadığınız belirtiyi, ilçe ve mahallenizi yazmanız tespiti hızlandırır.' },
  ];
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'marka',
    h1: `${b.name} kombi bakım ve tamiri`,
    lead: `Ankara’da ${b.name} kombilerin bakımı, arıza tespiti, anakart tamiri, revizyonu ve petek temizliği için profesyonel teknik servis. Telefon, WhatsApp veya online servis kaydıyla ulaşın.`,
    ctas: kapakEylem({ loc: 'marka-hero', waMsg, formHref }),
    media: html`<div class="levha">
      <span class="levha__logo">${brandLogo(b, { eager: true })}</span>
      <dl class="levha__liste">
        ${n ? html`<div><dt>Model</dt><dd><a href="#modeller">${n} ${esc(b.name)} modeli</a></dd></div>` : ''}
        <div><dt>Hizmet</dt><dd>Bakım, tamir, revizyon, anakart, petek, arıza tespiti</dd></div>
        <div><dt>Bölge</dt><dd>Ankara’nın 9 ilçesi</dd></div>
        <div><dt>Servis</dt><dd>Bağımsız teknik servis</dd></div>
      </dl>
    </div>`,
  })}
${independentBox()}
${n ? html`<section class="section" id="modeller" aria-labelledby="modeller-baslik"><div class="wrap">
  ${ikiBas('modeller-baslik', `${b.name} kombi modelleri`, `Geçmişten bugüne ${b.name} kombi modelleri. Modelinize dokunun; servis kaydı marka ve modeliyle hazır açılır.`)}
  ${modelListesiHtml(b)}<p class="modeller__not"><a class="link-strong" href="${MODELLER_YOLU}#${b.slug}">Tüm markaların kombi modelleri${icon('chev-r', 'ico ico--sm')}</a></p>
</div></section>` : ''}
${hataKoduBolumu({ marka: b.slug })}
<div class="wrap content-grid">
  ${sayfaIci([{ id: 'hakkinda', text: `${b.name} kombiler hakkında` }, { id: 'ariza', text: 'Kombiniz arıza verirse' }, { id: 'hizmetler', text: 'Verdiğimiz hizmetler' }, { id: 'sss', text: 'Sorular' }])}
  <article class="prose">
    <h2 id="hakkinda">${esc(b.name)} kombiler hakkında</h2>
    ${guide?.about ? html`<p>${guide.about}</p>` : ''}
    ${guide ? html`<p><a class="link-strong" href="${KB_ROOT}kombi-markalari/${b.slug}/">${esc(b.name)} marka rehberi${icon('chev-r', 'ico ico--sm')}</a></p>` : ''}
    <h2 id="ariza">Kombiniz arıza verirse ne yapmalısınız?</h2>
    <ul class="checklist">
      <li>Kombi çalışmıyorken ve içindeki su soğukken basınç göstergesi 1,5 bar civarında olmalıdır.</li>
      <li>Ekranda bir uyarı ya da kod görürseniz kombiye kendiniz müdahale etmeyin. Servis kaydı açın; ekibimiz gelsin, kombinize baksın.</li>
      <li>Gaz kokusu alırsanız kombiyi çalıştırmayın, gaz vanasını kapatın ve 187 Doğal Gaz Acil’i arayın.</li>
    </ul>
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'marka-yan' })}</div>
</div>
<section class="section" aria-labelledby="hizmetler"><div class="wrap">
  ${ikiBas('hizmetler', `${esc(b.name)} kombiler için verdiğimiz hizmetler`, '')}
  ${hizmetSatirlari(services, (s) => (/^Petek/.test(s.name) ? esc(s.name[0] + s.name.slice(1).toLocaleLowerCase('tr')) : html`${esc(b.name)} ${s.name.toLocaleLowerCase('tr')}`))}
</div></section>
${sssBolumu({ baslik: `${esc(b.name)} kombi servisi hakkında sorular`, sorular: faq, idPrefix: 'm', waMsg: `Merhaba, Kombi 7/24 Ankara. ${b.name} kombimle ilgili bir sorum var: ` })}
${kesifBandi({ markaBaslik: 'Diğer kombi markaları', ilceBaslik: `${b.name} kombiler için servis verdiğimiz ilçeler`, haricMarka: b.slug })}
${finalCta({ waMsg, formHref, title: `${b.name} kombiniz için servis mi gerekiyor?` })}`;

  return page({
    path,
    title: `${b.name} Kombi Bakım ve Tamiri Ankara | Kombi 7/24 Ankara`,
    description: `Ankara’da ${b.name} kombi bakımı, arıza tespiti, anakart tamiri ve petek temizliği.${n ? ` ${n} ${b.name} modeli için servis kaydı.` : ''} Bağımsız kombi teknik servisi.`,
    body,
    crumbs,
    waMsg,
    pageType: 'brand',
    ogImage: `/images/og/marka-${b.slug}.jpg`,
    pageKey: b.slug,
    schema: [
      {
        '@type': 'Service',
        '@id': abs(path) + '#service',
        name: `${b.name} kombi bakım ve tamiri`,
        serviceType: 'Kombi teknik servisi',
        url: abs(path),
        provider: { '@id': businessId },
        areaServed: { '@type': 'City', name: 'Ankara' },
        brand: { '@type': 'Brand', name: b.name },
      },
      faqSchema(faq),
    ],
  });
}

/** Hakkımızda: sitenin ve hizmetin ölçülebilir kapsamı (derlemede veriden hesaplanır; işletme performansı iddiası yok) */
export const factsBand = () => {
  const modelToplam = BRANDS.reduce((n, b) => n + modelSayisi(b.slug), 0);
  const mahalle = districts.reduce((n, d) => n + mahalleSayisi(d.slug), 0);
  const items = [
    ['İlçe', districts.length, `${mahalle} mahallenin tamamına servis veriyoruz.`, '/bolgeler/'],
    ['Marka', BRANDS.length, 'Listede olmayan markalar dahil bütün kombilere bakıyoruz.', '/markalar/'],
    ['Model', modelToplam, 'Modelinizi seçin, servis kaydı hazır açılsın.', MODELLER_YOLU],
    ['Teknik yazı', kb.all.length, 'Parçalar, arızalar, bakım ve kullanım üzerine.', KB_ROOT],
  ];
  return html`<section class="section kapsam" aria-labelledby="rakamlar-baslik"><div class="wrap">
    ${ikiBas('rakamlar-baslik', 'Çalışma alanımız', 'Nerelere, hangi kombiler için geldiğimiz ve bilgi merkezinde neler bulabileceğiniz.')}
    <ul class="kapsam__liste">${items.map(([ad, n, not, href]) => html`<li><a href="${href}"><strong>${n} ${ad.toLocaleLowerCase('tr')}</strong><span>${not}</span>${icon('chev-r', 'ico ico--sm')}</a></li>`)}</ul>
  </div></section>`;
};

/**
 * “Kombiniz hata kodu mu veriyor?” bölümü (işletme sahibinin isteği): kodun anlamı yazılmaz; müşteri ekrandaki
 * kodu servis kaydına yazar, ekip gelip yerinde bakar. Form ?kod= ve ?marka= ile servis kaydını ön doldurur.
 */
// Kombi ekranındaki yedi parçalı rakamlar: parçalar a–g sırasıyla, her hane 60×108 birim. Sayfa "F.28" ile açılır; yazılan kodu bolumler.js gösterir.
const PARCALAR = ['M11 3H49L40 13H20Z', 'M52 6V50L47 54L42 49V16Z', 'M52 102V59L47 55L42 60V92Z', 'M11 105H49L40 95H20Z', 'M8 102V59L13 55L18 60V92Z', 'M8 6V50L13 54L18 49V16Z', 'M15 54L20 49H40L45 54L40 59H20Z'];
const ACILIS = [[0, 0], [113, 1], [91, 0], [127, 0]];
const kodEkrani = () => html`<div class="kodekran" aria-hidden="true">${img('uc-ekran', '', { sizes: '(min-width: 1000px) 560px, 92vw' })}<svg class="kodekran__rakam" viewBox="-14 -20 334 148" focusable="false" data-kod-ekran>${ACILIS.map(([m, n], i) => html`<g transform="translate(${i * 78} 0)">${PARCALAR.map((d, j) => html`<path d="${d}"${m & (1 << j) ? ' class="is-yanik"' : ''}/>`)}<circle cx="64" cy="100" r="6"${n ? ' class="is-yanik"' : ''}/></g>`)}</svg></div>`;
const KOD_ADIM = [['Kodu yazın', 'Ekranda göründüğü gibi.'], ['Servis kaydını oluşturun', 'Marka, model ve adresinizle.'], ['Ekibimiz gelsin, baksın', 'Arızayı yerinde tespit eder, ücreti işe başlamadan söyler.']];

/** Hata kodu girişi: kod ve marka servis kaydına taşınır; kod açıklaması ya da teşhis verilmez (işletme kararı) */
export const hataKoduBolumu = ({ marka } = {}) => {
  const b = marka && BRANDS.find((x) => x.slug === marka);
  return html`<section class="section kodcta" id="hata-kodu" aria-labelledby="hata-kodu-baslik">
  <div class="kodcta__ic">
    <div class="kodcta__yazi">
      <h2 id="hata-kodu-baslik">${b ? html`${esc(b.name)} kombiniz hata kodu mu veriyor?` : 'Kombiniz hata kodu mu veriyor?'}</h2>
      <p>Kodu yazın, servis kaydınıza ekleyelim. <strong>Kod tek başına kesin teşhis değildir</strong>; aynı kodun birden çok nedeni olabilir.</p>
      <form class="kodcta__form" action="/servis-kaydi/#servis-formu" method="get" data-track="hata_kodu_servis" data-loc="${b ? 'marka' : 'genel'}">
        <label class="kodcta__ekran"><span>Ekrandaki kod</span>
          <input name="kod" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ör. F.28" enterkeyhint="go" data-kod-yaz></label>
        ${b
        ? html`<input type="hidden" name="marka" value="${esc(b.name)}">`
        : html`<label class="kodcta__field"><span>Kombinizin markası</span>
          <select name="marka"><option value="">Seçiniz</option>${BRANDS.map((x) => html`<option>${esc(x.name)}</option>`)}<option>Diğer</option></select></label>`}
        <button class="btn btn--ember kodcta__btn" type="submit"><span>Servis kaydına ekle</span>${icon('chev-r', 'ico ico--sm')}</button>
      </form>
    </div>
    ${kodEkrani()}
    <ol class="kodcta__adim">${KOD_ADIM.map(([t, d]) => html`<li><strong>${t}</strong><span>${d}</span></li>`)}</ol>
  </div>
</section>`;
};
