// Kombi model kataloğu: /kombiler/ (tüm modeller) ve /kombiler/<marka>/<model>/ (model sayfası).
// Veri: content/modeller.mjs (katalog), content/model-ozellikleri.json (üretici teknik tabloları),
// content/kod-aileleri.mjs ve content/hata-kodlari.mjs (doğrulanmış hata kodları).
// Kural: bir model sayfasında yalnızca o modelin kendi kılavuzundaki kodlar gösterilir.
import { readFileSync } from 'node:fs';
import { modeller, modelYolu, MODELLER_YOLU, KAYNAK_TARIHI } from '../../content/modeller.mjs';
import { VG2_EK, VG3 } from '../../content/kod-aileleri.mjs';
import { brandBySlug as kodMarka } from '../../content/hata-kodlari.mjs';
import { articleByKey, CODES_ROOT, codePath, normCode } from '../../content/bilgi-merkezi.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, faqSchema } from './layout.mjs';
import { ctaTrio, section, faqList, finalCta, sideCard, chipLinks, img, callBtn, waBtn, formBtn } from './components.mjs';
import { pageHero, HOME } from './pages.mjs';
import { independentBox, brandLogo, brandNameHtml } from './markalar.mjs';
import { searchBox, flowArt, safetyNote } from './kb.mjs';
import { UCRET_YOLU } from './hesaplayici.mjs';

const OZ = JSON.parse(readFileSync(new URL('../../content/model-ozellikleri.json', import.meta.url), 'utf8'));
const HUB = { name: 'Kombi Modelleri', path: MODELLER_YOLU };
const markaOf = (slug) => BRANDS.find((b) => b.slug === slug);
const tarihTr = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const NOT = {
  b: 'Kombi soğukken basınç göstergesine bakın; 1 barın altındaysa kullanma kılavuzundaki doldurma musluğuyla 1–1,5 bar aralığına getirin ve bir kez reset deneyin.',
  g: 'Gaz vanasının açık olduğunu ve ocağın yandığını kontrol edin, ardından bir kez reset deneyin. Gaz kokusu varsa cihazı çalıştırmayın ve 187’yi arayın.',
  r: 'Bir kez reset deneyin. Kod tekrar ederse kombiyi zorlamayın, servis çağırın.',
  s: 'Teknik servis gerektirir; cihazın iç aksamına müdahale etmeyin.',
  e: 'Elektrik beslemesinde gerilim sorunu olabilir. Kod sürüyorsa cihazı açıp kurcalamayın, servis çağırın.',
};

/** Modele özel hata kodu adresi: /kombi-hata-kodlari/<marka>/<model>/<kod>/ */
export const modelKodYolu = (m, code) => `${CODES_ROOT}${m.marka}/${m.slug}/${normCode(code)}/`;
// Önizleme (claude.ai, en fazla 511 dosya): modele özel kod sayfaları yazılmaz; bağlantı model sayfasındaki satıra gider.
let ONIZLEME = false;
export const setModelOnizleme = (v) => (ONIZLEME = !!v);
const kodCapa = (code) => `kod-${code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

/** Modelin kod listesi: [{ code, meaning, causes, part, user, href? }] — yalnızca modelin kendi kaynağından. */
export function modelKodlari(m) {
  const k = m.kod;
  if (!k) return { kodlar: [], kaynaklar: [] };
  if (k.tur === 'vg2' || k.tur === 'vg3') {
    const va = new Map((kodMarka.vaillant?.codes || []).map((c) => [c.code, c]));
    const kodlar = k.liste.map((code) => {
      if (k.tur === 'vg2' && va.has(code)) {
        const c = va.get(code);
        return { code, meaning: c.meaning, causes: c.causes, part: c.part, user: c.user };
      }
      const e = (k.tur === 'vg2' ? VG2_EK : VG3)[code];
      if (!e) throw new Error(`Kod sözlükte yok: ${m.marka}/${m.slug} ${code}`);
      return { code, meaning: e[0], causes: e[1], part: e[2], user: NOT[e[3]] };
    }).map((c) => ({ ...c, href: ONIZLEME ? `${modelYolu(m)}#${kodCapa(c.code)}` : modelKodYolu(m, c.code), modelSayfasi: true }));
    return { kodlar, kaynaklar: [{ ad: k.kaynak.ad, url: k.kaynak.url }] };
  }
  // Mevcut doğrulanmış marka tablosu (content/hata-kodlari.mjs)
  const b = kodMarka[k.marka];
  if (!b?.verified) return { kodlar: [], kaynaklar: [] };
  const grup = k.grup ? b.groups.find((g) => g.title === k.grup) : null;
  let liste = grup ? grup.codes : b.codes || [];
  if (k.etiket) liste = liste.filter((c) => c.meaning.includes(k.etiket));
  const kodlar = liste.map((c) => ({
    code: c.code,
    meaning: k.etiket ? c.meaning.replace(k.etiket, '').trim() : c.meaning,
    causes: c.causes, part: c.part, user: c.user,
    href: codePath(b.slug, c.code, b.groups ? grup?.title : ''),
  }));
  const kaynaklar = b.sources
    .filter((s) => !k.grup || s.models.replace(/\s/g, '').includes(k.grup.split('/')[0].replace(/\s/g, '').slice(0, 6)) || b.sources.length === 1)
    .map((s) => ({ ad: s.title, url: s.url }));
  return { kodlar, kaynaklar: kaynaklar.length ? kaynaklar : b.sources.map((s) => ({ ad: s.title, url: s.url })) };
}

export const modelOzellik = (m) => OZ.modeller[`${m.marka}/${m.slug}`] || null;
/** Sayfa dizine açık mı: doğrulanmış kod tablosu ya da üretici teknik tablosu olmalı */
export const modelIndeksli = (m) => modelKodlari(m).kodlar.length > 0 || !!modelOzellik(m);
export const tamAd = (m) => `${markaOf(m.marka).name} ${m.ad}`;

