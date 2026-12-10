// Kombi modelleri: /kombiler/ — markaların geçmişten bugüne model adları.
// Model başına ayrı sayfa, fotoğraf, teknik bilgi veya modele özel hata kodu yazılmaz.
// Her model servis kaydı formuna marka ve model önceden doldurulmuş olarak yönlendirir.
// Hata kodları marka başına tek, genel tabloda verilir (/kombi-hata-kodlari/<marka>/).
import { MODELLER_YOLU, markaModelListesi } from '../../content/modeller.mjs';
import { brandBySlug as kodMarka } from '../../content/hata-kodlari.mjs';
import { CODES_ROOT, codePath } from '../../content/bilgi-merkezi.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page } from './layout.mjs';
import { finalCta } from './components.mjs';
import { pageHero, HOME } from './pages.mjs';
import { independentBox, brandLogo, brandNameHtml } from './markalar.mjs';

const HUB = { name: 'Kombi Modelleri', path: MODELLER_YOLU };

/** Modelin servis kaydı bağlantısı: marka ve model formda hazır gelir */
export const modelServisHref = (markaAdi, modelAdi) =>
  `/servis-kaydi/?marka=${encodeURIComponent(markaAdi)}&model=${encodeURIComponent(modelAdi)}#servis-formu`;

/** Marka sayfalarında ve /kombiler/ sayfasında kullanılan model listesi.
 * Yalnızca model adı yazılır (güç seçeneği yok). Her model servis kaydını marka ve modeliyle hazır açar. */
export const modelListesiHtml = (b) => {
  const liste = markaModelListesi(b.slug);
  if (!liste.length) return '';
  return html`<div class="serilist">
  <ul class="serigrid">${liste.map((m) => html`<li data-model="${esc((b.name + ' ' + m.ad).toLocaleLowerCase('tr'))}"><a class="seri" href="${modelServisHref(b.name, m.ad)}" data-track="form_cta_click" data-loc="model-listesi">
    <strong class="seri__ad">${esc(m.ad)}</strong>
    <span class="seri__git">${icon('form', 'ico ico--sm')}Servis kaydı aç</span>
  </a></li>`)}</ul>
  <div class="serilist__alt"><p>Modelinizi listede bulamadınız mı? Kombinin etiketindeki model adını servis kaydına yazmanız yeterli.</p><a class="btn btn--ember btn--wrap" href="/servis-kaydi/?marka=${encodeURIComponent(b.name)}#servis-formu" data-track="form_cta_click" data-loc="model-listesi-alt">${icon('form', 'ico ico--sm')}<span>${esc(b.name)} için servis kaydı aç</span></a></div>
</div>`;
};

export function modelHubPage() {
  const path = MODELLER_YOLU;
  const crumbs = [HOME, HUB];
  const waMsg = 'Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. Kombim için teknik servis desteği almak istiyorum.';
  const toplam = BRANDS.reduce((n, b) => n + markaModelListesi(b.slug).length, 0);
  const body = html`${pageHero({
    crumbs,
    h1: 'Kombi modelleri',
    lead: `${BRANDS.length} markanın geçmişten bugüne ${toplam} kombi modeli. Modelinize dokunun; servis kaydı marka ve modeliyle hazır açılır. Listede olmayan modelleri servis kaydında yazabilirsiniz.`,
    extra: html`<form class="search" role="search" data-model-ara><label class="sr-only" for="model-ara">Model ara</label><input id="model-ara" type="search" placeholder="Model adı yazın (örn. vintomiX, Duotec)" autocomplete="off"></form>`,
  })}
${independentBox()}
<div class="wrap section">
  <nav class="modelnav" aria-label="Markalar">${BRANDS.map((b) => html`<a href="#${b.slug}">${brandNameHtml(b)}</a>`)}</nav>
  ${BRANDS.map((b) => {
    if (!markaModelListesi(b.slug).length) return '';
    const kod = kodMarka[b.slug];
    return html`<section class="modelgrup" id="${b.slug}" aria-labelledby="mg-${b.slug}">
      <h2 id="mg-${b.slug}"><span class="modelgrup__logo">${brandLogo(b)}</span>${brandNameHtml(b)} kombi modelleri</h2>
      ${modelListesiHtml(b)}
      <p class="modelgrup__alt"><a class="link-strong" href="${brandPath(b.slug)}">${esc(b.name)} kombi servisi${icon('chev-r', 'ico ico--sm')}</a>${kod?.verified ? html`<a class="link-strong" href="${CODES_ROOT}${b.slug}/">${esc(b.name)} hata kodları${icon('chev-r', 'ico ico--sm')}</a>` : ''}</p>
    </section>`;
  })}
  <p class="muted" data-model-bos hidden>Aradığınız model listede yok. Listede olmayan modellere de hizmet veriyoruz; modeli servis kaydında yazmanız yeterli.</p>
</div>
${finalCta({ waMsg, formHref: '/servis-kaydi/', title: 'Modeliniz listede yok mu?', text: 'Listede olmayan marka ve modellere de hizmet veriyoruz. Modeli ve varsa ekrandaki kodu iletin.' })}`;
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

// ---------------------------------------------------------------- Hata kodu bulucu (marka → kod)
// Kodun markadaki genel anlamını gösterir; veri /servis-modelleri.json (site.js ilk kullanımda yükler).
// JavaScript yoksa bölüm gizli kalır; markaya göre kod tabloları sayfada zaten listelidir.
export function kodBulucu({ baslik = 'Ekrandaki kodun anlamını bulun' } = {}) {
  const markalar = BRANDS.filter((b) => kodMarka[b.slug]?.verified && kodMarka[b.slug].codes.length);
  return html`<section class="kodbul" aria-labelledby="kodbul-baslik" data-kodbul hidden>
  <div class="wrap">
    <div class="kodbul__kutu">
      <div class="kodbul__giris">
        <h2 id="kodbul-baslik">${esc(baslik)}</h2>
        <p>Markayı seçin, ekrandaki kodu yazın. Kodun o markadaki genel anlamını gösteririz; kesin neden cihaz yerinde incelenerek belirlenir.</p>
      </div>
      <form class="kodbul__form" data-kodbul-form>
        <label class="kodbul__alan"><span>1. Marka</span><select name="marka"><option value="">Marka seçin</option>${markalar.map((b) => html`<option value="${esc(b.name)}">${esc(b.name)}</option>`)}</select></label>
        <label class="kodbul__alan"><span>2. Ekrandaki kod</span><input name="kod" list="kodbul-kodlar" maxlength="12" autocomplete="off" placeholder="Örn. F.28" disabled><datalist id="kodbul-kodlar"></datalist></label>
      </form>
      <div class="kodbul__sonuc" data-kodbul-sonuc aria-live="polite" hidden></div>
    </div>
  </div>
</section>`;
}

/** /servis-modelleri.json: marka adı → { modeller, kodlar: [[kod, genel anlam, sayfa]], yol } */
export function servisModelVerisi() {
  const SM = {};
  for (const b of BRANDS) {
    const k = kodMarka[b.slug];
    SM[b.name] = {
      modeller: markaModelListesi(b.slug).map((m) => m.ad),
      kodlar: k?.verified ? k.codes.map((c) => [c.code, c.meaning, codePath(b.slug, c.code, '')]) : [],
      yol: k?.verified ? `${CODES_ROOT}${b.slug}/` : '',
    };
  }
  return SM;
}
