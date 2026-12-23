import { aiImages } from '../content/ai-hedefler.mjs';
import { yaziKartGorseli } from './yazi-gorseli.mjs';
// Sayfa şablonları.
import { site } from '../config.mjs';
import { services, serviceBySlug } from '../content/services.mjs';
import { districts } from '../content/districts.mjs';
import { mahalleler, mahalleSayisi } from '../content/mahalleler.mjs';
import { semtler, ilceIlgi } from '../content/semtler.mjs';
import { generalFaq } from '../content/faq.mjs';
import { legalPages, about } from '../content/pages.mjs';
import { esc, html, trDate } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { searchBox as kbSearchBox } from './kb.mjs';
import { factsBand } from './markalar.mjs';
import { UCRET_YOLU } from './hesaplayici.mjs';
import { semtYolu, semtlerIlce } from './semt.mjs';
import { anatomiBolumu } from './uc-boyut.mjs';
import { haritaKaynak, kabartmaHarita } from './harita.mjs';
import {
  telHref, waServiceMsg, araKart, formKart, gonderKart, yazKart, mapEmbed, ogFor, faqList, selfCheck, googleMapsSection, socialLinks, serviceForm, mahalleFinder, img, imageManifest, byGroup, orderedDistricts,
} from './components.mjs';
import {
  HOME, MAKET, esyaGorsel, finalCta, guvenSeridi, hizmetKart, hizmetKartlari, hizmetSatirlari, ikiBas, ilceListesi, kapakEylem, kesifBandi, makroGorsel, pageHero,
  sayfaIci, sideCard, sssBolumu, surecBolumu, telSatir, ucGorsel,
} from './ic.mjs';
import { blogCategoryBySlug } from '../../content/blog-kategorileri.mjs';
import { sahneler, sahneByHedef, GRUPLAR as SAHNE_GRUPLARI } from '../../content/sahneler.mjs';


// Blog kartı (ana sayfa, blog listeleri)
export const postCard = (p, { headingLevel = 3, eager = false } = {}) => {
  const cat = blogCategoryBySlug[p.category];
  return html`<li><article class="post-card">
    <a class="post-card__media" href="/blog/${p.slug}/" tabindex="-1" aria-hidden="true">${p.cover ? img(p.cover, '', { sizes: '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw', loading: eager ? 'eager' : 'lazy' }) + (p.cover.startsWith('ai-') ? '<span class="post-card__not">Temsilî görsel</span>' : '') : yaziKartGorseli(p, { loading: eager ? 'eager' : 'lazy' })}</a>
    <div class="post-card__body">
      ${cat ? html`<p class="post-card__cat"><a href="/blog/kategori/${cat.slug}/">${esc(cat.name)}</a></p>` : ''}
      <h${headingLevel} class="post-card__title"><a href="/blog/${p.slug}/">${esc(p.title)}</a></h${headingLevel}>
      <p>${esc(p.description)}</p>
      <p class="post-card__meta"><time datetime="${p.updated}">${trDate(p.updated)}</time>${p.readMin ? html` · ${p.readMin} dk okuma` : ''}</p>
    </div>
  </article></li>`;
};

// Hizmet sayfasından fiyat teklifi formuna: hizmet önceden seçili gelir
const UCRET_HIZMET = { 'kombi-bakimi': 'bakim', 'kombi-tamirati': 'servis', 'kombi-ariza-tespiti': 'servis', 'kombi-revizyonu': 'revizyon', 'kombi-anakart-tamiri': 'anakart', 'petek-temizligi': 'petek' };

/** Gerçek saha fotoğrafları: alt metin ve kısa açıklama */
export const SAHA = {
  'saha-ariza': ['Ön kapağı açılmış kombide yanma odası ve eşanjör', 'Yanma odası ve eşanjör'],
  'saha-bakim': ['Bakım için açılmış kombinin fan ve brülör bölümü', 'Periyodik bakım'],
  'saha-kontrol': ['Ön kapağı açık kombide ölçüm cihazıyla kontrol', 'Ölçümle kontrol'],
  'saha-revizyon': ['Revizyon için açılmış kombinin fan ve yanma grubu', 'Fan ve yanma grubu'],
  'saha-petek': ['Temizleme makinesinin hortumlarını radyatöre bağlayan teknisyen ve kirli suyun toplandığı kova', 'Makineli petek temizliği'],
  'saha-teknisyen': ['Kombinin elektronik bölümünde çalışan teknisyen', 'Elektronik bölümde onarım'],
  'saha-fan': ['Arızalı fan motorunu kombiden söken teknisyen', 'Fan motoru değişimi'],
  'saha-anakart': ['Atölyede incelenen kombi elektronik ana kartı', 'Ana kart onarımı'],
  'saha-panel': ['Çalışır durumdaki kombinin kontrol paneli ve ekranı', 'Kontrol paneli ve ekran'],
  'saha-esanjor': ['Yanma odası kapağı açılmış kombide ana eşanjör ve brülör', 'Eşanjör ve brülör kontrolü'],
  'saha-acik': ['Ön kapağı açılmış kombinin iç aksamı', 'İç aksam kontrolü'],
  'saha-test': ['Onarım sonrası çalıştırılarak test edilen kombi', 'Çalıştırarak test'],
  'saha-baca': ['Pencereden dışarı çıkan kombi bacası', 'Baca çıkışı kontrolü'],
};
/** Tüm gerçek saha fotoğrafları, kırpılmadan: /sahadan-kareler/ */
export const SAHA_YOLU = '/sahadan-kareler/';
const SAHA_SIRA = ['saha-petek', 'saha-kontrol', 'saha-fan', 'saha-anakart', 'saha-panel', 'saha-bakim', 'saha-ariza', 'saha-revizyon', 'saha-esanjor', 'saha-acik', 'saha-test', 'saha-baca'];
/** Hizmet sayfalarında "Sahadan" şeridi: o işe ait gerçek kareler (petek temizliğinde video) */
const SAHA_HIZMET = {
  'kombi-tamirati': ['saha-fan', 'saha-ariza', 'saha-test'],
  'kombi-bakimi': ['saha-esanjor', 'saha-baca', 'saha-test'],
  'kombi-ariza-tespiti': ['saha-panel', 'saha-acik', 'saha-test'],
  'kombi-revizyonu': ['saha-esanjor', 'saha-fan', 'saha-acik'],
  'kombi-anakart-tamiri': ['saha-panel', 'saha-acik', 'saha-test'],
};
const petekVideo = () => html`<figure class="saha-video">
  <video src="/images/video/petek-temizligi.mp4" poster="/images/video/petek-temizligi.jpg" width="540" height="960" muted loop playsinline controls preload="none" data-oto aria-label="Makineli petek temizliğinde peteklerden çıkan kirli suyun boşaltılması"></video>
  <figcaption>Sahadan video: makineli temizlikte peteklerden çıkan kirli su</figcaption>
</figure>`;
const SAHA_NOT = 'Ekibimizin servis sırasında çektiği fotoğraflar. Yalnızca ışık, renk ve netlik iyileştirildi; içerikleri değiştirilmedi.';
const sahaBaglanti = () => html`<a class="link-strong" href="${SAHA_YOLU}">Tüm saha fotoğrafları (${SAHA_SIRA.length})${icon('chev-r', 'ico ico--sm')}</a>`;
/** Hizmet sayfasında "Sahadan gerçek kareler": o işe ait gerçek fotoğraflar (petek temizliğinde video) */
const sahaBolumu = (slug) => {
  const kareler = SAHA_HIZMET[slug], petek = slug === 'petek-temizligi';
  if (!kareler && !petek) return '';
  return html`<section class="sahaic${petek ? ' sahaic--video' : ''}" aria-labelledby="saha-baslik">
  <div class="wrap sahaic__ic">
    <div class="sahaic__yazi">
      <h2 id="saha-baslik">Sahadan gerçek kareler</h2>
      ${petek
        ? html`<p><strong>Peteklerin içinden ne çıkıyor?</strong> Petekler sökülmeden, banyodan bağlanan makineyle basınçlı hava ve suyla sırayla, ilaç kullanılmadan yıkanır; çamur, pas ve tortu bu su ile dışarı alınır. Videoda bir petek temizliğinde boşaltılan kirli suyu görüyorsunuz.</p>`
        : html`<p>${SAHA_NOT}</p>`}
      ${sahaBaglanti()}
    </div>
    ${petek ? petekVideo() : html`<ul class="sahaic__foto" aria-label="Saha fotoğrafları">${kareler.map((n) => html`<li><figure>${img(n, SAHA[n][0], { sizes: '(min-width: 1000px) 270px, 62vw' })}<figcaption>${SAHA[n][1]}</figcaption></figure></li>`)}</ul>`}
  </div>
</section>`;
};