/** Teknik tablodan kısa özet satırları (etiket eşleşmesiyle) */
function ozetSatirlari(oz) {
  if (!oz) return [];
  const bul = (re) => oz.satirlar.find((r) => r.length > 2 && re.test(r[0]));
  const out = [];
  const add = (lab, r, son = '') => { if (r) { const v = [...new Set(r.slice(2).filter(Boolean))]; out.push([lab, v.join(' / ') + (r[1] && !/[a-z%]/i.test(v[0].slice(-2)) ? ' ' + r[1] : '') + son]); } };
  add('Mevsimsel ısıtma verimliliği', bul(/^(Isıtma mevsimsel verimliliği(?! sınıfı)|Mevsimsel ısıtma verimliliği \(|ErP Mevsimsel alan ısıtma enerji|Enerji Verimliliği - Isıtma|Mevsimsel mahal ısıtma)/));
  add('Genleşme tankı', bul(/genleşme tankı (hacmi|kapasitesi)/i));
  add('Boyutlar', bul(/boyut|Yükseklik \/ Genişlik|Genişlik\/Yükseklik/i));
  add('Ağırlık', bul(/^(net )?ağırlık/i));
  return out;
}

// Model fotoğrafları: content/model-fotolari.json (scripts/model-foto.py ile eşleştirilir). Yalnızca o modelin
// kendi fotoğrafı gösterilir; fotoğrafı olmayan modelde temsilî görsel "Model fotoğrafı bekleniyor" notuyla kalır.
let FOTO = {};
export const setModelFotolari = (f) => (FOTO = f || {});
export const modelFotolari = (m) => FOTO[`${m.marka}/${m.slug}`] || [];
export const FOTO_TUR = { on: 'Önden görünüm', panel: 'Kontrol paneli', etiket: 'Model etiketi', parca: 'Parça', ic: 'İç aksam', cihaz: 'Montajlı cihaz' };
const fotoAlt = (m, f) => `${tamAd(m)} kombi: ${FOTO_TUR[f.tur].toLocaleLowerCase('tr')}`;

const fotoKart = (m, { eager = false } = {}) => {
  const [ana] = modelFotolari(m);
  const opts = { loading: eager ? 'eager' : 'lazy', cls: 'modelfoto__img', sizes: '(min-width: 1000px) 420px, 92vw' };
  return ana
    ? html`<figure class="modelfoto">
  ${img(ana.ad, fotoAlt(m, ana), opts)}
  <figcaption><span class="modelfoto__ok">${icon('camera', 'ico ico--sm')}Gerçek fotoğraf</span> ${esc(tamAd(m))}, ${esc(FOTO_TUR[ana.tur].toLocaleLowerCase('tr'))}. ${esc(ana.kaynak)}.</figcaption>
</figure>`
    : html`<figure class="modelfoto">
  ${img('ai-kombi-tamiri', `${tamAd(m)} için temsilî kombi servisi görseli`, opts)}
  <figcaption><span class="modelfoto__bekle">${icon('info', 'ico ico--sm')}Model fotoğrafı bekleniyor</span> Temsilî görsel; ${esc(tamAd(m))} cihazının kendisi değildir.</figcaption>
</figure>`;
};

/** İkinci ve sonraki fotoğraflar için galeri (ilk fotoğraf üst bölümde gösterilir) */
const fotoGaleri = (m) => {
  const f = modelFotolari(m);
  return f.length > 1
    ? html`<h2 id="fotograflar">${esc(tamAd(m))} fotoğrafları</h2>
    <ul class="modelgaleri">${f.map((x) => html`<li><figure>${img(x.ad, fotoAlt(m, x), { sizes: '(min-width: 1000px) 260px, 46vw' })}<figcaption>${esc(FOTO_TUR[x.tur])}</figcaption></figure></li>`)}</ul>
    <p class="modelgaleri__not">Fotoğraflar ${esc(f[0].kaynak.toLocaleLowerCase('tr'))} olup yalnızca bu modele aittir.</p>`
    : '';
};

const durumMetni = (m) => (m.durum === 'eski' ? 'Üreticinin güncel ürün listesinde yer almıyor' : m.durum === 'belirsiz' ? 'Üretim durumu doğrulanıyor' : 'Üreticinin güncel ürün listesinde');

export function modelPage(m) {
  const b = markaOf(m.marka);
  const path = modelYolu(m);
  const ad = tamAd(m);
  const { kodlar, kaynaklar } = modelKodlari(m);
  const oz = modelOzellik(m);
  const indeks = kodlar.length > 0 || !!oz;
  const kardes = modeller.filter((x) => x.marka === m.marka && x.slug !== m.slug);
  const crumbs = [HOME, HUB, { name: b.name, path: brandPath(b.slug) }, { name: m.ad, path }];
  const waMsg = `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${ad} kombim için teknik servis desteği almak istiyorum.`;
  const formHref = `/servis-kaydi/?marka=${encodeURIComponent(b.name)}&model=${encodeURIComponent(m.ad)}`;
  const ucretHref = `${UCRET_YOLU}?hizmet=servis&marka=${b.slug}&model=${encodeURIComponent(m.ad)}`;
  const ozet = ozetSatirlari(oz);
  const ornek = kodlar.find((c) => /F\.0?28$|^E0?1$|^F0?1$|^A01$/.test(c.code)) || kodlar[0];
  const basincKod = kodlar.find((c) => /basın|su az|su yok/i.test(c.meaning));
  const faq = [
    ...(ornek ? [{ q: `${ad} ${ornek.code} kodu ne anlama gelir?`, a: `${ornek.code}, ${ad} kılavuzunda “${ornek.meaning}” olarak tanımlanır. Olası nedenler: ${ornek.causes}. ${ornek.user}` }] : []),
    ...(basincKod ? [{ q: `${ad} su basıncıyla ilgili hangi kodu verir?`, a: `Bu modelde ${basincKod.code} kodu “${basincKod.meaning}” durumunu gösterir. ${NOT.b}` }] : []),
    ...(m.varyantlar.length ? [{ q: `${ad} hangi kapasitelerde üretilir?`, a: `Üreticinin yayımladığı bilgilere göre ${ad} ${m.varyantlar.join(', ')} sürümleriyle sunulur. Cihazınızın tam modeli kombinin üzerindeki bilgi etiketinde yazar.` }] : []),
    { q: `${ad} kombim garantideyse ne yapmalıyım?`, a: 'Garanti süresi devam eden cihazlarda işlemleri üreticinin yetkili servisine yaptırmanızı öneririz; garanti şartlarınızı kontrol edin. Garantisi bitmiş cihazlarda bakım, arıza tespiti ve onarım için bize ulaşabilirsiniz.' },
    { q: `${ad} servis ücreti ne kadar?`, a: 'Ücret yapılacak işleme, parça ihtiyacına ve adresinizin merkeze uzaklığına göre değişir. Fiyat teklifi formundan hazır bir WhatsApp mesajıyla teklif isteyebilirsiniz; kesin ücret kombi görüldükten ve arıza tespiti yapıldıktan sonra, işlemden önce bildirilir.' },
  ];

  const kodTablo = kodlar.length ? html`<h2 id="hata-kodlari">${esc(ad)} hata kodları (${kodlar.length})</h2>
    <p>Aşağıdaki kodlar <strong>yalnızca ${esc(ad)}</strong> için üreticinin kılavuzundan derlenmiştir. Aynı markanın başka modellerinde aynı kod farklı anlama gelebilir.</p>
    ${searchBox({ id: 'kod-filtre', scope: 'tablo', placeholder: `${m.ad} kodunu yazın (örn. ${kodlar[0].code})` })}
    <div class="codes-wrap"><table class="codes" data-codes><thead><tr><th scope="col">Kod</th><th scope="col">Anlamı</th><th scope="col">Olası nedenler</th><th scope="col">Ne yapabilirsiniz?</th><th scope="col">İlgili parça</th></tr></thead><tbody>${kodlar.map((c) => {
      const part = articleByKey[`kombi-parcalari/${c.part}`];
      const kodHtml = c.href ? html`<a class="code-pill code-pill--link" href="${c.href}">${esc(c.code)}</a>` : html`<span class="code-pill">${esc(c.code)}</span>`;
      return html`<tr id="${kodCapa(c.code)}"><th scope="row" data-label="Kod">${kodHtml}</th><td data-label="Anlamı">${esc(c.meaning)}</td><td data-label="Olası nedenler">${esc(c.causes)}</td><td data-label="Ne yapabilirsiniz?">${esc(c.user)}</td><td data-label="İlgili parça">${part ? html`<a href="${part.path}">${esc(part.shortTitle)}</a>` : '—'}</td></tr>`;
    })}</tbody></table></div>
    <p class="muted" data-codes-empty hidden>Aradığınız kod bu modelin tablosunda yok. Kodun yazılışını ve cihazınızın modelini kontrol edin.</p>
    <aside class="note note--kaynak"><p class="note__title">Kaynak</p><ul class="dotlist">${kaynaklar.map((s) => html`<li><a href="${s.url}" rel="noopener nofollow" target="_blank">${esc(s.ad)}</a></li>`)}</ul><p>Açıklamalar kaynaktaki tanımların sadeleştirilmiş Türkçe ifadesidir. Kılavuzda “bazı kodlar ilgili üründe görünmeyebilir” uyarısı bulunabilir.</p></aside>`
    : html`<h2 id="hata-kodlari">${esc(ad)} hata kodları</h2>
    <div class="callout callout--bilgi"><p>Bu model için üreticinin yayımladığı bir hata kodu tablosuna henüz ulaşamadık. Yanlış bilgi vermemek için kod listesi yayımlamıyoruz.</p><p>Ekranınızdaki kodu WhatsApp’tan ya da servis kaydıyla iletin; cihazın kılavuzuna göre değerlendirelim.${kodMarka[m.marka]?.verified ? html` Markanın diğer modellerine ait tablolar için <a href="${CODES_ROOT}${m.marka}/">${esc(b.name)} hata kodları</a> sayfasına bakabilirsiniz; ancak kodun anlamı modele göre değişebilir.` : ''}</p></div>`;

  const body = html`${pageHero({
    crumbs,
    h1: `${brandNameHtml(b)} ${esc(m.ad)} kombi servisi${kodlar.length ? ' ve arıza kodları' : ''}`,
    lead: `Ankara’da ${esc(ad)} kombilerin bakımı, arıza tespiti, onarımı ve revizyonu için profesyonel teknik servis. ${kodlar.length ? `Bu sayfada modelin kılavuzundaki ${kodlar.length} hata kodunu, ` : 'Bu sayfada '}${oz ? 'üreticinin teknik özellik tablosunu ' : ''}ve servis seçeneklerini bulabilirsiniz.`,
    ctas: html`${ctaTrio({ loc: 'model-hero', waMsg, formHref })}<p class="hero__ucret"><a class="link-strong" href="${ucretHref}">${icon('tag', 'ico ico--sm')}${esc(m.ad)} için fiyat teklifi alın${icon('chev-r', 'ico ico--sm')}</a></p>`,
    media: html`<div class="modelcard">
      ${fotoKart(m, { eager: true })}
      <ul class="modelcard__facts">
        <li><span>Marka</span><strong>${brandLogo(b)}</strong></li>
        ${m.varyantlar.length ? html`<li><span>Sürümler</span><strong>${esc(m.varyantlar.join(', '))}</strong></li>` : ''}
        <li><span>Durum</span><strong>${esc(durumMetni(m))}</strong></li>
        <li><span>Hata kodu</span><strong>${kodlar.length ? `${kodlar.length} doğrulanmış kod` : 'Kaynak bekleniyor'}</strong></li>
      </ul>
    </div>`,
  })}
${independentBox()}
<div class="wrap content-grid">
  <article class="prose">
    <h2>${esc(ad)} hakkında</h2>
    <p>${esc(ad)}, ${esc(b.name)} markasının ${m.durum === 'eski' ? 'önceki dönemde satılan' : m.durum === 'belirsiz' ? 'belgeleri üreticinin sitesinde yayımlanan' : 'güncel ürün listesinde yer alan'} ${m.varyantlar.length ? `ve ${esc(m.varyantlar.join(', '))} sürümleriyle sunulan ` : ''}duvar tipi bir kombidir.${m.not ? ' ' + esc(m.not) : ''} Bilgiler üreticinin Türkiye sitesinden ${tarihTr(KAYNAK_TARIHI)} tarihinde derlenmiştir.</p>
    ${ozet.length ? html`<ul class="modelozet">${ozet.map(([k, v]) => html`<li><span>${esc(k)}</span><strong>${esc(v)}</strong></li>`)}</ul>` : ''}
    ${oz ? html`<h2 id="teknik-ozellikler">${esc(ad)} teknik özellikleri</h2>
    <div class="table-scroll"><table class="spec"><caption>Üreticinin ürün sayfasındaki tablo (${tarihTr(KAYNAK_TARIHI)}). Değerler değiştirilmeden aktarılmıştır.</caption>
      <thead><tr><th scope="col">Özellik</th>${oz.kolonlar.map((k) => html`<th scope="col">${esc(k)}</th>`)}</tr></thead>
      <tbody>${oz.satirlar.map((r) => (r.length === 1 ? html`<tr class="spec__grup"><th colspan="${oz.kolonlar.length + 1}" scope="colgroup">${esc(r[0])}</th></tr>` : html`<tr><th scope="row">${esc(r[0])}${r[1] ? html` <small>(${esc(r[1])})</small>` : ''}</th>${r.slice(2).map((v) => html`<td>${esc(v)}</td>`)}</tr>`))}</tbody>
    </table></div>
    <p class="muted">Kaynak: ${oz.kaynaklar.map((u, i) => html`${i ? ', ' : ''}<a href="${u}" rel="noopener nofollow" target="_blank">üreticinin ürün sayfası</a>`)}</p>` : ''}
    ${fotoGaleri(m)}
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'model-yan' })}</div>
</div>
<section class="section section--alt modelkod" aria-labelledby="hata-kodlari"><div class="wrap">${kodTablo}</div></section>
<div class="wrap section">
  <div class="prose prose--wide">
    <h2>${esc(ad)} için verdiğimiz hizmetler</h2>
    <ul class="service-rows service-rows--compact">${[
      ['/hizmetler/kombi-bakimi/', 'wrench', `${m.ad} yıllık bakımı`],
      ['/hizmetler/kombi-ariza-tespiti/', 'search', `${m.ad} arıza tespiti`],
      ['/hizmetler/kombi-tamirati/', 'gear', `${m.ad} tamiri ve parça değişimi`],
      ['/hizmetler/kombi-anakart-tamiri/', 'code', `${m.ad} anakart tamiri`],
      ['/hizmetler/kombi-revizyonu/', 'cycle', `${m.ad} revizyonu`],
      ['/hizmetler/petek-temizligi/', 'radiator', 'Petek (kalorifer tesisatı) temizliği'],
    ].map(([h, i, t]) => html`<li><a class="service-row" href="${h}"><span class="service-row__icon">${icon(i)}</span><span><strong>${esc(t)}</strong></span>${icon('chev-r', 'ico')}</a></li>`)}</ul>
    <p><a class="btn btn--navy btn--wrap" href="${ucretHref}">${icon('tag', 'ico ico--sm')}<span>Fiyat teklifi al</span></a></p>
    ${m.kilavuzlar?.length ? html`<h2>Kılavuzlar ve üretici bağlantıları</h2>
    <ul class="dotlist">${m.kilavuzlar.map((k) => html`<li><a href="${k.url}" rel="noopener nofollow" target="_blank">${esc(ad)} — ${esc(k.ad)}</a> (PDF, üretici)</li>`)}<li><a href="${m.url}" rel="noopener nofollow" target="_blank">Üreticinin ${esc(m.ad)} sayfası</a></li></ul>` : html`<p><a href="${m.url}" rel="noopener nofollow" target="_blank">Üreticinin ${esc(m.ad)} sayfası</a></p>`}
    <h2>Servis öncesi yapabilecekleriniz</h2>
    <ul class="checklist">
      <li>Ekrandaki kodu ve kombinin bilgi etiketindeki tam model adını not edin.</li>
      <li>Kombi soğukken basınç göstergesinin 1–1,5 bar arasında olup olmadığına bakın.</li>
      <li>Gaz kokusu alırsanız kombiyi çalıştırmayın, gaz vanasını kapatın ve 187 Doğal Gaz Acil’i arayın.</li>
    </ul>
    <h2 id="sss">${esc(ad)} hakkında sorular</h2>
    ${faqList(faq, { idPrefix: 'ms' })}
  </div>
</div>
${kardes.length ? section({
  cls: 'section--alt',
  title: `Diğer ${b.name} modelleri`,
  headId: 'diger-modeller',
  body: chipLinks(kardes.map((x) => ({ href: modelYolu(x), text: x.ad, icon: 'gear' }))),
}) : ''}
${finalCta({ waMsg, formHref, title: `${ad} kombiniz için servis mi gerekiyor?`, text: 'Modeli ve varsa hata kodunu iletin; arızayı yerinde tespit edip işlemden önce bilgi verelim.' })}`;

  return page({
    path,
    title: kodlar.length ? `${ad} Arıza Kodları ve Servis | Kombi 7/24 Ankara` : `${ad} Kombi Servisi Ankara | Kombi 7/24 Ankara`,
    description: kodlar.length
      ? `${ad} kombinin ${kodlar.length} hata kodu (üretici kılavuzundan), ${oz ? 'teknik özellikleri, ' : ''}bakım, tamir ve revizyon hizmeti. Ankara’da profesyonel teknik servis.`
      : `${ad} kombi bakımı, arıza tespiti, tamiri ve revizyonu için Ankara’da profesyonel teknik servis.${oz ? ' Üreticinin teknik özellik tablosu.' : ''}`,
    body,
    crumbs,
    noindex: !indeks,
    waMsg,
    pageType: 'model',
    pageKey: `${m.marka}/${m.slug}`,
    schema: [
      faqSchema(faq),
      { '@type': 'Product', name: ad, brand: { '@type': 'Brand', name: b.name }, category: 'Kombi', url: m.url, ...(m.varyantlar.length ? { model: m.varyantlar.join(', ') } : {}) },
    ],
  });
}

export function modelHubPage() {
  const path = MODELLER_YOLU;
  const crumbs = [HOME, HUB];
  const waMsg = 'Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. Kombim için teknik servis desteği almak istiyorum.';
  const toplamKod = modeller.reduce((n, m) => n + modelKodlari(m).kodlar.length, 0);
  const body = html`${pageHero({
    crumbs,
    h1: 'Kombi modelleri: hata kodları ve teknik özellikler',
    lead: `Hizmet verdiğimiz ${BRANDS.length} markanın ${modeller.length} kombi modeli. Her modelin sayfasında yalnızca o modelin kılavuzundaki hata kodları (toplam ${toplamKod}) ve üreticinin teknik tablosu yer alır.`,
    extra: html`<form class="search" role="search" data-model-ara><label class="sr-only" for="model-ara">Model ara</label><input id="model-ara" type="search" placeholder="Model adı yazın (örn. vintomiX, Duotec)" autocomplete="off"></form>`,
  })}
${independentBox()}
<div class="wrap section">
  <nav class="modelnav" aria-label="Markalar">${BRANDS.map((b) => html`<a href="#${b.slug}">${brandNameHtml(b)}</a>`)}</nav>
  ${BRANDS.map((b) => {
    const list = modeller.filter((m) => m.marka === b.slug);
    if (!list.length) return '';
    return html`<section class="modelgrup" id="${b.slug}" aria-labelledby="mg-${b.slug}">
      <h2 id="mg-${b.slug}"><span class="modelgrup__logo">${brandLogo(b)}</span>${brandNameHtml(b)} kombi modelleri</h2>
      <ul class="modelgrid">${list.map((m) => {
        const n = modelKodlari(m).kodlar.length;
        const oz = !!modelOzellik(m);
        return html`<li data-model="${esc((b.name + ' ' + m.ad).toLocaleLowerCase('tr'))}"><a class="modeltile" href="${modelYolu(m)}">
          <strong>${esc(m.ad)}</strong>
          <span class="modeltile__alt">${m.varyantlar.length ? esc(m.varyantlar.join(' · ')) : esc(b.name)}</span>
          <span class="modeltile__rozetler">${n ? html`<span class="rozet rozet--kod">${n} kod</span>` : ''}${oz ? html`<span class="rozet">Teknik tablo</span>` : ''}${m.durum === 'eski' ? html`<span class="rozet rozet--soluk">Önceki model</span>` : ''}</span>
        </a></li>`;
      })}</ul>
      <p><a class="link-strong" href="${brandPath(b.slug)}">${esc(b.name)} kombi servisi${icon('chev-r', 'ico ico--sm')}</a></p>
    </section>`;
  })}
  <p class="muted" data-model-bos hidden>Aradığınız model listede yok. Listede olmayan modellere de hizmet veriyoruz; modeli servis kaydında belirtin.</p>
</div>
${finalCta({ waMsg, formHref: '/servis-kaydi/', title: 'Modeliniz listede yok mu?', text: 'Listede olmayan marka ve modellere de hizmet veriyoruz. Modeli ve varsa hata kodunu iletin.' })}`;
  return page({
    path,
    title: 'Kombi Modelleri: Hata Kodları ve Teknik Özellikler | Kombi 7/24 Ankara',
    description: `${modeller.length} kombi modelinin üretici kılavuzundan derlenmiş hata kodları ve teknik özellikleri. Ankara’da tüm modellere profesyonel teknik servis.`,
    body,
    crumbs,
    waMsg,
    pageType: 'model-hub',
  });
}

/** Marka sayfasında model listesi */
export const markaModelleri = (slug) => modeller.filter((m) => m.marka === slug);

// ---------------------------------------------------------------- Yönetim: görsel envanteri (noindex, site haritası dışı)
export const ENVANTER_YOLU = '/yonetim/gorsel-envanteri/';
let BEKLEYEN = [];
export const setBekleyenFotolar = (b) => (BEKLEYEN = b || []);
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
  const hazir = modeller.filter((m) => modelFotolari(m).length);
  const crumbs = [HOME, { name: 'Görsel envanteri', path: ENVANTER_YOLU }];
  const rozet = (k) => html`<span class="envrozet envrozet--${DURUM_ROZET[k][0]}">${DURUM_ROZET[k][1]}</span>`;
  const body = html`${pageHero({
    crumbs,
    h1: 'Görsel envanteri',
    lead: `Hangi model ve hizmet için gerçek fotoğraf olduğunu, hangisinin beklendiğini gösterir. ${modeller.length} modelin ${hazir.length} tanesinde model fotoğrafı var. Bu sayfa arama motorlarına kapalıdır.`,
  })}
<div class="wrap section">
  <div class="prose prose--wide">
    <h2 id="nasil">Fotoğraf nasıl eklenir?</h2>
    <ol>
      <li>Kombinin önden, kontrol paneli ve bilgi etiketi fotoğraflarını çekin. Yalnızca kendi çektiğiniz ya da kullanım izni olan fotoğrafları gönderin; üretici ve başka sitelerin görselleri kullanılmaz.</li>
      <li>Dosya adına marka ve modeli yazın: <code>demirdokum-nitromix-on.jpg</code>, <code>vaillant-ecotec-pure-panel.jpg</code>, <code>bosch-condens-2200i-w-etiket.jpg</code>. Tür sözcükleri: <code>on</code>, <code>panel</code>, <code>etiket</code>, <code>parca</code>, <code>ic</code>, <code>cihaz</code>.</li>
      <li>Fotoğrafları sohbette Claude’a gönderin ya da <code>gelen/model-fotolari/</code> klasörüne koyup <code>python3 scripts/model-foto.py</code> çalıştırın. Adı tek bir modelle tam eşleşen fotoğraf o modelin sayfasına yerleşir; emin olunamayanlar aşağıdaki “Onay bekleyenler” listesine düşer ve yayına girmez.</li>
    </ol>
    ${BEKLEYEN.length ? html`<h2 id="onay">Onay bekleyenler (${BEKLEYEN.length})</h2>
    <ul class="dotlist">${BEKLEYEN.map((b) => html`<li><code>${esc(b.dosya)}</code>${b.adaylar.length ? html` — olası modeller: ${esc(b.adaylar.join(', '))}` : ' — model anlaşılamadı'}</li>`)}</ul>` : ''}
    <h2 id="hizmet">Hizmet fotoğrafları</h2>
    <div class="table-scroll"><table class="envtablo"><thead><tr><th scope="col">Kategori</th><th scope="col">Durum</th><th scope="col">Açıklama</th></tr></thead>
      <tbody>${HIZMET_FOTO.map(([k, a, d]) => html`<tr><th scope="row">${esc(k)}</th><td>${rozet(d)}</td><td>${esc(a)}</td></tr>`)}</tbody></table></div>
    <h2 id="modeller">Model fotoğrafları</h2>
    ${BRANDS.filter((b) => modeller.some((m) => m.marka === b.slug)).map((b) => {
      const liste = modeller.filter((m) => m.marka === b.slug);
      return html`<h3>${esc(b.name)} <small>(${liste.filter((m) => modelFotolari(m).length).length}/${liste.length})</small></h3>
    <div class="table-scroll"><table class="envtablo"><thead><tr><th scope="col">Model</th><th scope="col">Durum</th><th scope="col">Önerilen dosya adı</th></tr></thead>
      <tbody>${liste.map((m) => {
        const f = modelFotolari(m);
        return html`<tr><th scope="row"><a href="${modelYolu(m)}">${esc(m.ad)}</a></th><td>${rozet(f.length ? 'tamam' : 'eksik')}${f.length ? html` <small>${esc(f.map((x) => FOTO_TUR[x.tur]).join(', '))}</small>` : ''}</td><td><code>${esc(`${m.marka}-${m.slug}-on.jpg`)}</code></td></tr>`;
      })}</tbody></table></div>`;
    })}
  </div>
</div>`;
  return page({ path: ENVANTER_YOLU, title: 'Görsel envanteri | Kombi 7/24 Ankara', description: 'Model ve hizmet fotoğraflarının durumu (yönetim sayfası).', body, crumbs, noindex: true, pageType: 'yonetim' });
}

