// İç sayfaların ortak parçaları: üst bölüm, eylem kartları, telefon satırı, yan kutu, hizmet kartları,
// marka ve ilçe bandı, SSS bölümü ve son çağrı. Biçimleri src/assets/css/ic.css dosyasındadır.
import { site } from '../config.mjs';
import { BRANDS } from '../content/markalar.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { breadcrumbs, faqList, formKart, img, orderedDistricts, processSteps, telHref, waHref, yazKart } from './components.mjs';
import { brandLogo, markaModelHref, modelSayisi } from './markalar.mjs';

export const HOME = { name: 'Ana Sayfa', path: '/' };

/**
 * Sayfa başlığı bölümü.
 * boy: 'buyuk' (hizmet, marka, bölge, merkez sayfaları) veya 'sade' (okuma sayfaları)
 * tur: görselin yerleşimini belirler (makro, kombi, harita, marka)
 */
export const pageHero = ({ crumbs, h1, lead, media, ctas, extra = '', boy = 'sade', tur = '', yan = '' }) => html`<section class="ust ust--${boy}${tur ? ` ust--${tur}` : ''}${media ? '' : ' ust--tek'}">
  <div class="wrap ust__ic">
    <div class="ust__yazi">
      ${breadcrumbs(crumbs)}
      <h1>${h1}</h1>
      ${lead ? html`<p class="ust__ozet">${lead}</p>` : ''}
      ${ctas || ''}
      ${extra}
    </div>
    ${media ? html`<div class="ust__gorsel">${media}</div>` : ''}
    ${yan ? html`<div class="ust__yan">${yan}</div>` : ''}
  </div>
</section>`;

/** Telefon satırı: lacivert yuvarlak simge, küçük açıklama ve büyük numara */
export const telSatir = (loc, alt = `Servis hattı, ${site.hours.label}`) => html`<a class="kahraman__hat" href="${telHref}" data-track="phone_click" data-loc="${loc}"><span class="hat-ikon">${icon('phone')}</span><span><small>${alt}</small><strong>${site.phone.display}</strong></span></a>`;

/** Üst bölümün eylemleri: servis kaydı, WhatsApp ve telefon. ek: aynı satıra eklenecek bağlantı */
export const kapakEylem = ({ loc = 'kapak', waMsg, formHref = '/servis-kaydi/', ek = '' } = {}) => html`<div class="eylemler kyol">${formKart({ href: formHref, loc })}${yazKart({ msg: waMsg, loc })}</div>
      <div class="khat">${telSatir(loc)}${ek}</div>`;

/** Yan kutu: metin boyunca görünür kalan iletişim yolu */
export const sideCard = ({ waMsg, formHref = '/servis-kaydi/', loc = 'yan', baslik = 'Servis talebi oluşturun', ek = '' } = {}) => html`<aside class="yan" aria-label="Servis talebi">
  <p class="yan__bas">${baslik}</p>
  <p class="yan__saat">Talepler ${site.hours.label} alınır.</p>
  <div class="yan__yol">${telSatir(loc, 'Hemen arayın')}${formKart({ href: formHref, loc })}${yazKart({ msg: waMsg, loc })}</div>
  <p class="yan__not">${icon('shield')}<span>Yapılacak işlem ve ücret işe başlamadan söylenir; onayınız olmadan parça değişmez.</span></p>
  ${ek}
</aside>`;

/** Sayfa içi bağlantılar: geniş ekranda metnin üstünde, dar ekranda yatay kayan tek satır */
export const sayfaIci = (ogeler) => html`<nav class="sici" aria-label="Bu sayfada" data-sici><p class="sici__bas">Bu sayfada</p><ul>${ogeler.map((o) => html`<li><a href="#${o.id}">${o.text}</a></li>`)}</ul></nav>`;

