// Kombi modelleri: /kombiler/ — markaların geçmişten bugüne model adları.
// Model başına ayrı sayfa, fotoğraf veya teknik bilgi yazılmaz.
// Her model servis kaydı formuna marka ve model önceden doldurulmuş olarak yönlendirir.
import { MODELLER_YOLU, markaModelListesi, markaSofbenleri } from '../../content/modeller.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page } from './layout.mjs';
import { HOME, finalCta, pageHero } from './ic.mjs';
import { independentBox, brandLogo, brandNameHtml } from './markalar.mjs';

const HUB = { name: 'Kombi Modelleri', path: MODELLER_YOLU };

/** Modelin servis kaydı bağlantısı: marka ve model formda hazır gelir */
export const modelServisHref = (markaAdi, modelAdi) =>
  `/servis-kaydi/?marka=${encodeURIComponent(markaAdi)}&model=${encodeURIComponent(modelAdi)}#servis-formu`;

/** Marka sayfalarında ve /kombiler/ sayfasında kullanılan model listesi.
 * Yalnızca model adı yazılır (güç seçeneği yok). Her model servis kaydını marka ve modeliyle hazır açar. */
export const modelListesiHtml = (b, { sofbensiz = false, altsiz = false } = {}) => {
  const liste = markaModelListesi(b.slug);
  if (!liste.length) return '';
  return html`<div class="serilist">
  <ul class="serigrid">${liste.map((m) => html`<li data-model="${esc((b.name + ' ' + m.ad).toLocaleLowerCase('tr'))}"><a class="seri" href="${modelServisHref(b.name, m.ad)}" data-track="form_cta_click" data-loc="model-listesi">
    <strong class="seri__ad">${esc(m.ad)}</strong>
    <span class="seri__git">${icon('form', 'ico ico--sm')}Servis kaydı aç</span>
  </a></li>`)}</ul>
  ${!sofbensiz && markaSofbenleri(b.slug).length ? html`<h3 class="serilist__baslik" id="${b.slug}-sofben">${esc(b.name)} şofben modelleri</h3>
  ${sofbenListesiHtml(b)}` : ''}
  ${altsiz ? '' : html`<div class="serilist__alt"><p>Modelinizi listede bulamadınız mı? Kombinin etiketindeki model adını servis kaydına yazmanız yeterli.</p><a class="btn btn--ember btn--wrap" href="/servis-kaydi/?marka=${encodeURIComponent(b.name)}#servis-formu" data-track="form_cta_click" data-loc="model-listesi-alt">${icon('form', 'ico ico--sm')}<span>Servis kaydı aç<span class="sr-only"> (${esc(b.name)})</span></span></a></div>`}
</div>`;
};

/** Şofben listesi: kombi listesinden ayrı; servis kaydını marka ve şofben modeliyle hazır açar */
export const sofbenListesiHtml = (b) => html`<ul class="serigrid serigrid--sofben">${markaSofbenleri(b.slug).map((ad) => html`<li data-model="${esc(ad.toLocaleLowerCase('tr'))}"><a class="seri" href="${modelServisHref(b.name, ad)}" data-track="form_cta_click" data-loc="sofben-listesi">
    <strong class="seri__ad">${esc(ad)}</strong>
    <span class="seri__git">${icon('form', 'ico ico--sm')}Servis kaydı aç</span>
  </a></li>`)}</ul>`;