// İlçe ilçe tüm mahalleler: her ilçe açılır bir kutu; her mahalle, servis kaydı formunu
// ilçe ve mahalle dolu olarak açar (?ilce=&mahalle=). Ana sayfa, bölgeler ve hizmetler sayfalarında kullanılır.
const mahalleDizini = ({ headingLevel = 3 } = {}) => {
  const list = orderedDistricts.filter((d) => mahalleler[d.slug]);
  return html`<div class="mdizin">
  <div class="mdizin__head">
    <h${headingLevel} class="mdizin__title">${icon('pin', 'ico')}İlçe ilçe tüm mahalleler</h${headingLevel}>
    <p class="mdizin__lead">İlçenizi açın, mahallenize dokunun: servis kaydı formu ilçe ve mahalle bilgisi yazılı olarak açılır.</p>
  </div>
  <div class="mdizin__list">
  ${list.map((d) => {
    const g = mahalleler[d.slug].gruplar.filter((x) => x.liste.length);
    return html`<details class="mdizin__ilce">
      <summary><span class="mdizin__ad">${d.name}</span><span class="mdizin__sayi">${mahalleSayisi(d.slug)} mahalle</span>${icon('chev-d', 'ico mdizin__chev')}</summary>
      <div class="mdizin__body">
        ${g.map((x) => html`${g.length > 1 ? html`<p class="mdizin__grp">${esc(x.ad)}</p>` : ''}<ul class="mahalle__list mdizin__ul">${x.liste.map((m) => html`<li><a href="/servis-kaydi/?ilce=${encodeURIComponent(d.name)}&amp;mahalle=${encodeURIComponent(m)}">${esc(m)}</a></li>`)}</ul>`)}
        <a class="mdizin__more" href="/bolgeler/${d.path}/">${d.name} kombi servisi sayfası${icon('chev-r', 'ico ico--sm')}</a>
      </div>
    </details>`;
  })}
  </div>
  <p class="mahalle__src">Mahalle listesi Türkçe Vikipedi’deki ilçe maddelerinden derlenmiştir; resmî ve güncel liste için e-Devlet adres bilgileri esas alınır.</p>
</div>`;
};

// ---------------------------------------------------------------------------
// HİZMETLER
// /hizmetler/: bakım, arıza tespiti ve tamir, revizyon, petek temizliği karşılaştırması.
// Masaüstünde tablo, telefonda hizmet başına kart (aynı işaretleme, CSS ile).
const KARSILASTIRMA = [
  { ad: 'Kombi bakımı', yol: '/hizmetler/kombi-bakimi/', teklif: 'bakim',
    ne: 'Her yıl, ısıtma sezonundan önce; kombi sorunsuz çalışırken de.',
    yapilan: 'Yanma odası, brülör, fan, elektrot ve emniyet kontrolleri; temizlik ve ayarlar.',
    amac: 'Arızayı önlemek; güvenli ve verimli çalışma.' },
  { ad: 'Arıza tespiti ve tamir', yol: '/hizmetler/kombi-tamirati/', teklif: 'servis',
    ne: 'Kombi çalışmıyor, hata kodu veriyor, su akıtıyor ya da ses yapıyorsa.',
    yapilan: 'Arıza yerinde tespit edilir, ücret bildirilir; onayınızla onarım veya parça değişimi.',
    amac: 'Mevcut arızayı gidermek.' },
  { ad: 'Kombi revizyonu', yol: '/hizmetler/kombi-revizyonu/', teklif: 'revizyon',
    ne: 'Yaşı ilerlemiş, sık arıza yapan ya da uzun süre bakımsız kalmış kombilerde.',
    yapilan: 'Aşınan parçalar kontrol edilir, yenilenecekler belirlenip size açıklanır; onayınızla yenileme ve çalışma testleri.',
    amac: 'Kombinin ömrünü uzatmak, sık arızanın önüne geçmek.' },
  { ad: 'Petek temizliği', yol: '/hizmetler/petek-temizligi/', teklif: 'petek',
    ne: 'Petekler geç ısınıyor, altları soğuk kalıyor ya da tesisat suyu kirliyse.',
    yapilan: 'Tesisattaki tortu ve çamur uygun ekipmanla temizlenir.',
    amac: 'Peteklerin eşit ve hızlı ısınması.' },
];
const hizmetKarsilastirma = () => html`<div class="kars" role="table" aria-label="Hizmet karşılaştırması">
  <div class="kars__satir kars__satir--bas" role="row"><span role="columnheader">Hizmet</span>${['Ne zaman?', 'Ne yapılır?', 'Amaç'].map((t) => html`<span role="columnheader">${t}</span>`)}<span role="columnheader"><span class="sr-only">Teklif</span></span></div>
  ${KARSILASTIRMA.map((h) => html`<div class="kars__satir" role="row">
    <div role="rowheader"><a class="kars__ad" href="${h.yol}">${img(serviceBySlug[h.yol.split('/')[2]].image, '', { sizes: '120px', cls: 'kars__g' })}<strong>${esc(h.ad)}</strong></a></div>
    <p role="cell"><span class="kars__etiket">Ne zaman?</span>${esc(h.ne)}</p>
    <p role="cell"><span class="kars__etiket">Ne yapılır?</span>${esc(h.yapilan)}</p>
    <p role="cell"><span class="kars__etiket">Amaç</span>${esc(h.amac)}</p>
    <p role="cell" class="kars__eylem"><a class="link-strong" href="${UCRET_YOLU}?hizmet=${h.teklif}">Fiyat teklifi al${icon('chev-r', 'ico ico--sm')}</a></p>
  </div>`)}
</div>
<p class="kars__not">Kış öncesinde bakım ve petek temizliği aynı ziyarette yapılabilir. <a href="${UCRET_YOLU}?hizmet=bakim-petek">İkisi için birlikte teklif alın</a>.</p>`;

export function servicesHub() {
  const crumbs = [HOME, { name: 'Kombi Servisi', path: '/hizmetler/' }];
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'kombi',
    h1: 'Ankara Kombi Servisi Hizmetleri',
    lead: 'Kombinizle ilgili ihtiyacınızı aşağıdan seçin. Her hizmet sayfasında belirtileri, servis sürecini ve sık sorulan soruları bulabilirsiniz.',
    media: ucGorsel('uc-ayrik', 'Parçaları ayrılmış yoğuşmalı kombi: genleşme tankı, eşanjör, brülör kapağı, fan, gaz valfi, pompa ve kontrol kartı'),
    ctas: kapakEylem({ loc: 'hizmetler-hero' }),
  })}
  <section class="section hizmetler" aria-labelledby="g-kombi-tamirati">
    <div class="wrap">
      ${ikiBas('g-kombi-tamirati', 'Ana hizmetler', 'Tamirden petek temizliğine altı hizmet. Ankara’nın dokuz ilçesinde, her marka ve model kombi için.')}
      <ul class="features">${byGroup('ana').map((s) => hizmetKart(s))}</ul>
    </div>
  </section>
  <section class="section" aria-labelledby="karsilastirma">
    <div class="wrap">
      ${ikiBas('karsilastirma', 'Hangi hizmete ihtiyacınız var?', 'Dört hizmet birbirine karıştırılabiliyor. Ne zaman gerektiğine ve ne yapıldığına bakarak seçin; emin değilseniz kombinizi tarif edin, birlikte karar verelim.')}
      ${hizmetKarsilastirma()}
    </div>
  </section>
  ${surecBolumu()}
  ${kesifBandi()}
  ${finalCta()}`;
  return page({
    path: '/hizmetler/',
    title: 'Ankara Kombi Servisi Hizmetleri | Kombi 7/24 Ankara',
    description:
      'Ankara kombi servisi hizmetleri: kombi tamiri, kombi bakımı, kombi revizyonu, kombi anakart tamiri, petek temizliği ve kombi arıza tespiti.',
    body,
    crumbs,
    schema: [
      {
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/hizmetler/${s.slug}/`), name: s.name })),
      },
    ],
    pageType: 'hub',
  });
}