/** Hizmetin 3D makro görseli (scripts/3d/posterler.py): hizmet sayfasının üst bölümünde kullanılır. */
export const HIZMET_MAKRO = {
  'kombi-tamirati': 'makro-tamir', 'kombi-bakimi': 'makro-bakim', 'kombi-revizyonu': 'makro-revizyon',
  'kombi-anakart-tamiri': 'makro-anakart', 'petek-temizligi': 'makro-petek', 'kombi-ariza-tespiti': 'makro-ariza',
};
const MAKRO_ALT = {
  'kombi-tamirati': 'Kapağı açık kombinin alt bölümü: plakalı eşanjör, gaz valfi, sirkülasyon pompası ve kontrol kartı',
  'kombi-bakimi': 'Bakım için brülör kapağı öne alınmış kombide ana eşanjörün içi ve fan',
  'kombi-revizyonu': 'Parçaları ayrılmış kombi: genleşme tankı, eşanjör, brülör kapağı, fan, gaz valfi ve pompa',
  'kombi-anakart-tamiri': 'Kombinin kontrol kartı: röleler, soğutucu ve kablo soketleri yakından',
  'petek-temizligi': 'Isınan petek ile kırmızı gidiş ve mavi dönüş boruları',
  'kombi-ariza-tespiti': 'Kombinin dokunmatik ekranı yakından: 60 derece, ısıtma ve basınç göstergesi',
};
/** Hizmet sayfasının üst görseli (3D makro) */
export const makroGorsel = (slug) => img(HIZMET_MAKRO[slug], MAKRO_ALT[slug], { sizes: '(min-width: 1240px) 540px, (min-width: 900px) 44vw, 92vw', loading: 'eager', cls: 'ust__img' });
/** Üst bölümde 3D kombi görseli: uc-acik, uc-ayrik, uc-kapali */
export const ucGorsel = (ad, alt) => img(ad, alt, { sizes: '(min-width: 900px) 46vw, 92vw', loading: 'eager', cls: 'ust__img' });
/** Üst bölümde ya da yan sütunda 3D eşya: servis aracı, soru balonu, takım çantası, kayıt formu (scripts/3d/esyalar.py) */
export const esyaGorsel = (ad, alt, { loading = 'eager', sizes = '(min-width: 900px) 46vw, 92vw' } = {}) => img(ad, alt, { sizes, loading, cls: 'ust__img' });
/** Yan sütunun başındaki 3D eşya (süs; ekran okuyucuya bildirilmez) */
export const yanEsya = (ad) => html`<span class="yanesya" aria-hidden="true">${img(ad, '', { sizes: '(min-width: 1000px) 380px, 86vw' })}</span>`;
/** İlçe maketlerinde görülenler (scripts/3d/maketler.py) */
export const MAKET = {
  kecioren: 'Estergon Kalesi, apartmanlar, merkezimizin yeri ve servis aracı', cankaya: 'Atakule, yüksek binalar ve servis aracı',
  yenimahalle: 'teleferik hattı, apartmanlar ve servis aracı', etimesgut: 'site blokları, bahçeli evler ve servis aracı',
  mamak: 'yamaçtaki evler, yeni apartmanlar ve servis aracı', sincan: 'sıra sıra apartman blokları ve servis aracı',
  altindag: 'Ankara Kalesi, eski evler ve servis aracı', pursaklar: 'bahçeli evler, apartman ve servis aracı', golbasi: 'göl, kıyıdaki evler ve servis aracı',
};
export const KART_METIN = {
  'kombi-tamirati': 'Yanmıyor, su akıtıyor ya da sıcak su vermiyor. Arızayı yerinde bulur, onayınızla onarırız.',
  'kombi-bakimi': 'Yanma odası, brülör ve fan temizlenir; basınç, gaz ve emniyet ayarları kontrol edilir.',
  'kombi-revizyonu': 'Yaşlanan kombide aşınan parçalar planlı olarak yenilenir.',
  'kombi-anakart-tamiri': 'Kontrol kartı değiştirilmeden önce onarılabilirliği incelenir.',
  'petek-temizligi': 'Petekler basınçlı hava ve suyla tek tek yıkanır, kimyasal kullanılmaz.',
  'kombi-ariza-tespiti': 'Sorunun ne olduğundan emin değilseniz buradan başlayın. Kombi çalıştırılır, ölçülür ve arızanın nedeni size anlatılır.',
};
/** Ana sayfa ve hizmetler sayfasındaki kartlarda "neler yapılır" listesi */
export const NELER = {
  'kombi-tamirati': ['Arızanın kaynağı kombi çalıştırılarak bulunur', 'Ateşleme, fan, pompa, vana, sensör ve kart kontrolü', 'Onarım sonrası ısıtma ve sıcak su modunda test'],
  'kombi-bakimi': ['Yanma odası ve brülör temizliği', 'Fan, baca bağlantısı ve elektrot kontrolü', 'Genleşme tankı ön basıncının ölçülmesi'],
  'kombi-revizyonu': ['Yenilenmesi gereken parçaların belirlenmesi', 'Parça listesi ve ücret işlemden önce paylaşılır', 'Revizyon sonrası iki modda test ve teslim'],
  'kombi-anakart-tamiri': ['Besleme, röle ve sürücü devrelerinin ölçülmesi', 'Nem, oksitlenme ve lehim çatlaklarının incelenmesi', 'Onarılabilir arızalarda bileşen düzeyinde onarım'],
  'petek-temizligi': ['Makine banyodaki petekten bağlanır, petekler sökülmez', 'Petekler basınçlı hava ve suyla, ilaçsız yıkanır', 'Tesisat temiz suyla doldurulur, havası alınır, kombi test edilir'],
  'kombi-ariza-tespiti': ['Gaz, su, elektrik ve baca bağlantılarının kontrolü', 'Ateşleme, alev denetimi ve emniyet elemanları', 'Pompa ve üç yollu vananın iki modda çalışması'],
};
const temsili = (ad) => (ad.startsWith('ai-') ? '<span class="post-card__not">Temsilî görsel</span>' : '');
/** Hizmet kartı: fotoğraf, kısa açıklama, neler yapılır listesi ve üç yol (ayrıntı, servis kaydı, WhatsApp) */
export const hizmetKart = (s, { seviye = 3, kisa = false } = {}) => html`<li class="feature${kisa ? ' feature--kisa' : ' feature--does'}">
      <a class="feature__media" href="/hizmetler/${s.slug}/" tabindex="-1" aria-hidden="true">${img(s.image, '', { sizes: '(min-width: 1240px) 384px, (min-width: 1000px) 30vw, (min-width: 700px) 45vw, 84vw' })}${temsili(s.image)}</a>
      <div class="feature__body">
        <h${seviye} class="feature__title"><a href="/hizmetler/${s.slug}/" data-gecis="hizmet">${s.name}</a></h${seviye}>
        <p>${KART_METIN[s.slug]}</p>
        ${kisa ? '' : html`<ul class="feature__does" aria-label="Neler yapılır">${NELER[s.slug].map((d) => html`<li>${icon('check', 'ico ico--sm')}<span>${d}</span></li>`)}</ul>`}
        <p class="feature__links">
          <a class="link-strong" href="/hizmetler/${s.slug}/"><span class="sr-only">${s.name}: </span>Detayları İncele${icon('chev-r', 'ico ico--sm')}</a>
          <a class="link-quiet" href="/servis-kaydi/?hizmet=${encodeURIComponent(s.formValue)}#servis-formu" data-track="form_cta_click" data-loc="kart-${s.slug}">Servis Kaydı</a>
          <a class="link-wa" href="${waHref(s.wa)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="kart-${s.slug}" aria-label="${s.name} için WhatsApp’tan yazın">${icon('whatsapp')}</a>
        </p>
      </div>
    </li>`;

