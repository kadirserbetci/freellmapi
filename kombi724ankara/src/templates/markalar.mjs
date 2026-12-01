// Marka sayfaları: /markalar/ (logo duvarı) ve /markalar/<marka>-kombi-servisi/.
// Logolar yalnızca cihazın markasını tanımlamak için kullanılır; her sayfada yetkili servis olmadığımız açıkça yazılır.
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { services } from '../content/services.mjs';
import { districts } from '../content/districts.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { ctaTrio, section, faqList, finalCta, sideCard, chipLinks } from './components.mjs';
import { pageHero, HOME } from './pages.mjs';
import { brands as codeBrands } from '../../content/hata-kodlari.mjs';
import { brandGuides } from '../../content/marka-rehberleri.mjs';
import { KB_ROOT, CODES_ROOT } from '../../content/bilgi-merkezi.mjs';

const HUB = { name: 'Kombi Markaları', path: '/markalar/' };
const codesOf = (slug) => codeBrands.find((b) => b.slug === slug);
const guideOf = (slug) => brandGuides.find((g) => g.slug === slug);
const countCodes = (b) => (!b ? 0 : b.groups ? b.groups.reduce((n, g) => n + g.codes.length, 0) : b.codes.length);
const allCodes = (b) => (!b ? [] : b.groups ? b.groups.flatMap((g) => g.codes) : b.codes);

export const DISCLAIMER = 'Marka adları ve logoları yalnızca cihazın markasını tanımlamak için kullanılır. Kombi 7/24 Ankara bu üreticilerin yetkili servisi değildir; garanti kapsamındaki işlemler için üreticinin yetkili servisine başvurun.';

export const brandLogo = (b, { eager = false } = {}) =>
  html`<img class="brandlogo" src="/images/markalar/${b.logo.file}" width="${b.logo.w}" height="${b.logo.h}" alt="${esc(b.name)} logosu" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;

/** Logo kartlarından oluşan marka duvarı (ana sayfa ve /markalar/) */
export const brandLogoWall = ({ exclude } = {}) => html`<ul class="logowall">${BRANDS.filter((b) => b.slug !== exclude).map((b) => {
  const n = countCodes(codesOf(b.slug));
  return html`<li><a class="logocard" href="${brandPath(b.slug)}">
    <span class="logocard__logo">${brandLogo(b)}</span>
    <span class="logocard__name">${esc(b.name)}</span>
    <span class="logocard__meta">${n ? `${n} hata kodu · servis` : 'Bakım ve onarım'}${icon('chev-r', 'ico ico--sm')}</span>
  </a></li>`;
})}</ul>`;

export const allBrandsNote = () => html`<p class="logowall__all">${icon('check', 'ico ico--sm')}<span><strong>Listede olmayan markalar dahil tüm marka kombilere</strong> bakım ve onarım hizmeti veriyoruz. Servis kaydında “Diğer” seçeneğini işaretleyip marka ve modelinizi yazmanız yeterli.</span></p>`;

export function brandHubPage() {
  const crumbs = [HOME, HUB];
  const body = html`${pageHero({
    crumbs,
    h1: 'Hizmet verdiğimiz kombi markaları',
    lead: 'Ankara’da Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko başta olmak üzere tüm marka kombilere bakım, arıza tespiti ve onarım hizmeti veriyoruz. Markanızı seçin; o markaya ait servis bilgilerini ve doğrulanmış hata kodlarını görün.',
    ctas: ctaTrio({ loc: 'markalar-hero' }),
  })}