// Hizmet sayfasında üst bölümün hemen altındaki 3D pano: başlık, giriş ve listelenen parçalar (src/content/uc-parcalar.mjs)
const HIZMET_UC = {
  'kombi-tamirati': { baslik: 'Tamirde en sık bakılan parçalar', giris: 'Arızanın kaynağı çoğu zaman bu parçalardan birindedir. Teknisyenimiz parçayı ölçerek bulur, ücreti işlemden önce söyler.', parcalar: ['fan', 'gazvalfi', 'pompa', 'plaka', 'anakart'] },
  'kombi-bakimi': { baslik: 'Bakımda temizlenen ve kontrol edilen parçalar', giris: 'Yıllık bakımda kombinin kapağı açılır; ısının üretildiği ve aktarıldığı parçalar temizlenir, ayarları kontrol edilir.', parcalar: ['esanjor', 'yanma', 'fan', 'gazvalfi', 'tank'] },
  'kombi-revizyonu': { baslik: 'Revizyonda elden geçirilen parçalar', giris: 'Revizyon, kombinin ana parçalarının tamamının tek tek kontrol edildiği, gerekenlerin onarıldığı kapsamlı bir işlemdir.' },
  'kombi-anakart-tamiri': { baslik: 'Anakart kombinin neresinde?', giris: 'Anakart, sensörlerden gelen bilgiyle fanı, pompayı ve gaz valfini yönetir. Kart arızası bu parçaların hepsini etkileyebilir.', parcalar: ['anakart', 'fan', 'gazvalfi', 'pompa'] },
  'petek-temizligi': { baslik: 'Kirli petekler kombiyi nasıl zorlar?', giris: 'Tortuyla tıkanan petekler suyun dolaşımını zorlaştırır; yük en çok pompaya ve ana eşanjöre biner. Petek temizliği ile kombi bakımı birlikte yapıldığında etkisi tam görülür.', parcalar: ['pompa', 'esanjor'] },
  'kombi-ariza-tespiti': { baslik: 'Ölçerek kontrol ettiğimiz noktalar', giris: 'Arıza tespitinde parça tahminle değiştirilmez; kart, sensörler, fan ve pompa ölçü aletiyle tek tek kontrol edilir.', parcalar: ['anakart', 'fan', 'pompa', 'gazvalfi', 'tank'] },
};
// Hizmet infografiği hangi bölümün başında görünür (bölüm sırası, 0'dan)
const SAHNE_BOLUM = { 'kombi-tamirati': 2, 'kombi-bakimi': 1, 'kombi-revizyonu': 2, 'kombi-anakart-tamiri': 1, 'petek-temizligi': 1, 'kombi-ariza-tespiti': 1 };

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
/** Bakım hatırlatıcısı: tarih yalnızca tarayıcıda hesaplanır, hiçbir veri gönderilmez (site.js). */
function bakimHatirlatici() {
  return html`<section class="hatirlat" aria-labelledby="hatirlat" data-hatirlat data-tel="${site.phone.display}" data-url="${abs('/hizmetler/kombi-bakimi/')}" hidden>
    <h2 id="hatirlat">Bir sonraki bakımı takviminize ekleyin</h2>
    <p>Son bakımın yapıldığı ayı seçin, bir yıl sonrası için telefonunuzun takvimine hatırlatma ekleyin. Hesap yalnızca tarayıcınızda yapılır; seçtiğiniz tarih bize ya da başka bir yere gönderilmez.</p>
    <div class="hatirlat__kutu">
      <form class="hatirlat__form" data-hatirlat-form>
        <label class="hatirlat__alan"><span>Son bakım ayı</span><select name="ay">${AYLAR.map((a, i) => html`<option value="${i}">${a}</option>`)}</select></label>
        <label class="hatirlat__alan"><span>Yıl</span><select name="yil"></select></label>
        <label class="hatirlat__tekrar"><input type="checkbox" name="tekrar" checked> Her yıl aynı ayda yeniden hatırlat</label>
      </form>
      <p class="hatirlat__sonuc" data-hatirlat-sonuc aria-live="polite"></p>
      <div class="hatirlat__eylem">
        <button type="button" class="btn btn--ink" data-hatirlat-ics>${icon('calendar', 'ico')}<span>Takvime ekle</span></button>
        <a class="btn btn--outline" href="https://calendar.google.com/calendar/render" target="_blank" rel="noopener" data-hatirlat-google>${icon('calendar', 'ico')}<span>Google Takvim</span></a>
        <a class="btn btn--outline" href="/servis-kaydi/?hizmet=${encodeURIComponent('Kombi Yıllık Bakımı')}" data-hatirlat-randevu hidden>${icon('wrench', 'ico')}<span>Bakım randevusu iste</span></a>
      </div>
      <p class="hatirlat__not">“Takvime ekle” düğmesi bir takvim dosyası indirir; iPhone, Android ve Outlook takvimleri bu dosyayı açar. Bakımı ısıtma sezonu başlamadan, eylül–ekim aylarında yaptırmak randevu bulmayı kolaylaştırır.</p>
    </div>
  </section>`;
}


export function servicePage(s) {
  const path = `/hizmetler/${s.slug}/`;
  const crumbs = [HOME, { name: 'Kombi Servisi', path: '/hizmetler/' }, { name: s.name, path }];
  const formHref = `/servis-kaydi/?hizmet=${encodeURIComponent(s.formValue)}`;
  const waMsg = s.wa || waServiceMsg(s.name);
  const related = s.related.map((r) => serviceBySlug[r]);
  const uc = HIZMET_UC[s.slug];
  // Metin içi görseller: üç boyutlu çizim ilgili bölümün, temsilî fotoğraf başka bir bölümün başında durur
  const sahne = sahneByHedef[path];
  const cizimFig = () => html`<figure class="sahne-fig">${img(sahne.gorsel, sahne.alt, { sizes: '(min-width: 1000px) 740px, 92vw' })}<figcaption>Temsilî çizimdir, modele göre değişir.</figcaption></figure>`;
  const cizimYeri = Math.min(SAHNE_BOLUM[s.slug] ?? 0, s.sections.length - 1), fotoYeri = cizimYeri === 2 ? 0 : 2;
  const foto = s.ustGorsel || s.image, fotoAlt = s.ustGorsel ? s.ustAlt : s.imageAlt;
  const fotoFig = () => html`<figure class="metin-foto">${img(foto, fotoAlt, { sizes: '(min-width: 1000px) 660px, 92vw' })}<figcaption>Temsilî görsel. <a href="/gorsel-kaynaklari/#${foto}">Görsel kaynakları</a></figcaption></figure>`;

  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'makro',
    h1: s.h1,
    lead: s.lead,
    media: makroGorsel(s.slug),
    ctas: kapakEylem({ loc: 'hizmet-hero', waMsg, formHref, ek: UCRET_HIZMET[s.slug] ? html`<a class="link-strong" href="${UCRET_YOLU}?hizmet=${UCRET_HIZMET[s.slug]}" data-track="ucret_click" data-loc="hizmet-hero">Bu hizmet için fiyat teklifi alın${icon('chev-r', 'ico ico--sm')}</a>` : '' }),
  })}