// ---------------------------------------------------------------------------
// Modele özel hata kodu sayfaları: /kombi-hata-kodlari/<marka>/<model>/<kod>/
// Yalnızca kendi kılavuz tablosu olan (vg2/vg3) modellerde ayrı sayfa yazılır. Kod tablosu markanın mevcut
// doğrulanmış tablosundan gelen modellerde (tür: 'tablo') kodun sayfası zaten vardır; modele özel adres oraya
// 301 ile yönlenir (aynı içeriğin iki adreste yayımlanmaması için).

/** Ayrı sayfası yazılacak model kodları: [{ m, c, i, kodlar, path }] */
export const modelKodSayfalari = () => modeller.flatMap((m) => {
  const { kodlar, kaynaklar } = modelKodlari(m);
  return kodlar.filter((c) => c.modelSayfasi).map((c, i) => ({ m, c, i, kodlar, kaynaklar, path: modelKodYolu(m, c.code) }));
});

/** Netlify _redirects satırları: modele özel kod adresi → markanın kod sayfası; model kod dizini → model sayfası */
export const modelKodYonlendirmeleri = () => modeller.flatMap((m) => {
  const { kodlar } = modelKodlari(m);
  if (!kodlar.length) return [];
  const satir = [`${CODES_ROOT}${m.marka}/${m.slug}/ ${modelYolu(m)}  301`];
  for (const c of kodlar) if (!c.modelSayfasi && c.href) satir.push(`${modelKodYolu(m, c.code)} ${c.href}  301`);
  return satir;
});