${section({
  title: 'Markanızı seçin',
  headId: 'markalar',
  body: html`${brandLogoWall()}${allBrandsNote()}<p class="brandwall__note">${DISCLAIMER}</p>`,
})}
${finalCta({ title: 'Kombinizin markası listede yok mu?' })}`;
  return page({
    path: HUB.path,
    title: 'Kombi Markaları: Bakım ve Onarım Hizmeti | Kombi 7/24 Ankara',
    description: 'Ankara’da tüm marka kombilere bakım ve onarım: Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston ve diğerleri. Yetkili servis değildir.',
    body,
    crumbs,
    pageType: 'hub',
  });
}

export function brandPage(b) {
  const path = brandPath(b.slug);
  const crumbs = [HOME, HUB, { name: `${b.name} Kombi Servisi`, path }];
  const codes = codesOf(b.slug);
  const guide = guideOf(b.slug);
  const n = countCodes(codes);
  const sample = allCodes(codes).slice(0, 8);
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
        ${n ? html`<li>${icon('check', 'ico ico--sm')}<span><strong>${n}</strong> doğrulanmış hata kodu</span></li>` : ''}
        <li>${icon('check', 'ico ico--sm')}<span>6 ana hizmet: bakım, tamir, revizyon, anakart, petek, arıza tespiti</span></li>
        <li>${icon('check', 'ico ico--sm')}<span>Ankara genelinde 9 ilçede servis</span></li>
      </ul>
      <small class="brandhero__note">Yetkili servis değildir.</small>
    </div>`,
  })}
<div class="wrap content-grid">
  <article class="prose">
    <h2>${esc(b.name)} kombiler hakkında</h2>
    ${guide?.about ? html`<p>${guide.about}</p>` : ''}
    <h2>${esc(b.name)} kombiler için verdiğimiz hizmetler</h2>
    <ul class="service-rows service-rows--compact">${services.map(
      (s) => html`<li><a class="service-row" href="/hizmetler/${s.slug}/"><span class="service-row__icon">${icon(s.icon)}</span><span><strong>${esc(b.name)} ${s.name.replace(/^Kombi /, 'kombi ').replace(/^Petek/, 'petek')}</strong></span>${icon('chev-r', 'ico')}</a></li>`
    )}</ul>
    ${sample.length ? html`<h2>Sık görülen ${esc(b.name)} hata kodları</h2>
    <p>Aşağıdaki kodlar ${esc(codes.sources.map((s) => s.models).join(', '))} için üreticinin belgelerinden derlenmiştir. Aynı kod farklı modellerde farklı anlama gelebilir; tablonun tamamında model kapsamını görebilirsiniz.</p>
    <div class="table-scroll"><table class="codes-mini"><thead><tr><th>Kod</th><th>Anlamı</th></tr></thead><tbody>${sample.map((c) => html`<tr><td><strong>${esc(c.code)}</strong></td><td>${esc(c.meaning)}</td></tr>`)}</tbody></table></div>
    <p><a class="btn btn--navy btn--wrap" href="${CODES_ROOT}${b.slug}/">Tüm ${esc(b.name)} hata kodları (${n})${icon('chev-r', 'ico ico--sm')}</a></p>` : ''}
    <h2>Servis öncesi yapabilecekleriniz</h2>
    <ul class="checklist">
      <li>Ekranda bir hata kodu varsa kodu ve yanındaki işaretleri not edin.</li>
      <li>Kombi soğukken basınç göstergesinin 1–1,5 bar arasında olup olmadığına bakın.</li>
      <li>Gaz kokusu alırsanız kombiyi çalıştırmayın, gaz vanasını kapatın ve 187 Doğal Gaz Acil’i arayın.</li>
    </ul>
    <p>Kapağı açmak, parça sökmek veya gaz bağlantısına müdahale etmek uzmanlık gerektirir; bu işlemleri yalnızca yetkin bir teknisyen yapmalıdır.</p>
    ${guide ? html`<p><a class="link-strong" href="${KB_ROOT}kombi-markalari/${b.slug}/">${esc(b.name)} marka rehberi${icon('chev-r', 'ico ico--sm')}</a></p>` : ''}
    <aside class="notice"><p>${DISCLAIMER}</p></aside>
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
    description: `Ankara’da ${b.name} kombi bakımı, arıza tespiti, anakart tamiri ve petek temizliği.${n ? ` ${n} doğrulanmış ${b.name} hata kodu.` : ''} Yetkili servis değildir; profesyonel teknik servis.`,
    body,
    crumbs,
    waMsg,
    pageType: 'brand',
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