${anatomiBolumu({ id: 'parcalar', baslik: uc.baslik, metin: uc.giris, parcalar: uc.parcalar, tur: 'gece', sayfa: s.slug })}
<div class="wrap content-grid">
  ${sayfaIci([...s.sections.map((sec, i) => ({ id: `b${i + 1}`, text: sec.h2 })), { id: 'sss', text: 'Sık sorulan sorular' }])}
  <article class="prose">
    ${s.sections.map((sec, i) => html`<section aria-labelledby="b${i + 1}"><h2 id="b${i + 1}">${sec.h2}</h2>${i === cizimYeri ? cizimFig() : ''}${i === fotoYeri ? fotoFig() : ''}${sec.html}</section>`)}
    ${s.slug === 'kombi-bakimi' ? bakimHatirlatici() : ''}
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'hizmet-yan' })}</div>
</div>
${surecBolumu()}
${sahaBolumu(s.slug)}
${sssBolumu({ sorular: s.faq, waMsg: `Merhaba, Kombi 7/24 Ankara. ${s.name} hakkında bir sorum var: ` })}
<section class="section" aria-labelledby="ilgili">
  <div class="wrap">
    ${ikiBas('ilgili', 'İlgili hizmetler', html`Hangisine ihtiyacınız olduğundan emin değilseniz <a href="/hizmetler/#karsilastirma">hizmetleri karşılaştırın</a>.`)}
    ${hizmetKartlari(related)}
  </div>
</section>
${kesifBandi({ markaBaslik: `${s.name}: hizmet verdiğimiz markalar`, ilceBaslik: `${s.name} hizmet bölgeleri` })}
${finalCta({ waMsg, formHref, title: `${s.name} için servis talebi oluşturun` })}`;

  return page({
    path,
    title: s.title,
    description: s.description,
    ogImage: ogFor(s.image),
    body,
    crumbs,
    waMsg,
    pageType: 'service',
    pageKey: s.slug,
    schema: [
      {
        '@type': 'Service',
        '@id': abs(path) + '#service',
        name: s.name,
        serviceType: s.name,
        description: s.description,
        url: abs(path),
        provider: { '@id': businessId },
        areaServed: orderedDistricts.map((d) => ({ '@type': 'AdministrativeArea', name: `${d.name}, Ankara` })),
        ...(s.image ? { image: abs(`/images/${s.image}.jpg`) } : {}),
      },
      faqSchema(s.faq),
    ],
  });
}

// ---------------------------------------------------------------------------
// BÖLGELER
const ilceKart = (d) => {
  const semt = semtlerIlce(d.slug).length, n = mahalleSayisi(d.slug);
  return html`<li><a class="ilkart" href="/bolgeler/${d.path}/"><span class="ilkart__maket">${img(`maket-${d.slug}`, '', { sizes: '(min-width: 1240px) 400px, (min-width: 700px) 31vw, 46vw' })}</span>
      <h3>${d.name}<span class="sr-only"> kombi servisi</span></h3>
      <p>${d.neighborhoods.slice(0, 4).join(', ')}</p>
      <span class="ilkart__alt">${[d.slug === 'kecioren' ? 'Merkezimiz' : '', n ? `${n}\u00a0mahalle` : '', semt ? `${semt}\u00a0semt\u00a0sayfası` : ''].filter(Boolean).join(', ')}</span></a></li>`;
};
export function districtsHub() {
  const crumbs = [HOME, { name: 'Hizmet Bölgeleri', path: '/bolgeler/' }];
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'harita',
    h1: 'Ankara Kombi Servisi Hizmet Bölgeleri',
    lead: 'Keçiören Osmangazi’deki merkezimizden Ankara’nın 9 ilçesine kombi arıza, bakım ve petek temizliği hizmeti veriyoruz. İlçenizi seçerek bölgeye özel bilgileri görebilirsiniz.',
    ctas: kapakEylem({ loc: 'bolgeler-hero' }),
    media: html`${kabartmaHarita()}<p class="ust__kaynak">${haritaKaynak}</p>`,
  })}
  <section class="section" aria-labelledby="ilce-sec"><div class="wrap">
    ${ikiBas('ilce-sec', 'İlçenizi seçin', 'Her ilçe sayfasında semtleri, mahalle listesini ve o bölgede sık karşılaştığımız işleri bulabilirsiniz.')}
    <ul class="ilkartlar">${orderedDistricts.map(ilceKart)}</ul>
  </div></section>
  <section class="section" aria-labelledby="mahalleler"><div class="wrap">
    ${ikiBas('mahalleler', 'Mahallenizi seçin', 'Mahallenizi arayın ya da listeden seçin; servis kaydı formu ilçe ve mahalle bilgisi dolu olarak açılır.')}
    ${mahalleFinder()}
    ${mahalleDizini({ headingLevel: 3 })}
  </div></section>
  <section class="section" aria-labelledby="semtler"><div class="wrap">
    ${ikiBas('semtler', 'Semtinizi seçin', 'Semtinize özel konut dokusu, sık istenen işler ve ipuçları için semt sayfanızı açın.')}
    <div class="semtler">${orderedDistricts.filter((d) => semtlerIlce(d.slug).length).map((d) => html`<div><h3><a href="/bolgeler/${d.path}/">${d.name}</a></h3><ul>${semtlerIlce(d.slug).map((s) => html`<li><a href="${semtYolu(s)}">${s.ad}</a></li>`)}</ul></div>`)}</div>
    <p class="semtler__not"><strong>Listede olmayan bir bölgedeyseniz</strong> telefonla ya da WhatsApp üzerinden sorabilirsiniz. Şu anda bu dokuz ilçede düzenli hizmet veriyoruz; uygunluk durumunu size açıkça bildiririz.</p>
  </div></section>
  ${finalCta()}`;
  return page({
    path: '/bolgeler/',
    title: 'Ankara Kombi Servisi Hizmet Bölgeleri | Kombi 7/24 Ankara',
    description:
      'Çankaya, Keçiören, Yenimahalle, Etimesgut, Mamak, Sincan, Altındağ, Pursaklar ve Gölbaşı’nda kombi servisi. Keçiören merkezli Kombi 7/24 Ankara hizmet bölgeleri.',
    body,
    crumbs,
    pageType: 'hub',
  });
}

export function districtPage(d) {
  const path = `/bolgeler/${d.path}/`;
  const crumbs = [HOME, { name: 'Hizmet Bölgeleri', path: '/bolgeler/' }, { name: `${d.name} Kombi Servisi`, path }];
  const waMsg = `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${d.name}’den kombi teknik servis desteği almak istiyorum.`;
  const formHref = `/servis-kaydi/?ilce=${encodeURIComponent(d.name)}`;
  const m = mahalleler[d.slug], semt = semtlerIlce(d.slug), ilgi = ilceIlgi[d.slug] || d.name;
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'harita',
    h1: `${d.name} Kombi Servisi`,
    lead: d.intro,
    ctas: kapakEylem({ loc: 'ilce-hero', waMsg, formHref }),
    media: html`${kabartmaHarita({ aktif: d.slug })}<p class="ust__kaynak">${haritaKaynak}</p>`,
  })}