export function modelHubPage() {
  const path = MODELLER_YOLU;
  const crumbs = [HOME, HUB];
  const waMsg = 'Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. Kombim için teknik servis desteği almak istiyorum.';
  const toplam = BRANDS.reduce((n, b) => n + markaModelListesi(b.slug).length, 0);
  const sofbenMarkalari = BRANDS.filter((b) => markaSofbenleri(b.slug).length);
  const sofbenSayi = sofbenMarkalari.reduce((n, b) => n + markaSofbenleri(b.slug).length, 0);
  const body = html`${pageHero({
    crumbs, tur: 'ara',
    h1: 'Kombi modelleri',
    lead: `${BRANDS.length} markanın geçmişten bugüne ${toplam} kombi modeli ve ${sofbenSayi} şofben modeli. Modelinize dokunun; servis kaydı marka ve modeliyle hazır açılır. Listede olmayan modelleri servis kaydında yazabilirsiniz.`,
    extra: html`<form class="search" role="search" data-model-ara><label class="sr-only" for="model-ara">Model ara</label><span class="search__ico">${icon('search')}</span><input id="model-ara" type="search" placeholder="Model adı yazın (örn. vintomiX, Duotec)" autocomplete="off"></form>`,
  })}
${independentBox()}
<div class="wrap section modeller">
  <nav class="modelnav" aria-label="Markalar">${BRANDS.map((b) => html`<a href="#${b.slug}">${brandNameHtml(b)}</a>`)}<a href="#sofbenler">Şofbenler</a></nav>
  ${BRANDS.map((b) => {
    if (!markaModelListesi(b.slug).length) return '';
    return html`<section class="modelgrup" id="${b.slug}" aria-labelledby="mg-${b.slug}">
      <h2 id="mg-${b.slug}"><span class="modelgrup__logo">${brandLogo(b)}</span><span>${brandNameHtml(b)} kombi modelleri</span></h2>
      ${modelListesiHtml(b, { sofbensiz: true, altsiz: true })}
      <p class="modelgrup__alt"><a class="link-strong" href="/servis-kaydi/?marka=${encodeURIComponent(b.name)}#servis-formu" data-track="form_cta_click" data-loc="model-listesi-alt">Modelim listede yok, servis kaydı aç${icon('chev-r', 'ico ico--sm')}</a><a class="link-strong" href="${brandPath(b.slug)}">${esc(b.name)} kombi servisi${icon('chev-r', 'ico ico--sm')}</a></p>
    </section>`;
  })}
  <section class="modelgrup" id="sofbenler" aria-labelledby="mg-sofben">
    <h2 id="mg-sofben">Şofben modelleri</h2>
    <p class="modelgrup__not">${sofbenMarkalari.length} markanın ${sofbenSayi} şofben modeli. Şofbeninize dokunun; servis kaydı marka ve modeliyle hazır açılsın.</p>
    ${sofbenMarkalari.map((b) => html`<div class="modelgrup__sofben" data-model-alt>
      <h3>${brandNameHtml(b)} şofben</h3>
      ${sofbenListesiHtml(b)}
    </div>`)}
  </section>
  <p class="muted" data-model-bos hidden>Aradığınız model listede yok. Listede olmayan modellere de hizmet veriyoruz; modeli servis kaydında yazmanız yeterli.</p>
</div>
${finalCta({ waMsg, formHref: '/servis-kaydi/', title: 'Modeliniz listede yok mu?', text: 'Listede olmayan marka ve modellere de hizmet veriyoruz. Servis kaydında marka ve modeli yazmanız yeterli.' })}`;
  return page({
    path,
    title: 'Kombi Modelleri: Markalara Göre Tüm Modeller | Kombi 7/24 Ankara',
    description: `${BRANDS.length} markanın ${toplam} kombi modeli. Modelinizi seçin, servis kaydı marka ve modeliyle hazır açılsın. Ankara’da tüm modellere profesyonel teknik servis.`,
    body,
    crumbs,
    waMsg,
    pageType: 'model-hub',
  });
}

