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
import { ctaTrio, section, faqList, finalCta, sideCard, chipLinks, img } from './components.mjs';
import { pageHero, HOME } from './pages.mjs';
import { brandGuides } from '../../content/marka-rehberleri.mjs';
import { kb, KB_ROOT } from '../../content/bilgi-merkezi.mjs';
import { mahalleSayisi } from '../content/mahalleler.mjs';
import { MODELLER_YOLU, markaModelListesi } from '../../content/modeller.mjs';
import { modelListesiHtml } from './modeller.mjs';

const HUB = { name: 'Kombi Markaları', path: '/markalar/' };
const guideOf = (slug) => brandGuides.find((g) => g.slug === slug);
const modelSayisi = (slug) => markaModelListesi(slug).length;
/** Marka kartının bağlantısı: modeli olan markada doğrudan model listesine gider */
const markaModelHref = (b) => (modelSayisi(b.slug) ? `${brandPath(b.slug)}#modeller` : brandPath(b.slug));

const FOREIGN = new Set(['vaillant', 'bosch', 'buderus', 'viessmann', 'ariston', 'protherm', 'ferroli']);
/** Büyük harfe çevrilen düğmelerde yabancı marka adı Türkçe kurala göre “VİESSMANN” olmasın */
export const brandNameHtml = (b) => (FOREIGN.has(b.slug) ? html`<span lang="en">${esc(b.name)}</span>` : esc(b.name));

/** Bağımsız servis bildirimi (metin config'te, birebir) */
export const DISCLAIMER = site.independentNotice;

/** Marka ve model sayfalarının üstünde okunur bildirim kutusu */
export const independentNote = () => html`<aside class="indep" aria-label="Bağımsız servis bildirimi">${icon('info', 'ico')}<p>${DISCLAIMER}</p></aside>`;
export const independentBox = () => html`<div class="wrap indep-wrap">${independentNote()}</div>`;

/** Baş harf rozeti (logo bulunmayan yerler için yedek) */
const initialOf = (b) => b.name.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, '').charAt(0).toLocaleUpperCase('tr');
export const brandMono = (b, cls = 'brandmono') => html`<span class="${cls}" aria-hidden="true">${initialOf(b)}</span>`;

/** Üretici logosu, kendi kurumsal renkleriyle */
export const brandLogo = (b, { eager = false } = {}) =>
  html`<img class="brandlogo" src="/images/markalar/${b.logo.file}" width="${b.logo.w}" height="${b.logo.h}" alt="${esc(b.name)} logosu" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;

/** Logo kartlarından oluşan marka duvarı (ana sayfa ve /markalar/) */
export const brandLogoWall = ({ exclude } = {}) => html`<ul class="logowall">${BRANDS.filter((b) => b.slug !== exclude).map((b) => {
  const n = modelSayisi(b.slug);
  return html`<li><a class="logocard" href="${markaModelHref(b)}">
    <span class="logocard__logo">${brandLogo(b)}</span>
    <span class="logocard__name">${brandNameHtml(b)}</span>
    <span class="logocard__meta">${n ? `${n} model · servis kaydı aç` : 'Bakım ve onarım'}${icon('chev-r', 'ico ico--sm')}</span>
  </a></li>`;
})}</ul>`;

/** Marka çipleri: düz metin bağlantılar (hizmet ve ilçe sayfaları) */
const brandChips = (cls = 'brandtags') => html`<ul class="${cls}">${BRANDS.map((b) => html`<li><a class="brandtag" href="${brandPath(b.slug)}"><span>${brandNameHtml(b)}</span></a></li>`)}</ul>`;

/** Ana sayfa: hizmet verilen markalar. Kaydırma ya da sürükleme yok; 12 logo ve "diğer markalar" kartı
 *  tek bakışta ekrana sığan bir ızgarada durur (masaüstü 7, tablet 4, telefon 3 sütun). */
export const brandLogoMarquee = () => html`<section class="markabant" aria-labelledby="markalar-serit">
  <div class="wrap">
    <div class="markabant__bas">
      <div class="markabant__yazi">
        <h2 id="markalar-serit" class="markabant__baslik">Her marka, her model kombi</h2>
        <p class="markabant__metin">En sık baktığımız markalar aşağıda. Kombiniz bu listede olmasa da, yıllar önce üretilmiş bir model de olsa fark etmez: Ankara’da <strong>tüm marka ve model kombilere</strong> bakım, arıza tespiti ve onarım hizmeti veriyoruz.</p>
      </div>
      <a class="link-strong markabant__tum" href="/markalar/">Tüm markalar${icon('chev-r', 'ico ico--sm')}</a>
    </div>
    <div class="markabant__sahne" data-halka-sahne>
    <ul class="markabant__izgara" data-halka style="--n:${BRANDS.length}">
      ${BRANDS.map((b, i) => html`<li style="--i:${i}"><a class="markabant__logo" href="${markaModelHref(b)}" title="${esc(b.name)} kombi servisi">${brandLogo(b)}<span class="sr-only">${esc(b.name)} kombi bakım ve tamiri</span></a></li>`)}
      <li class="markabant__diger-li"><a class="markabant__diger" href="/servis-kaydi/#servis-formu" data-track="form_cta_click" data-loc="markalar-diger">
        <span class="markabant__arti" aria-hidden="true">+</span>
        <span class="markabant__diger-metin"><strong>Markanız listede yok mu?</strong><span>Ona da bakıyoruz. Servis kaydında markayı yazmanız yeterli.</span></span>
        ${icon('chev-r', 'ico markabant__ok')}
      </a></li>
    </ul>
    <span class="markabant__zemin" aria-hidden="true"></span>
    </div>
    <a class="markabant__diger markabant__diger--ayri" href="/servis-kaydi/#servis-formu" data-track="form_cta_click" data-loc="markalar-diger">
        <span class="markabant__arti" aria-hidden="true">+</span>
        <span class="markabant__diger-metin"><strong>Markanız listede yok mu?</strong><span>Ona da bakıyoruz. Servis kaydında markayı yazmanız yeterli.</span></span>
        ${icon('chev-r', 'ico markabant__ok')}
      </a>
  </div>