${guvenSeridi()}
<div class="wrap content-grid">
  ${sayfaIci([{ id: 'servis', text: `${d.locative} kombi servisi` }, semtler[d.slug] && { id: 'semt-semt', text: `Semt semt ${d.name}` }, { id: 'hazirlik', text: 'Servis kaydında belirtmeniz gerekenler' }, m && { id: 'mahalleler', text: `${d.name} mahalleleri` }, { id: 'sss', text: 'Sorular' }].filter(Boolean))}
  <article class="prose">
    <h2 id="servis">${d.locative} kombi servisi</h2>
    <figure class="maketfig"><span class="maketfig__kutu">${img(`maket-${d.slug}`, `${d.name} maketi: ${MAKET[d.slug]}`, { sizes: '(min-width: 1000px) 700px, 92vw' })}</span><figcaption>İlçenin sınırlarıyla kesilmiş 3D maket: ${MAKET[d.slug]}. Temsilî çizimdir.</figcaption></figure>
    ${d.local.map((p) => html`<p>${p}</p>`)}
    <p>Sık çalıştığımız semtler: ${d.neighborhoods.join(', ')}.</p>
    ${semtler[d.slug] ? html`<h2 id="semt-semt">Semt semt ${d.name}</h2>
    ${semtler[d.slug].map((x) => html`<h3>${x.ad}</h3><p>${x.metin}</p>`)}` : ''}
    <h2 id="hazirlik">Servis kaydında belirtmeniz gerekenler</h2>
    <ul class="checklist">
      <li>Mahalleniz ve size uygun saat aralığı</li>
      <li>Kombinizin markası ve varsa modeli</li>
      <li>Yaşadığınız sorun ve ekrandaki hata kodu</li>
    </ul>
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'ilce-yan' })}</div>
</div>
${m ? html`<section class="section" aria-labelledby="mahalleler"><div class="wrap">
  ${ikiBas('mahalleler', `${d.name} mahalleleri`, `${ilgi} ${mahalleSayisi(d.slug)} mahallesinin tamamında kombi bakım ve onarım hizmeti veriyoruz. Mahallenizi seçin; servis kaydı formu ilçe ve mahalle bilgisi dolu olarak açılır.`)}
  ${semt.length ? html`<div class="semtsatir"><h3 id="semtler">${d.name} semt sayfaları</h3><ul>${semt.map((s) => html`<li><a href="${semtYolu(s)}">${s.ad}</a></li>`)}</ul></div>` : ''}
  <div class="mahalle" data-mahalle>
    <label class="mahalle__search">${icon('search', 'ico ico--sm')}<span class="sr-only">Mahalle ara</span><input type="search" placeholder="Mahallenizi yazın (ör. ${esc(m.gruplar[0].liste[0])})" autocomplete="off" data-mahalle-input></label>
    ${m.gruplar.filter((g) => g.liste.length).map((g) => html`<div class="mahalle__grp">${m.gruplar.length > 1 ? html`<h3>${esc(g.ad)}</h3>` : ''}<ul class="mahalle__list">${g.liste.map((x) => html`<li><a href="/servis-kaydi/?ilce=${encodeURIComponent(d.name)}&amp;mahalle=${encodeURIComponent(x)}">${esc(x)}</a></li>`)}</ul></div>`)}
    <p class="mahalle__empty" hidden data-mahalle-empty>Bu adla bir mahalle bulamadık. Mahallenizi servis kaydında yazabilir ya da bizi arayabilirsiniz.</p>
    <p class="mahalle__src">Mahalle listesi Türkçe Vikipedi’deki ilçe maddelerinden derlenmiştir; resmî ve güncel liste için e-Devlet adres bilgileri esas alınır.</p>
  </div>
</div></section>` : ''}
<section class="section" aria-labelledby="hizmetler"><div class="wrap">
  ${ikiBas('hizmetler', `${d.locative} verdiğimiz hizmetler`, 'Altı hizmetin tamamı ilçenin bütün mahallelerinde verilir.')}
  ${hizmetSatirlari(services)}
</div></section>
${sssBolumu({ baslik: `${d.name} kombi servisi hakkında sorular`, sorular: d.faq, idPrefix: 'i', waMsg: `Merhaba, Kombi 7/24 Ankara. ${d.name} için kombi servisi hakkında bir sorum var: ` })}
${kesifBandi({ markaBaslik: `${d.locative} hizmet verdiğimiz markalar`, ilceBaslik: 'Diğer hizmet bölgelerimiz', haricIlce: d.slug })}
${finalCta({ waMsg, formHref, title: `${d.locative} kombi servisi mi arıyorsunuz?` })}`;

  return page({
    path,
    title: d.title,
    description: d.description,
    ogImage: `/images/og/ilce-${d.slug}.jpg`,
    body,
    crumbs,
    waMsg,
    pageType: 'district',
    pageKey: d.slug,
    schema: [
      {
        '@type': 'Service',
        '@id': abs(path) + '#service',
        name: `${d.name} Kombi Servisi`,
        serviceType: 'Kombi teknik servisi',
        url: abs(path),
        provider: { '@id': businessId },
        areaServed: { '@type': 'AdministrativeArea', name: `${d.name}, Ankara` },
      },
      faqSchema(d.faq),
    ],
  });
}

// ---------------------------------------------------------------------------
// BLOG
// ---------------------------------------------------------------------------
// KURUMSAL
export function aboutPage() {
  const crumbs = [HOME, { name: 'Hakkımızda', path: '/hakkimizda/' }];
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'kombi',
    h1: about.h1,
    lead: about.lead,
    media: ucGorsel('uc-acik', 'Kapağı açık yoğuşmalı kombinin içi: genleşme tankı, ana eşanjör, fan, gaz valfi, pompa ve kontrol kartı'),
    ctas: kapakEylem({ loc: 'hakkimizda-hero' }),
  })}
<div class="wrap content-grid">
  ${sayfaIci([{ id: 'ne-yapiyoruz', text: 'Ne yapıyoruz?' }, { id: 'nasil', text: 'Nasıl çalışırız?' }, { id: 'bagimsiz', text: 'Bağımsız servis bildirimi' }, { id: 'saha', text: 'Sahadan kareler' }, { id: 'bolge', text: 'Hizmet bölgemiz' }, { id: 'konumumuz', text: 'Konumumuz' }])}
  <article class="prose">
    <h2 id="ne-yapiyoruz">Ne yapıyoruz?</h2>
    <p>Kombi 7/24 Ankara; kombi arıza tespiti ve tamiri, periyodik bakım, makineli petek temizliği, kombi revizyonu ve parça değişimi hizmetleri veren profesyonel bir kombi teknik servisidir. Çalışma alanımız yalnızca kombi ve ısıtma sistemleridir.</p>
    <p>Adresimiz Keçiören Osmangazi Mahallesi’ndedir. Çankaya, Keçiören, Yenimahalle, Etimesgut, Mamak, Sincan, Altındağ, Pursaklar ve Gölbaşı ilçelerinde hizmet veriyoruz.</p>
    <h2 id="nasil">Nasıl çalışırız?</h2>
    <figure class="metin-foto metin-foto--dik">${img('ai-ekip-teknisyen-tam', 'Kapağı açık kombinin kontrol kartında multimetreyle ölçüm yapan teknisyen', { sizes: '(min-width: 700px) 300px, 92vw' })}<figcaption>Temsilî görsel</figcaption></figure>
    <ul class="checklist">
      <li>Arızanın nedenini bulmadan parça değişimine gitmeyiz.</li>
      <li>Yapılacak işlemi ve ücreti işlemden önce paylaşır, onayınızı alırız.</li>
      <li>Gereksiz işlem önermeyiz; revizyon ya da onarımın mantıklı olmadığı durumda bunu açıkça söyleriz.</li>
      <li>İşi bitirdiğimizde kombiyi ısıtma ve sıcak su modlarında test ederek teslim ederiz.</li>
      <li>Servis taleplerini 7 gün 24 saat telefon, WhatsApp ve internet sitemiz üzerinden alırız.</li>
    </ul>
    <h2 id="bagimsiz">Bağımsız servis bildirimi</h2>
    <p>Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko başta olmak üzere farklı marka kombilere hizmet veriyoruz. Bu markaların yetkili servisi değiliz; marka adları yalnızca hizmet verdiğimiz cihazları belirtmek için kullanılır. Garanti süresi devam eden cihazlarda garanti şartlarını kontrol etmenizi öneririz.</p>
  </article>
  <div class="content-grid__side">${sideCard({ loc: 'hakkimizda-yan' })}</div>
</div>
<section class="sahana" aria-labelledby="saha">
  <div class="wrap">${ikiBas('saha', 'Sahadan gerçek kareler', html`${SAHA_NOT} <a href="${SAHA_YOLU}">Tüm saha fotoğrafları (${SAHA_SIRA.length})</a>`)}</div>
  <ul class="sahana__serit" tabindex="0" aria-label="Saha fotoğrafları">${['saha-kontrol', 'saha-bakim', 'saha-ariza', 'saha-revizyon', 'saha-fan', 'saha-anakart', 'saha-panel', 'saha-petek'].map((n) => html`<li><figure>${img(n, SAHA[n][0], { sizes: '(min-width: 900px) 400px, 76vw', cls: 'sahana__img' })}<figcaption>${SAHA[n][1]}</figcaption></figure></li>`)}</ul>
</section>
${factsBand()}
<section class="section" aria-labelledby="bolge"><div class="wrap">
  ${ikiBas('bolge', 'Hizmet bölgemiz', 'Keçiören Osmangazi’deki merkezimizden Ankara’nın 9 ilçesine hizmet veriyoruz. İlçenize dokunarak o bölgenin sayfasını açabilirsiniz.')}
  <div class="bolgeorta">${kabartmaHarita({ aktif: 'kecioren' })}<p class="ust__kaynak">${haritaKaynak}</p></div>
</div></section>
${googleMapsSection({ id: 'konumumuz' })}
${kesifBandi()}
${finalCta()}`;
  return page({ path: '/hakkimizda/', title: about.title, description: about.description, body, crumbs, pageType: 'about' });
}