const ilkHarfKucuk = (s) => s.charAt(0).toLocaleLowerCase('tr') + s.slice(1);
const hizmetGerekli = (c) => /servis gerektirir|servis çağırın/i.test(c.user);

export function modelKodSayfasi({ m, c, i, kodlar, kaynaklar, path }) {
  const b = markaOf(m.marka);
  const ad = tamAd(m);
  const etiket = `${ad} ${c.code}`;
  const crumbs = [HOME, { name: 'Hata kodları', path: CODES_ROOT }, { name: `${b.name} hata kodları`, path: `${CODES_ROOT}${b.slug}/` }, { name: m.ad, path: modelYolu(m) }, { name: c.code, path }];
  const part = articleByKey[`kombi-parcalari/${c.part}`];
  const faults = (part?.faults || []).map((f) => articleByKey[`kombi-arizalari/${f}`]).filter(Boolean).slice(0, 4);
  const prev = kodlar[i - 1];
  const next = kodlar[i + 1];
  const ayniParca = kodlar.filter((o) => o.part === c.part && o !== c).slice(0, 10);
  // Aynı kod markanın diğer modellerinde (anlamı farklı olabilir)
  const digerModeller = modeller.filter((x) => x.marka === m.marka && x !== m).flatMap((x) => {
    const o = modelKodlari(x).kodlar.find((k) => normCode(k.code) === normCode(c.code));
    return o ? [{ x, o }] : [];
  });
  const svc = hizmetGerekli(c);
  const waMsg = `Merhaba, Kombi 7/24 Ankara. ${ad} kombim ${c.code} hata kodu veriyor (${c.meaning}). Servis talebi oluşturmak istiyorum.`;
  const formHref = `/servis-kaydi/?hizmet=${encodeURIComponent('Kombi Arıza Tespiti')}&marka=${encodeURIComponent(b.name)}&model=${encodeURIComponent(m.ad)}&kod=${encodeURIComponent(c.code)}&konu=${encodeURIComponent(`${ad} ${c.code}: ${c.meaning}`.slice(0, 200))}#servis-formu`;
  const ucretHref = `${UCRET_YOLU}?hizmet=servis&marka=${b.slug}&model=${encodeURIComponent(m.ad)}&kod=${encodeURIComponent(c.code)}`;
  const kaynak = kaynaklar[0];

  const body = html`${pageHero({
    crumbs,
    h1: `${brandNameHtml(b)} ${esc(m.ad)} ${esc(c.code)} hata kodu`,
    lead: html`<strong>${esc(c.meaning)}.</strong> Bu açıklama yalnızca ${esc(ad)} için üreticinin kılavuzuna dayanır; aynı kod başka ${esc(b.name)} modellerinde farklı anlama gelebilir.`,
    extra: html`<div class="cta-row">${callBtn({ cls: 'btn btn--ember', label: 'HEMEN ARA', loc: 'modelkod-hero' })}${waBtn({ cls: 'btn btn--wa', label: 'WHATSAPP’TAN ULAŞ', msg: waMsg, loc: 'modelkod-hero' })}</div>`,
    media: html`<div class="modelcard">
      ${fotoKart(m, { eager: true })}
      <ul class="modelcard__facts">
        <li><span>Model</span><strong>${esc(ad)}</strong></li>
        <li><span>Kod</span><strong>${esc(c.code)}</strong></li>
        ${m.varyantlar.length ? html`<li><span>Sürümler</span><strong>${esc(m.varyantlar.join(', '))}</strong></li>` : ''}
        <li><span>Kaynak</span><strong>Üretici kılavuzu</strong></li>
      </ul>
    </div>`,
  })}
${independentBox()}
<div class="wrap section">
  <section class="kodsonuc" aria-labelledby="kodsonuc-baslik">
    <p class="kodsonuc__k">${icon('alert', 'ico ico--sm')}Arıza kodu sonucu</p>
    <h2 id="kodsonuc-baslik">${esc(ad)} kombinizde ${esc(c.code)} hata kodu görüntüleniyor</h2>
    <p>Kılavuza göre bu kod, cihazın <strong>${esc(ilkHarfKucuk(c.meaning))}</strong> durumunu algıladığını gösterir. Olası nedenler arasında ${esc(ilkHarfKucuk(c.causes))} sayılır. Kesin nedenin belirlenmesi için cihazın teknik olarak incelenmesi gerekir.</p>
    <p>KOMBİ 7/24 ANKARA teknik ekibinden arıza tespiti ve servis desteği isteyebilirsiniz. Ücret, kombi görüldükten ve arıza tespit edildikten sonra, işlemden önce bildirilir.</p>
    <div class="kodsonuc__btns">
      ${formBtn({ cls: 'btn btn--navy btn--block', label: 'SERVİS KAYDI OLUŞTUR', href: formHref, loc: 'modelkod-sonuc' })}
      ${waBtn({ cls: 'btn btn--wa btn--block', label: 'WHATSAPP’TAN BİLGİ AL', msg: waMsg, loc: 'modelkod-sonuc' })}
      ${callBtn({ cls: 'btn btn--ember btn--block', label: 'HEMEN ARA', loc: 'modelkod-sonuc' })}
      <a class="btn btn--ghost btn--block" href="${ucretHref}" data-track="ucret_click" data-loc="modelkod-sonuc">${icon('tag', 'ico ico--sm')}<span>Servis ücreti için teklif al</span></a>
    </div>
  </section>
  <ol class="codeflow" aria-label="${esc(etiket)} için adım adım yönlendirme">
    <li class="codeflow__step codeflow__step--ariza">${flowArt('kod-ariza')}<span class="codeflow__k">${icon('alert', 'ico ico--sm')}Arıza</span><h2>${esc(m.ad)} ${esc(c.code)} ne demek?</h2><p>${esc(c.meaning)}.</p></li>
    <li class="codeflow__step codeflow__step--sebep">${flowArt('kod-sebep')}<span class="codeflow__k">${icon('search', 'ico ico--sm')}Sebebi</span><h2>Olası nedenler</h2><p>${esc(c.causes)}.</p></li>
    <li class="codeflow__step codeflow__step--siz">${flowArt('kod-siz')}<span class="codeflow__k">${icon('check', 'ico ico--sm')}Siz ne yapabilirsiniz?</span><h2>${svc ? 'Müdahale etmeyin' : 'Güvenli kontroller'}</h2><p>${esc(c.user)}</p></li>
    <li class="codeflow__step codeflow__step--biz">${flowArt('kod-biz')}<span class="codeflow__k">${icon('wrench', 'ico ico--sm')}Çözüm</span><h2>Servis gerekir mi?</h2><p>${svc ? 'Evet. Bu kod cihazın iç aksamında ölçüm ve kontrol gerektirir.' : 'Güvenli kontrollerden sonra kod tekrar ediyorsa evet; sorun cihazın içindedir.'} Teknisyenimiz arızayı yerinde ölçümle tespit eder, yapılacak işlemi ve ücreti işlemden önce bildirir.</p></li>
  </ol>
  <aside class="note note--kaynak"><p class="note__title">Kaynak ve doğrulama</p><p>${kaynak ? html`<a href="${kaynak.url}" rel="noopener nofollow" target="_blank">${esc(kaynak.ad)}</a>. ` : ''}Son kontrol: ${tarihTr(KAYNAK_TARIHI)}. Açıklama kaynaktaki tanımın sadeleştirilmiş Türkçe ifadesidir; kılavuzda bazı kodların her sürümde görünmeyebileceği belirtilir.</p></aside>
</div>
${part ? section({ cls: 'section--alt', title: `İlgili parça: ${part.name}`, headId: 'ilgili-parca', body: html`<div class="codepart">
  <div class="prose"><p>${esc(part.task)}</p><p><a class="link-strong" href="${part.path}">${esc(part.title)}${icon('chev-r', 'ico ico--sm')}</a></p></div>
  ${part.symptoms?.length ? html`<aside class="codepart__aside"><p class="codepart__t">Bu parçada sorun olduğunda sık görülen belirtiler</p><ul class="dotlist">${part.symptoms.slice(0, 5).map((t) => html`<li>${esc(t.replace(/\*\*/g, ''))}</li>`)}</ul></aside>` : ''}
</div>` }) : ''}
${faults.length ? section({ title: 'Benzer belirtiler için rehberler', headId: 'belirtiler', body: chipLinks(faults.map((a) => ({ href: a.path, text: esc(a.shortTitle || a.title), icon: 'search' }))) }) : ''}
${digerModeller.length ? section({ cls: faults.length ? 'section--alt' : '', title: `${c.code} kodu diğer ${b.name} modellerinde`, headId: 'diger-modeller-kod', body: html`<p class="section__intro">Aynı kod aynı markanın başka modelinde farklı bir arızayı gösterebilir. Kombinizin bilgi etiketindeki modeli kontrol edin.</p><div class="table-wrap"><table class="codes-mini"><thead><tr><th scope="col">Model</th><th scope="col">Kılavuzdaki anlamı</th></tr></thead><tbody>${digerModeller.map(({ x, o }) => html`<tr><th scope="row"><a href="${o.href || modelYolu(x)}">${esc(b.name)} ${esc(x.ad)} ${esc(o.code)}</a></th><td>${esc(o.meaning)}</td></tr>`)}</tbody></table></div>` }) : ''}
<div class="wrap section codenav">
  ${ayniParca.length ? html`<h2 class="kb-cat__group">${esc(m.ad)} modelinde aynı parçayla ilgili diğer kodlar</h2><ul class="chips">${ayniParca.map((o) => html`<li><a class="chip" href="${o.href}"><strong>${esc(o.code)}</strong>&nbsp;${esc(o.meaning.length > 48 ? o.meaning.slice(0, 46) + '…' : o.meaning)}</a></li>`)}</ul>` : ''}
  <nav class="codenav__pn" aria-label="Önceki ve sonraki kod">
    ${prev ? html`<a class="codenav__a" href="${prev.href}" rel="prev"><small>Önceki kod</small><strong>${esc(prev.code)}</strong></a>` : '<span></span>'}
    <a class="codenav__a codenav__a--all" href="${modelYolu(m)}#hata-kodlari"><small>Tüm tablo</small><strong>${esc(ad)} hata kodları</strong></a>
    ${next ? html`<a class="codenav__a codenav__a--next" href="${next.href}" rel="next"><small>Sonraki kod</small><strong>${esc(next.code)}</strong></a>` : '<span></span>'}
  </nav>
  <div class="prose prose--wide">${safetyNote()}</div>
</div>
${finalCta({ waMsg, formHref, title: `${ad} kombiniz ${c.code} mı gösteriyor?`, text: 'Kodu ve modeli iletin; ekiplerimiz gelip baksın. Arızayı yerinde tespit eder, ücreti işlemden önce bildiririz.' })}`;
  const desc = `${etiket} hata kodu: ${c.meaning}. ${ad} kılavuzuna göre olası nedenler, güvenli kontroller ve Ankara’da servis desteği.`;
  return page({
    path,
    title: `${etiket} Hata Kodu ve Çözümü | Kombi 7/24`,
    description: desc.length > 170 ? desc.slice(0, 166).replace(/\s+\S*$/, '') + '…' : desc,
    body,
    crumbs,
    waMsg,
    pageType: 'model-code',
    pageKey: `${m.marka}/${m.slug}/${normCode(c.code)}`,
    schema: [{ '@type': 'TechArticle', headline: `${etiket} hata kodu`, about: { '@type': 'Product', name: ad, brand: { '@type': 'Brand', name: b.name } }, inLanguage: 'tr-TR', dateModified: KAYNAK_TARIHI, ...(kaynak ? { citation: kaynak.url } : {}) }],
  });
}