</section>`;

/** Kompakt marka satırı (hizmet ve ilçe sayfaları): her çip marka servis sayfasına gider */
export const brandLogoRow = () => html`${brandLogoWall()}
<p class="logorow__note">Listede olmayan markalar dahil tüm marka kombilere hizmet veriyoruz. <a class="link-strong" href="/markalar/">Tüm markalar${icon('chev-r', 'ico ico--sm')}</a></p>`;

/** Rehber sayfaları için marka kartı: marka servis sayfasına bağlanır */
export const brandSideCard = (slug, { eager = true } = {}) => {
  const b = BRANDS.find((x) => x.slug === slug);
  if (!b) return '';
  return html`<div class="brandhero brandhero--sm">
    <span class="brandhero__logo">${brandLogo(b, { eager })}</span>
    <a class="btn btn--ember btn--wrap" href="${brandPath(b.slug)}"><span>${brandNameHtml(b)} kombi bakım ve tamiri</span>${icon('chev-r', 'ico ico--sm')}</a>
    <small class="brandhero__note">Bakım, arıza tespiti ve onarım. Bağımsız teknik servis.</small>
  </div>`;
};

export const allBrandsNote = () => html`<p class="logowall__all">${icon('check', 'ico ico--sm')}<span><strong>Listede olmayan markalar dahil tüm marka kombilere</strong> bakım ve onarım hizmeti veriyoruz. Servis kaydında “Diğer” seçeneğini işaretleyip marka ve modelinizi yazmanız yeterli.</span></p>`;

export function brandHubPage() {
  const crumbs = [HOME, HUB];
  const body = html`${pageHero({
    crumbs,
    h1: 'Hizmet verdiğimiz kombi markaları',
    lead: 'Ankara’da Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko başta olmak üzere tüm marka kombilere bakım, arıza tespiti ve onarım hizmeti veriyoruz. Markanıza dokunun, modellerini görün. Modelinizi seçtiğinizde servis kaydı marka ve modeliyle hazır açılır.',
    ctas: ctaTrio({ loc: 'markalar-hero' }),
  })}