export function sahaGaleriPage() {
  const crumbs = [HOME, { name: 'Sahadan gerçek kareler', path: SAHA_YOLU }];
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'esya',
    h1: 'Sahadan gerçek kareler',
    lead: 'Ekibimizin Ankara’daki servis işlerinde çektiği fotoğraflar. Kareler kırpılmadan, çekildiği oranda gösterilir; yalnızca ışık, renk ve netlik iyileştirmesi yapılmıştır. Büyütmek için fotoğrafa dokunun.',
    ctas: kapakEylem({ loc: 'saha-galeri-hero' }),
    media: esyaGorsel('uc-canta', 'Turuncu kilitli lacivert takım çantası (3D çizim)'),
  })}
<section class="section" aria-labelledby="saha-galeri-baslik">
  <div class="wrap">
    <h2 id="saha-galeri-baslik" class="sr-only">Fotoğraflar</h2>
    <ul class="sgaleri">${SAHA_SIRA.map((n, i) => {
      const t = imageManifest[n + '-tam'];
      return html`<li class="sgaleri__oge"><figure>
      <a class="sgaleri__link" href="/images/${n}-tam-${t.widths[t.widths.length - 1]}.webp" data-buyut data-w="${t.w}" data-h="${t.h}">${img(n + '-tam', SAHA[n][0], { sizes: '(min-width: 1100px) 340px, (min-width: 640px) 46vw, 92vw', loading: i < 2 ? 'eager' : 'lazy', cls: 'sgaleri__img' })}<span class="sr-only"> (büyüt)</span></a>
      <figcaption>${SAHA[n][1]}</figcaption>
    </figure></li>`;
    })}</ul>
    ${petekVideo()}
  </div>
</section>
<dialog class="buyut" aria-label="Büyütülmüş fotoğraf" data-buyut-pencere>
  <form method="dialog"><button class="buyut__kapat" type="submit" aria-label="Kapat">${icon('close', 'ico')}</button></form>
  <figure data-buyut-fig><figcaption data-buyut-yazi></figcaption></figure>
</dialog>
${finalCta()}`;
  return page({ path: SAHA_YOLU, title: 'Sahadan Gerçek Kareler | Kombi 7/24 Ankara', description: 'Kombi 7/24 Ankara ekibinin servis işlerinde çektiği gerçek fotoğraflar: kombi bakımı, arıza tespiti, fan ve anakart onarımı, makineli petek temizliği.', body, crumbs });
}

export function contactPage() {
  const crumbs = [HOME, { name: 'İletişim', path: '/iletisim/' }];
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'esya',
    h1: 'İletişim',
    lead: 'Servis talepleri 7 gün 24 saat alınır. Arayın, WhatsApp’tan yazın ya da online servis kaydı oluşturun.',
    ctas: html`<div class="eylemler kyol kyol--uc">${araKart({ loc: 'iletisim' })}${yazKart({ loc: 'iletisim' })}${formKart({ href: '#servis-kaydi', loc: 'iletisim' })}</div>`,
    media: esyaGorsel('uc-arac', 'Kombi 7/24 Ankara servis aracı ve konum işareti (3D çizim)'),
  })}
<section class="section konum" aria-labelledby="adres-baslik"><div class="wrap konum__ic">
  <div>
    <h2 id="adres-baslik">Adres</h2>
    <address>${site.address.street}<br>${site.address.postalCode} ${site.address.district} / ${site.address.city}</address>
    <p>Ekip sahada olabileceği için gelmeden önce aramanızı öneririz.</p>
    ${site.email ? html`<p><a class="link-strong" href="mailto:${site.email}">${site.email}</a></p>` : ''}
    <div class="konum__yol">
      <a class="btn btn--outline" href="https://www.google.com/maps/dir/?api=1&amp;destination=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener">${icon('route')}<span>Yol tarifi al</span></a>
      <a class="btn btn--outline" href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('map')}<span>Google Haritalar’da aç</span></a>
    </div>
    <h3>Çalışma şekli</h3>
    <ul class="dotlist">
      <li>Servis talepleri ${site.hours.label} alınır; ziyaret zamanı birlikte belirlenir.</li>
      <li>Ücret bilgisi işlemden önce paylaşılır; onayınız olmadan parça değiştirilmez.</li>
      <li>Servis ücreti, adrese geliş ve arıza tespiti için alınan ziyaret ücretidir; tespitten sonra onarım kararı sizindir.</li>
      <li>Gaz kokusu gibi acil durumlarda önce 187 Doğal Gaz Acil hattını arayın.</li>
    </ul>
  </div>
  <div class="konum__harita">${mapEmbed({ large: true })}<p class="ust__kaynak">Haritadaki işletme kartından Google puanımızı ve <a href="${site.mapsCidUrl}" target="_blank" rel="noopener">müşteri yorumlarını</a> görebilirsiniz.</p></div>
</div></section>
<section class="section section--form" id="servis-kaydi" aria-label="Servis kayıt formu">
  <span id="kayit" class="anchor-alias" aria-hidden="true"></span>
  <div class="wrap narrow-form">${serviceForm({ id: 'servis-formu', title: 'Servis Kaydı Aç' })}</div>
</section>
<div class="wrap">
  <section class="contact-forms" aria-labelledby="iletisim-formu-baslik">
    <div class="form-card contact-form">
      <div class="form-card__head">
        <h2 id="iletisim-formu-baslik">Bize yazın</h2>
        <p>Soru, öneri veya randevu değişikliği için kısa bir mesaj bırakın. Mesajınız WhatsApp’ta hazır olarak açılır; bilgileriniz sitemizde saklanmaz.</p>
      </div>
      <form class="sform" id="iletisim-formu" action="https://wa.me/${site.whatsapp.number}" method="get" target="_blank" novalidate data-contact-form aria-labelledby="iletisim-formu-baslik">
        <div class="sform__errors" role="alert" tabindex="-1" hidden data-error-summary></div>
        <div class="sform__grid">
          <div class="field"><label for="iletisim-formu-ad">Ad Soyad <span class="req" aria-hidden="true">*</span></label>
            <input id="iletisim-formu-ad" name="ad" type="text" autocomplete="name" required maxlength="80" placeholder="Adınız Soyadınız" aria-describedby="iletisim-formu-ad-err"><p class="field__err" id="iletisim-formu-ad-err" hidden></p></div>
          <div class="field"><label for="iletisim-formu-telefon">Telefon <span class="req" aria-hidden="true">*</span></label>
            <input id="iletisim-formu-telefon" name="telefon" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="05XX XXX XX XX" aria-describedby="iletisim-formu-telefon-err"><p class="field__err" id="iletisim-formu-telefon-err" hidden></p></div>
          <div class="field field--full"><label for="iletisim-formu-konu">Konu</label>
            <select id="iletisim-formu-konu" name="konu"><option>Genel bilgi</option><option>Ücret bilgisi</option><option>Randevu değişikliği</option><option>Öneri / şikâyet</option><option>Diğer</option></select></div>
          <div class="field field--full"><label for="iletisim-formu-mesaj">Mesajınız <span class="req" aria-hidden="true">*</span></label>
            <textarea id="iletisim-formu-mesaj" name="mesaj" rows="4" required maxlength="1000" placeholder="Mesajınızı yazın" aria-describedby="iletisim-formu-mesaj-err"></textarea><p class="field__err" id="iletisim-formu-mesaj-err" hidden></p></div>
          <div class="field field--full"><label class="check"><input id="iletisim-formu-kvkk" name="kvkk" type="checkbox" required aria-describedby="iletisim-formu-kvkk-err"><span>Mesajımın WhatsApp üzerinden Kombi 7/24 Ankara’ya iletilmesine açık rıza veriyorum. <span class="req" aria-hidden="true">*</span></span></label><p class="field__err" id="iletisim-formu-kvkk-err" hidden></p><p class="check__not">Kişisel verileriniz <a href="/kvkk-aydinlatma-metni/" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a> kapsamında, yalnızca bu mesaj için işlenir.</p></div>
        </div>
        <div class="sform__actions">
          ${gonderKart({ loc: 'iletisim-formu', sinif: 'sform__submit' })}
          <p class="sform__note">${icon('lock', 'ico ico--sm')}WhatsApp’a yönlendirileceksiniz.</p>
        </div>
        <div class="sform__done" tabindex="-1" hidden data-done><p class="sform__done-title">${icon('check')}Mesajınız hazırlandı</p><p>Açılan WhatsApp penceresinde gönder düğmesine dokunmayı unutmayın.</p></div>
      </form>
    </div>
    <div class="contact-areas">
      <h2>Hizmet bölgeleri</h2>
      ${ilceListesi()}
      ${site.social.length ? html`<h2>Sosyal medya</h2>
      <p class="muted">Instagram ve Facebook hesaplarımızdan da bize ulaşabilir, bizi takip edebilirsiniz.</p>
      ${socialLinks({ cls: 'social--cards', loc: 'iletisim', withHandle: true })}` : ''}
    </div>
</section>
</div>
${selfCheck()}`;
  return page({
    path: '/iletisim/',
    title: 'İletişim | Kombi 7/24 Ankara — 0535 721 21 90',
    description: 'Kombi 7/24 Ankara iletişim: 0535 721 21 90 telefon ve WhatsApp, online servis kaydı, Keçiören Osmangazi adresimiz ve yol tarifi. Servis talepleri 7/24.',
    body,
    crumbs,
    pageType: 'contact',
    schema: [{ '@type': 'ContactPage', url: abs('/iletisim/'), about: { '@id': businessId } }],
  });
}

