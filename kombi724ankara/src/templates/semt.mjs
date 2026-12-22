// Semt sayfaları: /bolgeler/<ilçe>-kombi-servisi/<semt>/
// Üst görsel, ilçesi yükselen kabartma haritadır (harita.mjs). Prestij semtlerinde sayfaya geniş konut bölümü eklenir.
import { html, esc } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { HOME, finalCta, guvenSeridi, hizmetSatirlari, ikiBas, kapakEylem, pageHero, sayfaIci, sideCard, sssBolumu } from './ic.mjs';
import { haritaKaynak, kabartmaHarita } from './harita.mjs';
import { districtBySlug } from '../content/districts.mjs';
import { services } from '../content/services.mjs';
import { semtSayfalari, semtBySlug } from '../content/semt-sayfalari.mjs';

// Bulunma hâli (Türkçe ses uyumu ve kaynaştırma özel adlarda elle yazılır)
const DE = {
  cayyolu: 'Çayyolu’nda', umitkoy: 'Ümitköy’de', yasamkent: 'Yaşamkent’te', alacaatli: 'Alacaatlı’da', konutkent: 'Konutkent’te',
  bilkent: 'Bilkent’te', oran: 'Oran’da', gaziosmanpasa: 'Gaziosmanpaşa’da', kavaklidere: 'Kavaklıdere’de', cukurambar: 'Çukurambar’da',
  dikmen: 'Dikmen’de', ayranci: 'Ayrancı’da', bahcelievler: 'Bahçelievler’de', balgat: 'Balgat’ta', kizilay: 'Kızılay’da', incek: 'İncek’te',
  batikent: 'Batıkent’te', demetevler: 'Demetevler’de', etlik: 'Etlik’te', kalaba: 'Kalaba’da', baglum: 'Bağlum’da', eryaman: 'Eryaman’da',
  elvankent: 'Elvankent’te', abidinpasa: 'Abidinpaşa’da', torekent: 'Törekent’te', aydinlikevler: 'Aydınlıkevler’de',
};
export const semtDe = (s) => s.de || DE[s.slug] || `${s.ad}’de`;
export const semtYolu = (s) => `/bolgeler/${districtBySlug[s.ilce].path}/${s.slug}/`;
export const semtlerIlce = (ilce) => semtSayfalari.filter((s) => s.ilce === ilce);

const TIP_AD = { villa: 'Villa ve müstakil konut', site: 'Site ve blok konut', apartman: 'Köklü apartman dokusu', karma: 'Eski ve yeni bina bir arada' };
// ---------------------------------------------------------------- geniş konut / köklü bina bölümü (prestij)
const GENIS = {
  villa: { baslik: 'Villa ve geniş evlerde ısıtma', maddeler: [
    ['flame', 'Kombi kapasitesi', 'Ev büyüdükçe kombinin kapasitesi ile petek ve zemin yükünün uyumu önem kazanır; bakımda yanma ayarı bu yüke göre kontrol edilir.'],
    ['drop', 'Sıcak su düzeni', 'Uzak banyolarda geç gelen sıcak su, çoğu zaman kombi değil hat uzunluğu, boyler ya da sirkülasyon meselesidir.'],
    ['radiator', 'Yerden ısıtma', 'Zemin ısıtması düşük su sıcaklığıyla çalışır; kombi ve karışım vanası buna göre ayarlanmazsa konfor düşer, tüketim artar.'],
  ] },
  site: { baslik: 'Geniş site dairelerinde ısıtma', maddeler: [
    ['flame', 'Yoğuşmalı kombi', 'Yoğuşmalı cihazlar düşük su sıcaklığında en verimli çalışır; ayar ve yıllık bakım verimi doğrudan etkiler.'],
    ['radiator', 'Kat ve oda dengesi', 'Dubleks ve geniş dairelerde petekler arasındaki fark, çoğu zaman hava ve vana ayarıyla giderilir.'],
    ['gauge', 'Ortak baca ve gider', 'Ortak bacaya bağlı kombilerde bağlantı sızdırmazlığı ve yoğuşma giderinin açık olması güvenli çalışmanın şartıdır.'],
  ] },
  apartman: { baslik: 'Köklü binalarda ısıtma', maddeler: [
    ['radiator', 'Eski petek, yeni kombi', 'Bireysel kombiye geçilmiş eski binalarda tesisattaki çamur yeni kombiyi zorlar; petek temizliği ilaçsız, petekler sökülmeden yapılır.'],
    ['drop', 'Vana ve bağlantılar', 'Yıllanmış vana ve rakorlardaki küçük kaçaklar basıncı düşürür; bakımda bu noktalar tek tek kontrol edilir.'],
    ['flame', 'Havalandırma', 'Dar balkon ya da dolaptaki kombilerde hava girişi ve baca bağlantısı güvenli yanmanın şartıdır.'],
  ] },
};
GENIS.karma = GENIS.site;

const genisBolum = (s) => {
  const g = GENIS[s.tip];
  return html`<section class="section genis" aria-labelledby="genis-baslik"><div class="wrap">
  <h2 id="genis-baslik">${g.baslik}</h2>
  <ul class="genis__liste">${g.maddeler.map(([ic, b, m]) => html`<li>${icon(ic)}<h3>${b}</h3><p>${m}</p></li>`)}</ul>
</div></section>`;
};