${independentBox()}
${section({
  title: 'Markanızı seçin',
  headId: 'markalar',
  body: html`${brandLogoWall()}${allBrandsNote()}`,
})}
${hataKoduBolumu()}
${finalCta({ title: 'Kombinizin markası listede yok mu?' })}`;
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
    crumbs,
    h1: `${b.name} kombi bakım ve tamiri`,
    lead: `Ankara’da ${b.name} kombilerin bakımı, arıza tespiti, anakart tamiri, revizyonu ve petek temizliği için profesyonel teknik servis. Telefon, WhatsApp veya online servis kaydıyla ulaşın.`,
    ctas: ctaTrio({ loc: 'marka-hero', waMsg, formHref }),
    media: html`<div class="brandhero">
      <span class="brandhero__logo">${brandLogo(b, { eager: true })}</span>
      <ul class="brandhero__facts">
        ${n ? html`<li>${icon('check', 'ico ico--sm')}<span><a href="#modeller"><strong>${n}</strong> ${esc(b.name)} modeli</a>: modelinizi seçin, servis kaydı açın</span></li>` : ''}
        <li>${icon('check', 'ico ico--sm')}<span>6 ana hizmet: bakım, tamir, revizyon, anakart, petek, arıza tespiti</span></li>
        <li>${icon('check', 'ico ico--sm')}<span>Ankara genelinde 9 ilçede servis</span></li>
      </ul>
      <small class="brandhero__note">Bağımsız teknik servis</small>
    </div>`,
  })}
${independentBox()}
${n ? section({
  id: 'modeller',
  title: `${b.name} kombi modelleri`,
  intro: `Geçmişten bugüne ${b.name} kombi modelleri. Modelinize dokunun; servis kaydı marka ve modeliyle hazır açılır.`,
  body: html`${modelListesiHtml(b)}<p><a class="link-strong" href="${MODELLER_YOLU}#${b.slug}">Tüm markaların kombi modelleri${icon('chev-r', 'ico ico--sm')}</a></p>`,
}) : ''}
${hataKoduBolumu({ marka: b.slug })}
<div class="wrap content-grid">
  <article class="prose">
    <h2>${esc(b.name)} kombiler hakkında</h2>
    ${guide?.about ? html`<p>${guide.about}</p>` : ''}
    <h2>${esc(b.name)} kombiler için verdiğimiz hizmetler</h2>
    <ul class="service-rows service-rows--compact">${services.map(
      (s) => html`<li><a class="service-row" href="/hizmetler/${s.slug}/"><span class="service-row__icon">${icon(s.icon)}</span><span><strong>${/^Petek/.test(s.name) ? esc(s.name[0] + s.name.slice(1).toLocaleLowerCase('tr')) : html`${esc(b.name)} ${s.name.toLocaleLowerCase('tr')}`}</strong></span>${icon('chev-r', 'ico')}</a></li>`
    )}</ul>
    <h2>Kombiniz arıza verirse ne yapmalısınız?</h2>
    <ul class="checklist">
      <li>Kombi çalışmıyorken ve içindeki su soğukken basınç göstergesi 1,5 bar civarında olmalıdır.</li>
      <li>Ekranda bir uyarı ya da kod görürseniz kombiye kendiniz müdahale etmeyin. Servis kaydı açın; ekibimiz gelsin, kombinize baksın.</li>
      <li>Gaz kokusu alırsanız kombiyi çalıştırmayın, gaz vanasını kapatın ve 187 Doğal Gaz Acil’i arayın.</li>
    </ul>
    ${guide ? html`<p><a class="link-strong" href="${KB_ROOT}kombi-markalari/${b.slug}/">${esc(b.name)} marka rehberi${icon('chev-r', 'ico ico--sm')}</a></p>` : ''}
    <h2 id="sss">${esc(b.name)} kombi servisi hakkında sorular</h2>
    ${faqList(faq, { idPrefix: 'm' })}
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'marka-yan' })}</div>
</div>
${section({
  cls: 'section--alt',
  title: `${b.name} kombiler için servis verdiğimiz ilçeler`,
  headId: 'ilceler',
  body: chipLinks(districts.map((d) => ({ href: `/bolgeler/${d.path}/`, text: `${d.name}`, icon: 'pin' }))),
})}
${section({
  title: 'Diğer kombi markaları',
  headId: 'diger-markalar',
  body: html`${brandLogoWall({ exclude: b.slug })}${allBrandsNote()}`,
})}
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

/** Ana sayfa “Rakamlarla” bandı: yalnızca sitenin ölçülebilir kapsamı (derlemede veriden hesaplanır; işletme performansı iddiası yok) */
export const factsBand = () => {
  const modelToplam = BRANDS.reduce((n, b) => n + modelSayisi(b.slug), 0);
  const mahalle = districts.reduce((n, d) => n + mahalleSayisi(d.slug), 0);
  const items = [
    [BRANDS.length, 'Hizmet verilen kombi markası', '/markalar/', 'Listede olmayan markalar dahil'],
    [modelToplam, 'Kombi modeli', MODELLER_YOLU, 'Modelinizi seçin, servis kaydı açın'],
    [kb.all.length, 'Teknik rehber', KB_ROOT, 'Kombi Teknik Bilgi Merkezi'],
    [mahalle, 'Mahallede servis', '/bolgeler/', `${districts.length} ilçe, Keçiören merkezli`],
  ];
  return html`<section class="facts" aria-labelledby="rakamlar-baslik">
  <div class="wrap">
    <h2 id="rakamlar-baslik" class="facts__title">Rakamlarla Kombi 7/24 Ankara</h2>
    <ul class="facts__list" data-facts>${items.map(([n, label, href, note]) => html`<li><a class="facts__item" href="${href}">
      <span class="facts__num" data-count="${n}">${n}</span>
      <span class="facts__label">${label}</span>
      <span class="facts__note">${note}</span>
    </a></li>`)}</ul>
  </div>