export function formPage() {
  const crumbs = [HOME, { name: 'Servis Kaydı', path: '/servis-kaydi/' }];
  const body = html`${pageHero({
    crumbs, tur: 'esya',
    h1: 'Online Servis Kaydı',
    lead: html`Formu doldurun ve “WhatsApp ile Gönder” düğmesine dokunun; talebiniz hazır bir mesaj olarak WhatsApp’ta açılır. Acil durumlarda <a href="${telHref}" data-track="phone_click" data-loc="servis-kaydi-ust">${site.phone.display}</a> numarasını arayın.`,
    media: esyaGorsel('uc-kayit', 'Servis kaydı ekranı açık telefon, randevu takvimi ve servis formu (3D çizim)', { sizes: '(min-width: 900px) 46vw, 1px' }),
  })}
<section class="section section--form section--tight" id="servis-kaydi" aria-label="Servis kayıt formu">
  <div class="wrap form-layout form-layout--form-first">
    ${serviceForm({ id: 'servis-formu', title: 'Servis Kaydı Aç' })}
    <div class="form-layout__aside form-layout__aside--after">
      <h2 class="form-layout__title">Nasıl çalışır?</h2>
      <ol class="steps-inline">
        <li>Formu doldurun; hata kodu veya fotoğraf varsa ekleyin.</li>
        <li>“WhatsApp ile Gönder” düğmesine dokunun; mesajınız hazır olarak WhatsApp’ta açılır.</li>
        <li>WhatsApp’ta mesajı gönderin. Talebinizi inceleyip size dönüş yapar, ziyaret zamanını birlikte belirleriz.</li>
      </ol>
      <p class="small-note">Bilgileriniz sitemizde saklanmaz; yalnızca WhatsApp mesajınızla bize ulaşır.</p>
      <div class="aside-call">
        <p>Konuşarak iletmek isterseniz</p>
        ${telSatir('servis-kaydi-yan')}
      </div>
    </div>
  </div>
</section>`;
  return page({
    path: '/servis-kaydi/',
    title: 'Online Kombi Servis Kaydı | Kombi 7/24 Ankara',
    description: 'Ankara’da kombi arıza, bakım, revizyon veya petek temizliği için online servis kaydı açın. Formu doldurun, talebiniz WhatsApp üzerinden ekibimize iletilsin.',
    body,
    crumbs,
    bodyClass: 'is-form-page',
    pageType: 'form',
  });
}

// ---------------------------------------------------------------------------
// GÖRSEL KAYNAKLARI
export function creditsPage(sayfaAdi) {
  const yer = (yol) => html`<span>Kullanıldığı yer: <a href="${yol}">${sayfaAdi(yol.split('#')[0])}</a></span>`;
  const yapayZeka = aiImages.filter((g) => g.where !== 'Kullanılmıyor');
  const crumbs = [HOME, { name: 'Görsel kaynakları', path: '/gorsel-kaynaklari/' }];
  const own = [
    ['saha-kontrol', 'Kombi kontrolü'], ['saha-bakim', 'Kombi bakımı'], ['saha-ariza', 'Arıza tespiti'], ['saha-revizyon', 'Revizyon çalışması'], ['saha-petek', 'Makineli petek temizliği'], ['saha-fan', 'Fan motoru değişimi'], ['saha-anakart', 'Ana kart onarımı'], ['saha-panel', 'Kontrol paneli ve ekran'], ['saha-esanjor', 'Eşanjör ve brülör kontrolü'], ['saha-acik', 'İç aksam kontrolü'], ['saha-test', 'Çalıştırarak test'], ['saha-baca', 'Baca çıkışı kontrolü'],
  ];
  const body = html`${pageHero({
    crumbs,
    h1: 'Görsel kaynakları',
    lead: `Bu site için hazırlanan 3 boyutlu modeller ve çizimler, işletmemize ait saha fotoğrafları ve yapay zekâ ile üretilen temsilî görseller.`,
  })}
<div class="wrap section credits">
  <div class="prose prose--wide">
    <p>Görseller üç gruptan oluşur: bu site için hazırlanan <a href="#uc-boyutlu">3 boyutlu modeller</a> ve <a href="#ozgun-cizimler">çizimler</a>, işletmemize ait <a href="#saha">saha fotoğrafları</a> ve <a href="#yapay-zeka">yapay zekâ ile üretilen görseller</a>. Stok fotoğraf ya da rakip ve üretici sitelerinden alınmış fotoğraf kullanılmamıştır. <a href="#marka-logolari">Marka logolarının</a> ve <a href="#harita">haritaların</a> kaynağı aşağıda ayrıca yazar.</p>
  </div>
  <h2 class="kb-cat__group" id="uc-boyutlu">3 boyutlu modeller</h2>
  <p class="muted">Ana sayfa ile hizmet, marka, bölge ve parça sayfalarındaki kombi, kombi parçaları, ısıtma sistemi, ölçü aletleri, servis aracı ve ilçe maketleri bu site için üç boyutlu olarak modellenmiştir. Kombi ve parçaları çalışma ilkesini anlatan kavramsal teknik çizimlerdir; belirli bir üreticinin ürününü ya da modelini göstermez. Servis aracı ve maketler temsilîdir.</p>
  <h2 class="kb-cat__group">Parça haritaları</h2>
  <p class="muted">Arıza, parça ve çalışma prensibi sayfalarındaki parça haritaları, sitenin 3 boyutlu kombi modelinden bu site için hazırlanmıştır. Gerçek bir modelin çizimi değildir; parçaların genel konumunu gösterir.</p>
  <h2 class="kb-cat__group" id="ozgun-cizimler">3 boyutlu çizimler (${sahneler.length})</h2>
  <p class="muted">Rehber, arıza ve hizmet sayfalarındaki çizimler, yukarıdaki 3 boyutlu modellerle bu site için hazırlanmıştır. Fotoğraf, stok görsel veya yapay zekâ çıktısı değildir; gerçek bir marka, model ya da kişiyi göstermez ve logo içermez. Ekranlardaki kod ve değerler örnektir.</p>
  <ul class="sahne-sayac">${Object.entries(SAHNE_GRUPLARI).map(([g, ad]) => html`<li><strong>${sahneler.filter((x) => x.grup === g).length}</strong>${esc(ad)}</li>`)}</ul>
  <ul class="credits__grid credits__grid--sahne">${sahneler.map((x) => html`<li id="sahne-${x.key}"><figure>${img(x.gorsel, x.alt, { sizes: '(min-width: 600px) 260px, 44vw' })}<figcaption><strong>${esc(x.alt)}</strong>${yer(x.hedef)}</figcaption></figure></li>`)}</ul>
  <h2 class="kb-cat__group" id="saha">İşletmeye ait fotoğraflar</h2>
  <ul class="credits__grid">${own.map(([f, t]) => html`<li id="${f}"><figure>${img(f, t, { sizes: '220px' })}<figcaption><strong>${t}</strong><span>Kombi 7/24 Ankara saha fotoğrafı</span></figcaption></figure></li>`)}</ul>
  <h2 class="kb-cat__group" id="yapay-zeka">Yapay zekâ ile üretilen görseller (${yapayZeka.length})</h2>
  <p class="muted">Bu görseller Google Gemini ve benzeri yapay zekâ araçlarıyla bu site için üretilmiştir; gerçek bir kişiyi, kombi markasını veya ürünü göstermez.</p>
  <ul class="credits__grid">${yapayZeka.map((g) => html`<li id="${g.name}"><figure>${img(g.name, g.title, { sizes: '220px' })}<figcaption><strong>${esc(g.title)}</strong>${yer(g.where)}</figcaption></figure></li>`)}</ul>
  <h2 class="kb-cat__group" id="marka-logolari">Marka logoları</h2>
  <p class="muted">Kombi markalarının logoları, kendi kurumsal renkleriyle üreticilerin resmî internet sitelerinden alınmıştır (Bosch logosu: Wikimedia Commons). Logolar ve marka adları sahiplerine aittir ve yalnızca hizmet verdiğimiz cihazların markasını belirtmek için kullanılır. ${site.independentNotice} Bir üretici logosunun kaldırılmasını isterse sitedeki iletişim bilgilerinden bize ulaşabilir.</p>
  <h2 class="kb-cat__group" id="harita">Konum ve hizmet bölgesi haritaları</h2>
  <p class="muted">Statik konum haritası, hizmet bölgesi haritası ve kabartma ilçe haritaları OpenStreetMap verilerinden üretilmiştir: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar (ODbL). Etkileşimli harita Google Haritalar’dan yüklenir.</p>
</div>`;
  return page({ path: '/gorsel-kaynaklari/', title: 'Görsel Kaynakları | Kombi 7/24 Ankara', description: 'Kombi 7/24 Ankara sitesindeki görsellerin kaynağı: özgün 3 boyutlu modeller ve çizimler, işletmeye ait saha fotoğrafları ve yapay zekâ ile üretilen görseller.', body, crumbs, pageType: 'credits' });
}