// ---------------------------------------------------------------- sayfa
export function semtPage(s) {
  const d = districtBySlug[s.ilce];
  const path = semtYolu(s);
  const de = semtDe(s);
  const crumbs = [HOME, { name: 'Hizmet Bölgeleri', path: '/bolgeler/' }, { name: `${d.name} Kombi Servisi`, path: `/bolgeler/${d.path}/` }, { name: `${s.ad} Kombi Servisi`, path }];
  const waMsg = `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${s.ad} (${d.name}) için kombi teknik servis desteği almak istiyorum.`;
  const formHref = `/servis-kaydi/?ilce=${encodeURIComponent(d.name)}${s.mahalleler.length === 1 ? `&mahalle=${encodeURIComponent(s.mahalleler[0])}` : ''}`;
  const komsular = s.komsu.map((k) => semtBySlug[k]).filter(Boolean);
  const ayniIlce = semtlerIlce(s.ilce).filter((x) => x.slug !== s.slug && !s.komsu.includes(x.slug));

  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'harita',
    h1: `${s.ad} Kombi Servisi`,
    lead: s.giris,
    ctas: kapakEylem({ loc: 'semt-hero', waMsg, formHref }),
    media: html`${kabartmaHarita({ aktif: s.ilce, etiket: `${s.ad}, ${d.name} ilçesinde` })}<p class="ust__kaynak">${haritaKaynak}</p>`,
  })}
${guvenSeridi()}
<div class="wrap content-grid">
  ${sayfaIci([{ id: 'servis', text: `${de} kombi servisi` }, { id: 'isler', text: 'En çok istenen işler' }, ...(s.ek || []).map((e, i) => ({ id: `ek-${i + 1}`, text: e.h })), { id: 'mahalleler', text: 'Servis verdiğimiz mahalleler' }, { id: 'sss', text: 'Sorular' }])}
  <article class="prose semt">
    <h2 id="servis">${de} kombi servisi</h2>
    <p class="semt__doku">${TIP_AD[s.tip]}</p>
    ${s.doku.map((p) => html`<p>${p}</p>`)}
    <h2 id="isler">${de} en çok istenen işler</h2>
    <dl class="isler">${s.isler.map((x) => html`<div><dt>${x.b}</dt><dd>${x.m}</dd></div>`)}</dl>
    ${(s.ek || []).map((e, i) => html`<h2 id="ek-${i + 1}">${e.h}</h2>${e.p ? e.p.map((x) => html`<p>${x}</p>`) : ''}${e.liste ? html`<ol class="takvim">${e.liste.map(([b, m]) => html`<li><strong>${b}</strong><span>${m}</span></li>`)}</ol>` : ''}`)}
    <aside class="ipucu" aria-label="${s.ad} için ipucu"><p><strong>${s.ad} için ipucu.</strong> ${s.ipucu}</p></aside>
    <h2 id="mahalleler">Servis verdiğimiz mahalleler</h2>
    <p>${s.ad} çevresindeki aşağıdaki mahallelere servis veriyoruz. Mahallenize dokunduğunuzda servis kaydı formu ilçe ve mahalle bilgisi dolu olarak açılır.</p>
    ${s.mahalleNot ? html`<dl class="isler">${s.mahalleNot.map((x) => html`<div><dt>${x.m}</dt><dd>${x.t}</dd></div>`)}</dl>` : ''}
    <ul class="chips">${s.mahalleler.map((m) => html`<li><a class="chip" href="/servis-kaydi/?ilce=${encodeURIComponent(d.name)}&amp;mahalle=${encodeURIComponent(m)}">${esc(m)}</a></li>`)}</ul>
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'semt-yan' })}</div>
</div>
${s.prestij ? genisBolum(s) : ''}
<section class="section" aria-labelledby="hizmetler"><div class="wrap">
  ${ikiBas('hizmetler', `${s.ad} kombi bakımı, tamiri ve petek temizliği`, `${de} verdiğimiz bütün hizmetler. Hizmete dokunarak ayrıntılarını görebilirsiniz.`)}
  ${hizmetSatirlari(services)}
</div></section>
${sssBolumu({ baslik: `${s.ad} kombi servisi hakkında sorular`, sorular: s.sss, waMsg: `Merhaba, Kombi 7/24 Ankara. ${s.ad} için kombi servisi hakkında bir sorum var: ` })}
<section class="section" aria-labelledby="yakin-semtler"><div class="wrap">
  ${ikiBas('yakin-semtler', 'Yakındaki semtler', html`İlçenin tamamı için <a href="/bolgeler/${d.path}/">${d.name} kombi servisi</a> sayfasına bakın.`)}
  <ul class="ilceliste ilceliste--genis">${[...komsular, ...ayniIlce].map((k) => html`<li><a href="${semtYolu(k)}">${k.ad}<span class="sr-only"> kombi servisi</span>${icon('chev-r', 'ico ico--sm')}</a></li>`)}</ul>
</div></section>
${finalCta({ waMsg, formHref, loc: 'semt-son', title: `${de} kombiniz için servis mi gerekiyor?` })}`;

  return page({
    path,
    title: `${s.ad} Kombi Servisi, Bakım ve Tamir | Kombi 7/24 Ankara`,
    description: s.description,
    ogImage: `/images/og/ilce-${s.ilce}.jpg`,
    body,
    crumbs,
    waMsg,
    pageType: 'district',
    pageKey: s.ilce,
    schema: [
      {
        '@type': 'Service',
        '@id': abs(path) + '#service',
        name: `${s.ad} Kombi Servisi`,
        serviceType: 'Kombi teknik servisi',
        url: abs(path),
        provider: { '@id': businessId },
        areaServed: { '@type': 'Place', name: `${s.ad}, ${d.name}, Ankara`, containedInPlace: { '@type': 'AdministrativeArea', name: `${d.name}, Ankara` } },
      },
      faqSchema(s.sss),
    ],
  });
}