/** Aynı satırda üç ilgili hizmet */
export const hizmetKartlari = (liste, o = {}) => html`<ul class="features">${liste.map((s) => hizmetKart(s, { kisa: true, ...o }))}</ul>`;

/** Hizmet satırları: marka, ilçe ve semt sayfalarında altı hizmete kısa yol */
export const hizmetSatirlari = (liste, ad = (s) => s.name) => html`<ul class="hsatir">${liste.map((s) => html`<li><a href="/hizmetler/${s.slug}/">${img(s.image, '', { sizes: '118px', cls: 'hsatir__g' })}<span><strong>${ad(s)}</strong><small>${KART_METIN[s.slug]}</small></span>${icon('chev-r', 'ico ico--sm')}</a></li>`)}</ul>`;

/** Marka logoları ve ilçeler tek bölümde: uzun sayfalarda iki ayrı bölümün yerini tutar */
export const kesifBandi = ({ markaBaslik = 'Hizmet verdiğimiz markalar', ilceBaslik = 'Hizmet verdiğimiz ilçeler', haricIlce, haricMarka, cls = '' } = {}) => html`<section class="section kesif ${cls}" aria-label="Markalar ve ilçeler">
  <div class="wrap kesif__ic">
    <div>
      <h2 id="markalar">${markaBaslik}</h2>
      <ul class="logolar">${BRANDS.filter((b) => b.slug !== haricMarka).map((b) => html`<li><a href="${markaModelHref(b)}" title="${esc(b.name)}">${brandLogo(b)}<span class="sr-only"> ${esc(b.name)} kombi servisi</span></a></li>`)}</ul>
      <p class="kesif__not">Listede olmayan markalar dahil bütün kombilere bakıyoruz. <a class="link-strong" href="/markalar/">Tüm markalar${icon('chev-r', 'ico ico--sm')}</a></p>
    </div>
    <div>
      <h2 id="ilceler">${ilceBaslik}</h2>
      ${ilceListesi(haricIlce)}
    </div>
  </div>
</section>`;
export const ilceListesi = (haric) => html`<ul class="ilceliste">${orderedDistricts.filter((d) => d.slug !== haric).map((d) => html`<li><a href="/bolgeler/${d.path}/">${d.name}<span class="sr-only"> kombi servisi</span>${icon('chev-r', 'ico ico--sm')}</a></li>`)}</ul>`;