// ---------------------------------------------------------------- Yönetim: görsel envanteri (noindex, site haritası dışı)
export const ENVANTER_YOLU = '/yonetim/gorsel-envanteri/';
// Hizmet fotoğrafı kategorileri ve bugünkü durumları. "gercek": işletmenin kendi saha fotoğrafları (scripts/images.py → OWN).
const HIZMET_FOTO = [
  ['Kombi marka görselleri', 'Markaların resmî logoları kullanılıyor (yalnızca cihaz markasını belirtmek için)', 'tamam'],
  ['Kombi bakımı', 'Gerçek saha fotoğrafı var (1); daha fazla fotoğraf faydalı olur', 'kismi'],
  ['Kombi tamiri ve arıza tespiti', 'Gerçek saha fotoğrafı var (1)', 'kismi'],
  ['Kombi revizyonu', 'Gerçek saha fotoğrafı var (1)', 'kismi'],
  ['Petek temizliği', 'Gerçek saha fotoğrafı var (1)', 'kismi'],
  ['Anakart tamiri', 'Yalnızca temsilî görsel; gerçek fotoğraf bekleniyor', 'eksik'],
  ['Yedek parçalar', 'Yalnızca temsilî görsel ve çizimler; gerçek parça fotoğrafı bekleniyor', 'eksik'],
  ['Teknik ekipman', 'Gerçek fotoğraf bekleniyor', 'eksik'],
  ['Teknisyen fotoğrafları', 'Yalnızca yapay zekâ ile üretilmiş temsilî görsel; gerçek ekip fotoğrafı bekleniyor', 'eksik'],
  ['Atölye ve işletme', 'Gerçek fotoğraf bekleniyor', 'eksik'],
  ['Öncesi ve sonrası', 'Gerçek fotoğraf bekleniyor (bakım, petek temizliği, revizyon)', 'eksik'],
];
const DURUM_ROZET = { tamam: ['ok', 'Hazır'], kismi: ['kismi', 'Kısmen'], eksik: ['bekle', 'Bekleniyor'] };

export function gorselEnvanteriPage() {
  const crumbs = [HOME, { name: 'Görsel envanteri', path: ENVANTER_YOLU }];
  const rozet = (k) => html`<span class="envrozet envrozet--${DURUM_ROZET[k][0]}">${DURUM_ROZET[k][1]}</span>`;
  const body = html`${pageHero({
    crumbs,
    h1: 'Görsel envanteri',
    lead: 'Hangi hizmet için gerçek fotoğraf olduğunu, hangisinin beklendiğini gösterir. Bu sayfa arama motorlarına kapalıdır.',
  })}
<div class="wrap section">
  <div class="prose prose--wide">
    <h2 id="hizmet">Hizmet fotoğrafları</h2>
    <div class="table-scroll"><table class="envtablo"><thead><tr><th scope="col">Kategori</th><th scope="col">Durum</th><th scope="col">Açıklama</th></tr></thead>
      <tbody>${HIZMET_FOTO.map(([k, a, d]) => html`<tr><th scope="row">${esc(k)}</th><td>${rozet(d)}</td><td>${esc(a)}</td></tr>`)}</tbody></table></div>
    <p>Yeni saha fotoğraflarını sohbette Claude’a gönderebilirsiniz. Yalnızca kendi çektiğiniz ya da kullanım izni olan fotoğraflar kullanılır.</p>
  </div>
</div>`;
  return page({ path: ENVANTER_YOLU, title: 'Görsel envanteri | Kombi 7/24 Ankara', description: 'Hizmet fotoğraflarının durumu (yönetim sayfası).', body, crumbs, noindex: true, pageType: 'yonetim' });
}

// ---------------------------------------------------------------- Servis kaydı formu: marka → modeller
/** /servis-modelleri.json: marka adı → { modeller } (servis kaydı formunda model önerileri) */
export function servisModelVerisi() {
  const SM = {};
  for (const b of BRANDS) {
    const kombi = markaModelListesi(b.slug).map((m) => m.ad), sofben = markaSofbenleri(b.slug);
    SM[b.name] = sofben.length ? { modeller: [...kombi, ...sofben], gruplar: [['Kombi', kombi], ['Şofben', sofben]] } : { modeller: kombi };
  }
  return SM;
}