export function faqPage() {
  const crumbs = [HOME, { name: 'Sıkça Sorulan Sorular', path: '/sss/' }];
  // Sitedeki doğrulanmış sorular tek yerde: genel sorular + her ana hizmetin kendi soruları
  const groups = [
    { id: 'genel', title: 'Genel ve servis süreci', icon: 'info', items: generalFaq },
    ...byGroup('ana').filter((s) => s.faq?.length).map((s) => ({ id: s.slug, title: s.name, icon: s.icon, items: s.faq, href: `/hizmetler/${s.slug}/` })),
  ];
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const body = html`${pageHero({
    crumbs, tur: 'esya',
    h1: 'Kombi Servisi Hakkında Sıkça Sorulan Sorular',
    lead: `Kombi bakımı, basınç, su kaçağı, ısınma ve sıcak su sorunları ile servis süreci hakkında ${total} soru ve cevap. Sorunuzu yazın ya da konuya göre göz atın.`,
    media: esyaGorsel('uc-soru', 'Soru ve onay işaretli iki konuşma balonu (3D çizim)'),
    extra: html`<div class="faqhub__search">
      <label class="mahalle__search">${icon('search', 'ico ico--sm')}<span class="sr-only">Sorularda ara</span><input type="search" placeholder="Sorunuzu yazın (ör. basınç, petek, bakım)" autocomplete="off" data-faq-input></label>
    </div>`,
  })}
  <div class="wrap content-grid faqhub" data-faqhub>
    ${sayfaIci(groups.map((g) => ({ id: g.id, text: g.title })))}
    <div class="faqhub__liste">
    ${groups.map((g, k) => html`<section class="faqhub__group" id="${g.id}" aria-labelledby="${g.id}-baslik">
      <div class="faqhub__head">
        <h2 id="${g.id}-baslik">${g.title}</h2>
        ${g.href ? html`<a class="link-strong faqhub__link" href="${g.href}">Hizmet sayfası${icon('chev-r', 'ico ico--sm')}</a>` : ''}
      </div>
      ${faqList(g.items, { idPrefix: `s${k}`, openFirst: k === 0 })}
    </section>`)}
    <div class="faqhub__empty" hidden data-faq-empty>
      <p class="faqhub__empty-title">Sorunuzu burada bulamadık</p>
      <p>Bize doğrudan sorun; kombinizin markasını, belirtiyi ve varsa hata kodunu yazmanız yeterli.</p>
      ${kapakEylem({ loc: 'sss-bos' })}
    </div>
    </div>
    <div class="content-grid__side">${sideCard({ loc: 'sss-yan', baslik: 'Sorunuz burada yok mu?', waMsg: 'Merhaba, Kombi 7/24 Ankara. Kombimle ilgili bir sorum var: ' })}</div>
  </div>
  ${selfCheck()}
  ${finalCta()}`;
  return page({
    path: '/sss/',
    title: 'Kombi Servisi Sıkça Sorulan Sorular | Kombi 7/24 Ankara',
    description: `Kombi su basıncı kaç olmalı, kombi neden su akıtır, petekler neden ısınmaz, bakımda neler yapılır? Kombi servisiyle ilgili ${total} soru ve cevap.`,
    body,
    crumbs,
    pageType: 'faq',
    schema: [faqSchema(generalFaq)],
  });
}

export function legalPage(slug) {
  const p = legalPages[slug];
  const path = `/${slug}/`;
  const crumbs = [HOME, { name: p.h1, path }];
  const body = html`${pageHero({ crumbs, h1: p.h1 })}
  <div class="wrap"><article class="prose prose--legal">${p.html()}</article></div>`;
  return page({ path, title: p.title, description: p.description, body, crumbs, pageType: 'legal' });
}

export function notFoundPage() {
  const body = html`${pageHero({
    crumbs: [HOME, { name: 'Sayfa bulunamadı', path: '/404.html' }], boy: 'buyuk', tur: 'kombi',
    h1: 'Aradığınız sayfa bulunamadı',
    lead: 'Sayfa taşınmış ya da adres hatalı yazılmış olabilir. Bilgi merkezinde arayın, aşağıdaki hizmetlerden devam edin ya da kombinizle ilgili doğrudan bize ulaşın.',
    ctas: html`${kbSearchBox({ id: 'notfound-ara' })}<p class="khat"><a class="link-strong" href="/">Ana sayfa${icon('chev-r', 'ico ico--sm')}</a><a class="link-strong" href="/bolgeler/">Hizmet bölgeleri${icon('chev-r', 'ico ico--sm')}</a><a class="link-strong" href="/iletisim/">İletişim${icon('chev-r', 'ico ico--sm')}</a></p>`,
    media: ucGorsel('uc-ayrik', 'Parçaları ayrılmış yoğuşmalı kombi'),
  })}
  <section class="section" aria-labelledby="hizmetler"><div class="wrap">
    ${ikiBas('hizmetler', 'Kombi servisi hizmetleri', '')}
    ${hizmetSatirlari(byGroup('ana'))}
  </div></section>
  ${kesifBandi()}
  ${finalCta({ loc: '404' })}`;
  return page({ path: '/404.html', title: 'Sayfa Bulunamadı | Kombi 7/24 Ankara', description: 'Aradığınız sayfa bulunamadı. Kombi servisi hizmetlerine, hizmet bölgelerine ve iletişim bilgilerine buradan ulaşabilirsiniz.', body, noindex: true, pageType: '404' });
}