</section>`;
};

/**
 * “Kombiniz hata kodu mu veriyor?” bölümü (işletme sahibinin isteği): kodun anlamı yazılmaz; müşteri ekrandaki
 * kodu servis kaydına yazar, ekip gelip yerinde bakar. Form ?kod= ve ?marka= ile servis kaydını ön doldurur.
 */
export const hataKoduBolumu = ({ marka } = {}) => {
  const b = marka && BRANDS.find((x) => x.slug === marka);
  return html`<section class="section kodcta" id="hata-kodu" aria-labelledby="hata-kodu-baslik">
  <div class="wrap kodcta__inner${b ? '' : ' kodcta__inner--foto'}">
    <div class="kodcta__head">
      <h2 id="hata-kodu-baslik">${b ? html`${esc(b.name)} kombiniz hata kodu mu veriyor?` : 'Kombiniz hata kodu mu veriyor?'}</h2>
      <p>Ekranda gördüğünüz kodu servis kaydına yazın, kaydınızı oluşturun. Ekibimiz gelsin, kombinize yerinde baksın. Kodun anlamını araştırmanıza gerek yok; arızayı cihazı görerek tespit ederiz.</p>
    </div>
    <form class="kodcta__form" action="/servis-kaydi/#servis-formu" method="get" data-track="hata_kodu_servis" data-loc="${b ? 'marka' : 'genel'}">
      <label class="kodcta__field"><span>Ekrandaki kod</span>
        <input name="kod" type="text" maxlength="12" autocomplete="off" placeholder="Ekranda ne yazıyor?" enterkeyhint="go"></label>
      ${b
        ? html`<input type="hidden" name="marka" value="${esc(b.name)}">`
        : html`<label class="kodcta__field"><span>Kombinizin markası</span>
        <select name="marka"><option value="">Seçiniz</option>${BRANDS.map((x) => html`<option>${esc(x.name)}</option>`)}<option>Diğer</option></select></label>`}
      <button class="btn btn--ember btn--lg kodcta__btn" type="submit">Servis kaydı aç${icon('chev-r', 'ico ico--sm')}</button>
    </form>
    <ol class="kodcta__steps">
      <li>${icon('check', 'ico ico--sm')}<span><strong>Kodu yazın</strong> Ekranda göründüğü gibi.</span></li>
      <li>${icon('check', 'ico ico--sm')}<span><strong>Servis kaydını oluşturun</strong> Marka, model ve adresinizle.</span></li>
      <li>${icon('check', 'ico ico--sm')}<span><strong>Ekibimiz gelsin, baksın</strong> Arızayı yerinde tespit eder, ücreti işe başlamadan söyler.</span></li>
    </ol>
    ${b ? '' : html`<figure class="kodcta__foto">${img('ai-kombi-ariza-tespiti', 'Kombinin ekranını ve bağlantılarını ölçüm cihazıyla kontrol eden teknisyen', { sizes: '(min-width: 1000px) 900px, 92vw', cls: 'kodcta__img' })}<figcaption><span class="kodcta__foto-not">Temsilî görsel</span><strong>Kodun anlamını değil, kombinizi biz inceleriz.</strong> Ekrandaki kod yalnızca hazırlıklı gelmemize yardımcı olur.</figcaption></figure>`}
  </div>
</section>`;
};