/** İki parçalı bölüm başlığı: solda büyük başlık, sağda kısa açıklama */
export const ikiBas = (id, baslik, metin, H = 'h2') => html`<div class="ikibas"><${H} id="${id}">${baslik}</${H}>${metin ? html`<p>${metin}</p>` : ''}</div>`;

/** Süreç bölümü: dört adımlı boru hattı */
export const surecBolumu = ({ id = 'surec', baslik = 'Talepten teslime dört adım', metin = html`Her adımda ne yapılacağını ve ne ödeyeceğinizi önceden bilirsiniz. <a href="/fiyat-teklifi/">Ücreti nelerin belirlediğine bakın</a>` } = {}) => html`<section class="section surec" aria-labelledby="${id}">
  <div class="wrap">${ikiBas(id, baslik, metin)}${processSteps()}</div>
</section>`;

const GUVEN = [
  ['clock', '7/24 servis talebi', 'Gece gündüz arayın, yazın ya da form doldurun.'],
  ['tag', 'Tüm marka ve modeller', 'Listede olmayan markalar dahil bütün kombiler.'],
  ['gauge', 'Ölçerek arıza tespiti', 'Arızanın nedeni bulunmadan parça değişmez.'],
  ['shield', 'Önce ücret, sonra işlem', 'Ücret baştan söylenir, onayınız alınır.'],
];
/** Çalışma ilkeleri şeridi: doğrulanabilir dört ilke */
export const guvenSeridi = () => html`<section class="guven" aria-label="Çalışma ilkelerimiz"><ul class="wrap guven__liste">${GUVEN.map(([ic, b, d]) => html`<li>${icon(ic)}<p><strong>${b}</strong><span>${d}</span></p></li>`)}</ul></section>`;

/** SSS bölümü: solda başlık ve soru yolu, sağda açılır sorular */
export const sssBolumu = ({ baslik = 'Sık sorulan sorular', metin = 'Yanıtını bulamadığınız soruyu kombinizin markası ve varsa ekrandaki kodla birlikte yazın.', sorular, idPrefix = 's', waMsg = 'Merhaba, Kombi 7/24 Ankara. Kombimle ilgili bir sorum var: ', loc = 'sss-yan', cls = '' }) => html`<section class="section sssana ${cls}" aria-labelledby="sss">
  <div class="wrap sssana__ic">
    <div class="sssana__bas">
      <h2 id="sss">${baslik}</h2>
      <p>${metin}</p>
      <a class="btn btn--outline" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}">${icon('whatsapp')}<span>Sorunuzu yazın</span></a>
    </div>
    <div>${faqList(sorular, { idPrefix })}</div>
  </div>
</section>`;

/** Son çağrı */
export const finalCta = ({ title = 'Kombiniz için teknik destek alın', text = `Servis talepleri ${site.hours.label} alınır.`, waMsg, loc = 'son-cta', formHref = '/servis-kaydi/' } = {}) => html`<section class="soncagri soncagri--ic" aria-labelledby="son-cta-baslik">
  <div class="wrap soncagri__ic">
    <div class="soncagri__yazi">
      <h2 id="son-cta-baslik">${title}</h2>
      <a class="soncagri__tel" href="${telHref}" data-track="phone_click" data-loc="${loc}" aria-label="Telefonla arayın: ${site.phone.display}">${site.phone.display}</a>
      <div class="soncagri__yol">${formKart({ href: formHref, loc })}${yazKart({ msg: waMsg, loc })}</div>
      <p class="soncagri__not">${text}</p>
    </div>
    <div class="soncagri__gorsel" aria-hidden="true">${img('uc-kapali', '', { sizes: '(min-width: 1000px) 460px, 1px', cls: 'soncagri__img' })}</div>
  </div>
</section>`;

/** Marka ızgarası (ana sayfa, /markalar/, marka sayfaları) */
export const markaIzgarasi = ({ haric } = {}) => html`<ul class="mizgara${haric ? ' mizgara--haric' : ''}">${BRANDS.filter((b) => b.slug !== haric).map((b) => {
  const n = modelSayisi(b.slug);
  return html`<li><a href="${markaModelHref(b)}">${brandLogo(b)}<span class="mizgara__alt"><span class="sr-only">${esc(b.name)} kombi servisi, </span>${n ? `${n} model` : 'Bakım ve onarım'}</span></a></li>`;
})}<li class="mizgara__diger"><a href="/servis-kaydi/#servis-formu" data-track="form_cta_click" data-loc="marka-diger">${icon('arti')}<span><strong>Markanız listede yok mu?</strong>Ona da bakıyoruz. Servis kaydında markayı yazmanız yeterli.</span></a></li></ul>`;
