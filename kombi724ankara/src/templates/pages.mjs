import { aiImages, aiFor } from '../content/ai-hedefler.mjs';
import { coverArt } from './kapak.mjs';
// Sayfa şablonları.
import { site } from '../config.mjs';
import { services, serviceBySlug, formServiceOptions, formDistricts } from '../content/services.mjs';
import { districts } from '../content/districts.mjs';
import { mahalleler, mahalleSayisi } from '../content/mahalleler.mjs';
import { semtler, ilceIlgi } from '../content/semtler.mjs';
import { generalFaq, homeFaq } from '../content/faq.mjs';
import { legalPages, about } from '../content/pages.mjs';
import { esc, html, stripTags, trDate } from '../lib/html.mjs';
import { icon, illustrations } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { creditByImage, kb } from '../../content/bilgi-merkezi.mjs';
import { searchBox as kbSearchBox } from './kb.mjs';
import { brandLogo, brandLogoMarquee, brandLogoRow, factsBand, hataKoduBolumu } from './markalar.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { HIZMETLER, UCRET_YOLU } from './hesaplayici.mjs';
import { kombi3dAna, kombi3dHizmet } from './kombi3d.mjs';
import { amblem3d, yorunge3d } from './hero3d.mjs';
import { semtBaglantilari, semtlerIlce } from './semt.mjs';
import { blogCategoryBySlug } from '../../content/blog-kategorileri.mjs';


// Blog kartı (ana sayfa, blog listeleri)
export const postCard = (p, { headingLevel = 3, eager = false } = {}) => {
  const cat = blogCategoryBySlug[p.category];
  return html`<li><article class="post-card">
    <a class="post-card__media" href="/blog/${p.slug}/" tabindex="-1" aria-hidden="true">${p.cover ? img(p.cover, '', { sizes: '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw', loading: eager ? 'eager' : 'lazy' }) + (p.cover.startsWith('ai-') ? '<span class="post-card__not">Temsilî görsel</span>' : '') : coverArt(p)}</a>
    <div class="post-card__body">
      ${cat ? html`<p class="post-card__cat"><a href="/blog/kategori/${cat.slug}/">${esc(cat.name)}</a></p>` : ''}
      <h${headingLevel} class="post-card__title"><a href="/blog/${p.slug}/">${esc(p.title)}</a></h${headingLevel}>
      <p>${esc(p.description)}</p>
      <p class="post-card__meta"><time datetime="${p.updated}">${trDate(p.updated)}</time>${p.readMin ? html` · ${p.readMin} dk okuma` : ''}</p>
    </div>
  </article></li>`;
};
import {
  waAraHref, waAraIpucu, waIkon, waHref, waServiceMsg, ikili, araKart, yazKartKisa, eylemSeti, formKart, gonderKart, mapEmbed, callBtn, waBtn, formBtn, ctaTrio, breadcrumbs, section, trustStrip, featureCard, symptomList,
  chipLinks, processSteps, districtGrid, serviceAreaMap, ogFor, faqList, selfCheck, reviewsPanel, googleMapsSection, socialLinks, finalCta, sideCard, serviceForm, img, imageManifest, byGroup, orderedDistricts,
  sahneImg, sahneFig, sahneler, sahneByKey, SAHNE_GRUPLARI,
} from './components.mjs';

export const HOME = { name: 'Ana Sayfa', path: '/' };
// Hizmet sayfasından fiyat teklifi formuna: hizmet önceden seçili gelir
const UCRET_HIZMET = { 'kombi-bakimi': 'bakim', 'kombi-tamirati': 'servis', 'kombi-ariza-tespiti': 'servis', 'kombi-revizyonu': 'revizyon', 'kombi-anakart-tamiri': 'anakart', 'petek-temizligi': 'petek' };

export const pageHero = ({ crumbs, h1, lead, media, ctas, extra = '', tone = 'light' }) => html`<section class="phero phero--${tone}">
  <div class="wrap">
    ${breadcrumbs(crumbs)}
    <div class="phero__grid${media ? '' : ' phero__grid--solo'}">
      <div class="phero__text">
        <h1>${h1}</h1>
        ${lead ? html`<p class="phero__lead">${lead}</p>` : ''}
        ${ctas || ''}
        ${extra}
      </div>
      ${media ? html`<div class="phero__media">${media}</div>` : ''}
    </div>
  </div>
</section>`;

// Ana ekran: hizmet etiketleri (sayfalara gider) ve hazır WhatsApp mesajlı sorun kısayolları
/** Gerçek servis fotoğraflarının üzerindeki rozet (yapay zekâ görsellerinden ayırmak için) */
const gercekRozet = () => html`<span class="foto-rozet">${icon('camera', 'ico')}Gerçek servis fotoğrafı</span>`;

/** Gerçek saha fotoğrafları: alt metin ve kısa açıklama */
const SAHA = {
  'saha-ariza': ['Ön kapağı açılmış kombide yanma odası ve eşanjör', 'Yanma odası ve eşanjör'],
  'saha-bakim': ['Bakım için açılmış kombinin fan ve brülör bölümü', 'Periyodik bakım'],
  'saha-kontrol': ['Ön kapağı açık kombide ölçüm cihazıyla kontrol', 'Ölçümle kontrol'],
  'saha-revizyon': ['Revizyon için açılmış kombinin fan ve yanma grubu', 'Fan ve yanma grubu'],
  'saha-petek': ['Makineli petek temizliği', 'Makineli petek temizliği'],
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
const tumKareler = (sayi = SAHA_SIRA.length) => html`<a class="saha-tumu" href="${SAHA_YOLU}">${icon('camera', 'ico ico--sm')}<span>Tüm saha fotoğraflarını görün (${sayi})</span>${icon('chev-r', 'ico ico--sm')}</a>`;
const sahaFig = (n, sizes = '(min-width: 900px) 300px, 46vw') => html`<figure class="saha-kare">${img(n, SAHA[n][0], { sizes })}<figcaption>${SAHA[n][1]}</figcaption></figure>`;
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
  <figcaption>${icon('camera', 'ico ico--sm')}Sahadan video: makineli temizlikte peteklerden çıkan kirli su</figcaption>
</figure>`;
const sahaSeridi = (slug) => {
  const kareler = SAHA_HIZMET[slug];
  if (!kareler && slug !== 'petek-temizligi') return '';
  return html`<section class="saha" aria-labelledby="saha-baslik">
    <h2 id="saha-baslik">Sahadan gerçek kareler</h2>
    <p class="saha__not">${icon('camera', 'ico ico--sm')}Ekibimizin servis sırasında çektiği fotoğraflar. Yalnızca ışık, renk ve netlik iyileştirmesi yapılmıştır; içerikleri değiştirilmemiştir.</p>
    ${slug === 'petek-temizligi' ? html`<div class="saha__video-wrap">${petekVideo()}<div class="saha__video-yazi"><p><strong>Peteklerin içinden ne çıkıyor?</strong> Petekler sökülmeden, banyodan bağlanan makineyle basınçlı hava ve suyla sırayla, ilaç kullanılmadan yıkanır; çamur, pas ve tortu bu su ile dışarı alınır. Videoda bir petek temizliğinde boşaltılan kirli suyu görüyorsunuz.</p></div></div>` : html`<div class="saha__grid">${kareler.map((n) => sahaFig(n))}</div>`}
    ${tumKareler()}
  </section>`;
};

const HERO_HIZMET = [
  ['/hizmetler/kombi-bakimi/', 'Bakım'],
  ['/hizmetler/kombi-tamirati/', 'Tamirat'],
  ['/hizmetler/kombi-revizyonu/', 'Revizyon'],
  ['/hizmetler/kombi-ariza-tespiti/', 'Arıza Tespiti'],
];

// Ana sayfa: "Ne yapmak istiyorsunuz?" yönlendirme kartları
const ROUTES = [
  ['/hizmetler/kombi-tamirati/', 'alert', 'Kombim çalışmıyor', 'Yanmıyor, sönüyor ya da arızaya geçiyor.', 'ai-ekip-yanma'],
  ['/hizmetler/kombi-bakimi/', 'check', 'Bakım zamanı geldi', 'Yıllık bakımda neler yapılır, nasıl randevu alınır?', 'ai-ekip-bakim'],
  ['/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-petekleri-isitmiyor/', 'radiator', 'Petekler ısınmıyor', 'Olası nedenler ve makineli petek temizliği.', 'ai-ekip-tesisat'],
  ['/markalar/', 'tag', 'Modelimi seçeyim', 'Markanıza dokunun, modelinizi seçin; servis kaydı hazır açılsın.', 'ai-ekip-olcum'],
  ['/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-basinc-dusuruyor/', 'drop', 'Su akıtıyor, basınç düşüyor', 'Basınç neden düşer, ne zaman servis gerekir?', 'ai-ekip-basinc'],
  ['/fiyat-teklifi/', 'tag', 'Fiyat teklifi istiyorum', 'Hizmeti ve markanızı seçin, teklifi WhatsApp’tan alın.', 'ai-ekip-revizyon'],
];

// Ana sayfa hizmet kartları: "neler yapılır" (hizmet sayfalarındaki adımların özeti)
const HOME_DOES = {
  'kombi-tamirati': ['Arızanın kaynağı kombi çalıştırılarak bulunur', 'Ateşleme, fan, pompa, vana, sensör ve kart kontrolü', 'Onarım sonrası ısıtma ve sıcak su modunda test'],
  'kombi-bakimi': ['Yanma odası ve brülör temizliği', 'Fan, baca bağlantısı ve elektrot kontrolü', 'Genleşme tankı ön basıncının ölçülmesi'],
  'kombi-revizyonu': ['Yenilenmesi gereken parçaların belirlenmesi', 'Parça listesi ve ücret işlemden önce paylaşılır', 'Revizyon sonrası iki modda test ve teslim'],
  'kombi-anakart-tamiri': ['Besleme, röle ve sürücü devrelerinin ölçülmesi', 'Nem, oksitlenme ve lehim çatlaklarının incelenmesi', 'Onarılabilir arızalarda bileşen düzeyinde onarım'],
  'petek-temizligi': ['Makine banyodaki petekten bağlanır, petekler sökülmez', 'Petekler basınçlı hava ve suyla, ilaçsız yıkanır', 'Tesisat temiz suyla doldurulur, havası alınır, kombi test edilir'],
  'kombi-ariza-tespiti': ['Gaz, su, elektrik ve baca bağlantılarının kontrolü', 'Ateşleme, alev denetimi ve emniyet elemanları', 'Pompa ve üç yollu vananın iki modda çalışması'],
};

// Ücret şeffaflığı: fiyat yazılmaz, ücreti belirleyen etkenler anlatılır
const PRICE_FACTORS = [
  ['Kombi tipi', 'Yoğuşmalı kombilerde sifon, yoğuşma gideri ve yanma ayarı gibi ek adımlar bulunur.'],
  ['İşlemin kapsamı', 'Bakım, arıza onarımı, revizyon ya da petek temizliği farklı işlem ve süre gerektirir.'],
  ['Cihazın durumu', 'Uzun süre bakım görmemiş, kireçlenmiş ya da kurumlanmış cihazda temizlik daha uzun sürer.'],
  ['Parça ihtiyacı', 'Değişmesi gereken parça varsa gerekçesi ve ücreti önceden söylenir; onayınız alınır.'],
];
const PRICE_MSG = 'Merhaba, Kombi 7/24 Ankara. Kombim için fiyat teklifi almak istiyorum.\nİhtiyacım olan hizmet: \nKombi markam / modelim: \nİlçem: ';

// Ana sayfa: "Mahallenizi arayın" kutusu (brif: mahalle bulununca servis formu o ilçe ve mahalleyle dolar).
// Veri sayfaya JSON olarak gömülür; bağlantı tabanları gizli <a> öğelerinden okunur (önizlemede göreli yollara çevrilir).
const mahalleFinder = () => {
  const data = orderedDistricts
    .filter((d) => mahalleler[d.slug])
    .map((d) => [d.name, d.slug, mahalleler[d.slug].gruplar.flatMap((g) => g.liste)]);
  const total = data.reduce((n, d) => n + d[2].length, 0);
  return html`<div class="mfind" data-mfind>
  <h3 class="mfind__title" id="mfind-baslik">${icon('search', 'ico')}Mahallenizi arayın</h3>
  <p class="mfind__lead" id="mfind-yardim">${total} mahalle arasında arayın; seçtiğiniz mahalle servis kaydı formuna ilçesiyle birlikte yazılır.</p>
  <label class="mahalle__search mfind__search">${icon('search', 'ico ico--sm')}<span class="sr-only">Mahalle ara</span><input type="search" placeholder="Mahalle adı (ör. Etlik)" autocomplete="off" aria-describedby="mfind-yardim" aria-controls="mfind-sonuc" data-mfind-input></label>
  <p class="mfind__status" role="status" aria-live="polite" data-mfind-status></p>
  <ul class="mfind__list" id="mfind-sonuc" aria-labelledby="mfind-baslik" data-mfind-list></ul>
  <div hidden><a href="/servis-kaydi/" data-mfind-form>Servis kaydı</a>${orderedDistricts.map((d) => html`<a href="/bolgeler/${d.path}/" data-mfind-ilce="${d.slug}">${d.name}</a>`)}</div>
  <script type="application/json" data-mfind-data>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</div>`;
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
// ANA SAYFA
// Hero arka planı CSS ile bulanık gösterilir: telefonda 240 px'lik küçük sürüm yeter (1,5 KB),
// geniş ekranda tam görsel. Böylece telefonda sayfa ilk çizimde hazır olur.
const GX_ARKA_AVIF = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAE5wAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAA8AAAAIYAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAE721kYXQSAAoKGB374VogIaDQgDLWCRMR4eF3dNNNMLFQYNsivGJKDpbARh5dyanZTSxijjaS0hRkrN6DAQYrFrrEWslSzwI8uXynXLlaGgJqn7CB0UhsOiG+O/U6qP+41hldLtCKbi/8U6NUln2f+Em5bEnslxog5gwhJEyooD+gs6gH+cmaE602d0NMjaHVRZ/rqKP/k2eEeAJw4uC+2JPxzK4QM2edemL3hBQmxndBbBwVrUKQkDcINEdt1PAxaqZbFnrOxK+fDrqEHXerVrh5Sqb0f1JPk1CRAqYRK2aTf3it+d0mKpdo5Ud6uIDNjoHnmQBOF6dh7L2bcTD+tfvWkzVQCgO/yMyR1ewaP+zaHaJOWSA6dcJptB574eaMOtiKtvBqq/0X+B5m4WvkctXH8DnaXu46k4/98zm9VFMloWGIyvPsiappW7GFa0DganOa1CzD/MfqQXP6FoHN+ujuEkt4vQNezA19o5MKTD9xW/tYXWJo6b5U+1pjUugCMHkVvb8x+FOBV758d/9+Z8F+DJaHD9TAA02VckIlpUTsnzsIaaLC06TPlT/a2BocxPYPUlHC9l6BpYXA7bFSLCBpnbDylOgJ9i0rL/0FggoQMM9ovl3U/IfOcvILfVaDcez3Xl51zKMpAs02z5rQvf9wpmsbgF8XyCkHvLZJYe03OZ0WtfEWs/CS0xmGt2Howk4O1VE4FpWF+Xg/sfRH2nOxwcX5sezUJahcTl1etYSEgll32zJQwTAzgGgznGALPVdkumIXsfzNlFbAhKwC5HNEayJP9R9H1MILKAYtfPPgKELP7Csd7SZ5HjvfRmWdMBkHAJFWPyHK9Dt572SLlTq2qA2xZf0mw97CL1+nhQmH99/97TGP5MRUHZgFu4HqjlaTHe3NF5Uq75zPjGFm9Z7yPuKnI7Qt0sZ9BmzdOF/RRpGQUgr6PZRQMAnt+Rqye8bWk2jceAdlJsJ6jxSTolTQK+CIMZXsXEjwT/VLnxLgpfbixXazmCEJP/WRN6xnOngCHmPglSAKFQrAIjto3NOLETYknEAXfsOxHtn9jYP3rB+j/pGoY1okFkh2/AjDVZEKkwJ/PyBsypiemwBKjCvjYUSqPfSn0vKXS9ugH+noCgtJKnqkg/kyQ79ixqxcjAku1SaKQh/YNdHj9dpdB659mruWgl51r89oAT0jInRNspUW2y+NpfpgeBlC0+6gD1FT+V/pcRGSHdX9lURhJpAu2+kJf+nI5PxBd99QoeH+cXkS2dwQnIlJDD3U9M11vlXOAvRrgpFicPagyWWMc6Xf0ki+/fQZTKmjQIfVuR0z4+EhmKp8cZbNL/AATAMUVWpZ27uX5kTgnQAUthzf2s5EmcHVmDAmSEQpWzA4+Dam8IzP2K3cXb+jmFjH+69wvBBQfXJEIxq/tZg+OPAvtM/YZSpp7aIgwlS8LrS69jbU+xM8N21cvLDJUVPYkxHiORIHfLBnwqBA4ANoHF5RG6ttYNbZ29P3/iKUuDcVwT9V7TIBY1QKoZcFYeS8FuxODJT/Lsgs8wYmUBcwomG5WmcPdiyS2O/NMvZL3omZ9e8h0TSzLK5QDzkPJAO9jdNPZ5o9pbR1yOl78Zu+cA0Y5jX6dzIsXcg1wxrZ7AWabPws+tprgWbuMDtc2hyM48OVFbRdtU2ZT3TdrvbA';
const GX_ARKA = html`<picture><source media="(min-width: 900px)" type="image/avif" srcset="/images/ai-kombi-tamiri-800.avif 800w, /images/ai-kombi-tamiri-1200.avif 1200w" sizes="100vw"><source media="(min-width: 900px)" srcset="/images/ai-kombi-tamiri-800.webp 800w, /images/ai-kombi-tamiri-1200.webp 1200w" sizes="100vw"><source type="image/avif" srcset="${GX_ARKA_AVIF}"><img class="gx__arka-img" src="/images/gx-arka-240.webp" width="1376" height="768" alt="" decoding="async" fetchpriority="high"></picture>`;

export function homePage(posts = []) {
  const ana = byGroup('ana');
  const latest = posts.slice(0, 3);
  const body = html`
<section class="gx" aria-labelledby="hero-baslik" data-hero-isi>
  <div class="gx__arka" aria-hidden="true">${GX_ARKA}</div>
  <div class="gx__zemin" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="kor" aria-hidden="true">${Array.from({ length: 12 }, () => html`<i></i>`)}</div>
  <div class="wrap gx__ic">
    <div class="gx__sol">
      <a class="live-btn gx__ust" href="#servis-talebi" data-track="form_cta_click" data-loc="hero-live"><span class="live-dot" aria-hidden="true"></span><span class="gx__cevrim">Çevrim içi</span><strong>7/24 KOMBİ SERVİS TALEBİ</strong>${icon('chev-r', 'ico ico--sm')}</a>
      <div class="gx__baslik-kap">
      <h1 id="hero-baslik" class="gx__baslik" lang="tr"><span class="gx__satir"><span>Ankara</span></span> <span class="gx__satir"><span class="gx__ates">Kombi Servisi</span></span></h1>
      ${amblem3d()}
      </div>
      <p class="gx__slogan">Kombiniz mi arızalandı? <em>Tek dokunuşla bize ulaşın.</em></p>
      <ul class="gx__hizmet" aria-label="Hizmetlerimiz">
        ${HERO_HIZMET.map(([href, t]) => html`<li><a href="${href}">${t}</a></li>`)}
        <li class="gx__acil"><a href="${waHref('Merhaba, Kombi 7/24 Ankara. Kombim acil arıza verdi, servis talep ediyorum.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero-acil">${icon('alert', 'ico')}Acil Arıza Desteği</a></li>
      </ul>
      <p class="gx__vaat"><b>Kapınıza gelen profesyonel teknik servis.</b> Ücret işlemden önce bildirilir, onayınız olmadan onarıma başlanmaz.</p>
      <div class="gx__eylem">
        <a class="gx__wa" href="${waHref('Merhaba, Kombi 7/24 Ankara. Kombimle ilgili servis talebi oluşturmak istiyorum.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero" title="${waAraIpucu}" aria-label="WhatsApp’tan arayın veya yazın: ${site.phone.display}">
          <span class="gx__wa-ico">${icon('whatsapp', 'ico')}</span>
          <span class="gx__wa-yazi"><small>WhatsApp’tan Ara · Yaz</small><strong>${site.phone.display}</strong></span>
        </a>
        <a class="gx__kayit" href="#kayit" data-track="form_cta_click" data-loc="hero">
          <span class="gx__kayit-ico">${icon('form', 'ico')}</span>
          <span class="gx__kayit-yazi"><strong>Servis Kaydı Aç</strong><small>1 dakikada oluşturun</small></span>
        </a>
      </div>
    </div>
    <div class="gx__sag">
      <figure class="gx__foto">
        <div class="gx__sahne3d">
        <div class="gx__cerceve">
          <picture><source media="(min-width: 1000px)" type="image/avif" srcset="/images/ai-kombi-tamiri-800.avif 800w, /images/ai-kombi-tamiri-1200.avif 1200w" sizes="46vw"><source media="(min-width: 1000px)" srcset="/images/ai-kombi-tamiri-800.webp 800w, /images/ai-kombi-tamiri-1200.webp 1200w" sizes="46vw"><img class="gx__foto-img" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="1376" height="768" alt="Açık kombinin iç aksamında onarım yapan teknisyen" decoding="async" fetchpriority="high"></picture>
          <span class="gx__tarama" aria-hidden="true"></span>
          <span class="gx__temsili">Temsilî görsel</span>
          <span class="hs hs--1" aria-hidden="true"><i></i><b>Yerinde onarım</b></span>
          <span class="hs hs--2" aria-hidden="true"><i></i><b>Tam donanımlı ekipman</b></span>
          <a class="gx__durum" href="${waHref('Merhaba, Kombi 7/24 Ankara. Kombimle ilgili servis talebi oluşturmak istiyorum.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero-durum"><span class="gx__durum-ust"><span class="live-dot" aria-hidden="true"></span>Çevrim içi</span><strong>Şu an talep alıyoruz</strong><small>Saat <span data-gx-saat>--:--</span> · talepler 7/24 alınır</small></a>
          <div class="gx__sohbet" aria-hidden="true">
            <p class="gx__sohbet-bas">${icon('whatsapp', 'ico')}WhatsApp’tan böyle yazabilirsiniz <span>örnek</span></p>
            <p class="gx__balon gx__balon--siz">Merhaba, kombim su akıtıyor, basınç düşüyor. Çankaya’dayım.</p>
            <p class="gx__balon gx__balon--yaziyor"><i></i><i></i><i></i></p>
            <p class="gx__balon gx__balon--biz">Mesajınız alındı. Ön bilgi ve randevu için size dönüyoruz.</p>
          </div>
        </div>
        ${yorunge3d()}
        </div>
      </figure>
    </div>
    <ul class="gx__guven" aria-label="Neden Kombi 7/24 Ankara">
      <li>${icon('gear', 'ico')}<span><b>Yerinde servis</b><small>Kapınıza geliyoruz</small></span></li>
      <li>${icon('pin', 'ico')}<span><b>Merkez ilçelerde</b><small>Ankara’nın dört bir yanında</small></span></li>
      <li>${icon('clock', 'ico')}<span><b>7/24 servis talebi</b><small>Gece gündüz yazabilirsiniz</small></span></li>
      <li>${icon('shield', 'ico')}<span><b>Şeffaf ücret</b><small>İşlemden önce bildirilir</small></span></li>
    </ul>
  </div>
  <nav class="gx__ilceler" aria-label="Hizmet verilen ilçeler"><div class="wrap"><span class="gx__ilceler-bas">${icon('pin', 'ico ico--sm')}Hizmet bölgeleri</span><ul>${districts.map((d) => html`<li><a href="/bolgeler/${d.path}/">${d.name}</a></li>`)}</ul></div></nav>
  <div class="gx__markalar"><div class="wrap">
    <p class="gx__marka-bas" id="gx-marka">${icon('check', 'ico')}<span><strong>Tüm marka ve modellere hizmet veriyoruz</strong> <small>Listede olmayan markalar dahil</small></span></p>
    <ul class="gx__marka-liste" aria-labelledby="gx-marka">
      ${BRANDS.map((b) => html`<li><a href="${brandPath(b.slug)}" title="${esc(b.name)} kombi servisi">${brandLogo(b)}</a></li>`)}
    </ul>
  </div></div>
  <div class="wrap">
    <form class="quick" action="https://wa.me/${site.whatsapp.number}" method="get" target="_blank" rel="noopener" data-quick-form aria-labelledby="hizli-baslik">
      <p class="quick__title" id="hizli-baslik">${icon('whatsapp')}Hızlı servis talebi</p>
      <label class="quick__field"><span>Hizmet</span>
        <select data-quick="hizmet">${formServiceOptions.slice(0, 11).map((o) => html`<option>${esc(o)}</option>`)}</select></label>
      <label class="quick__field"><span>İlçe</span>
        <select data-quick="ilce"><option value="">Seçiniz</option>${formDistricts.map((d) => html`<option>${d}</option>`)}</select></label>
      <input type="hidden" name="text" value="${site.whatsapp.defaultMessage}">
      ${gonderKart({ loc: 'hizli-talep' })}
    </form>
  </div>
</section>

<section class="routes" aria-labelledby="yonlendirme-baslik">
  <div class="wrap">
    <h2 id="yonlendirme-baslik" class="routes__title">Ne yapmak istiyorsunuz?</h2>
    <ul class="routes__grid">${ROUTES.map(([href, ic, t, d, art]) => html`<li><a class="route route--art${art.startsWith('saha-') ? ' route--saha' : ''}" href="${href}">
      <span class="route__art" aria-hidden="true">${img(art, '', { sizes: '(min-width: 1100px) 380px, (min-width: 560px) 46vw, 110px', cls: 'route__img' })}<span class="route__etiket${art.startsWith('saha-') ? ' route__etiket--gercek' : ''}">${art.startsWith('saha-') ? 'Sahadan' : 'Temsilî görsel'}</span></span>
      <span class="route__row"><span class="route__icon">${icon(ic, 'ico ico--lg')}</span>
      <span class="route__text"><strong>${t}</strong><span>${d}</span></span>${icon('chev-r', 'ico route__chev')}</span>
    </a></li>`)}</ul>
    <p class="credit routes__not">Kart görselleri temsilî görsellerdir.</p>
  </div>
</section>

${kombi3dAna()}

${hataKoduBolumu()}

${trustStrip()}
${brandLogoMarquee()}

${section({
  id: 'hizmetler',
  title: 'Kombi servis hizmetlerimiz',
  intro: 'Kombi tamiri, bakımı, makineli petek temizliği, revizyon, anakart tamiri ve arıza tespiti: Ankara genelinde tüm marka ve model kombiler için altı ana hizmet.',
  body: html`<div class="features features--home">${ana.map((sv) => featureCard(sv, { does: HOME_DOES[sv.slug] }))}</div>`,
})}

${section({
  id: 'nasil-calisiyoruz',
  cls: 'section--alt',
  title: 'Servis nasıl işler?',
  intro: 'Servis talebinden teslime kadar dört adım. Her adımda ne yapılacağını ve ücreti önceden bilirsiniz.',
  body: processSteps(),
})}

<section class="olcum" aria-labelledby="olcum-baslik">
  <div class="wrap">
    <div class="olcum__kart">
      <figure class="olcum__fig">
        ${img('ai-ekip-teknisyen-genis', 'Kapağı açık kombinin kontrol kartında multimetreyle ölçüm yapan teknisyen; yanında takım çantası ve alet panosu', { sizes: '(min-width: 1100px) 480px, (min-width: 900px) 42vw, 92vw', cls: 'olcum__img' })}
        <span class="olcum__rozet">${icon('gauge', 'ico ico--sm')}Uzman teknisyen</span>
        <figcaption class="olcum__credit">Temsilî görsel</figcaption>
      </figure>
      <div class="olcum__metin">
        <h2 id="olcum-baslik">Kapınıza işini bilen usta, eksiksiz takımıyla gelir</h2>
        <p class="olcum__giris">Teknisyenimiz her gün farklı marka ve modelde kombiyle çalışır; belirtiyi dinler, sorunun nereden geldiğini bilir. Takım çantası yanındadır, iş yarıda kalmaz. Ne yapılacağını ve ücretini başlamadan söyler; işi bitirince kombiyi sizin önünüzde çalıştırır, evinizi temiz bırakır.</p>
        <ol class="olcum__adimlar">
          <li><span class="olcum__no" aria-hidden="true">1</span><strong>Dinler ve inceler</strong><span>Kombi ve tesisat baştan sona kontrol edilir.</span></li>
          <li><span class="olcum__no" aria-hidden="true">2</span><strong>Söyler</strong><span>Sorun ve ücret işlemden önce bildirilir; karar sizindir.</span></li>
          <li><span class="olcum__no" aria-hidden="true">3</span><strong>Teslim eder</strong><span>Kombi sizin önünüzde çalıştırılıp denenir.</span></li>
        </ol>
        ${ikili({ loc: 'olcum' })}
      </div>
    </div>
  </div>
</section>

${factsBand()}

${section({
  id: 'neden-biz',
  title: 'Neden Kombi 7/24 Ankara?',
  body: html`<div class="why">
    <div class="why__text">
      <p class="why__lead">Kombi servisinde güven, ne yapıldığını ve neden yapıldığını bilmekle başlar. Çalışma şeklimizi dört ilkeyle özetliyoruz.</p>
      <ul class="principles">
        <li>${icon('gauge', 'ico ico--lg')}<div><h3>Önce teşhis, sonra işlem</h3><p>Kombi çalıştırılarak kontrol edilir; arızanın nedeni bulunmadan parça değişimine gidilmez.</p></div></li>
        <li>${icon('shield', 'ico ico--lg')}<div><h3>Ücret önceden, onay sizden</h3><p>Yapılacak işlem ve ücret işlemden önce paylaşılır. Onayınız olmadan parça değiştirilmez.</p></div></li>
        <li>${icon('check', 'ico ico--lg')}<div><h3>Test ederek teslim</h3><p>İşlem sonrası kombi ısıtma ve sıcak su modlarında çalıştırılır, basınç ve bağlantılar kontrol edilir.</p></div></li>
        <li>${icon('clock', 'ico ico--lg')}<div><h3>7/24 servis talebi</h3><p>WhatsApp’tan arayın veya yazın ya da online servis kaydı oluşturun.</p></div></li>
      </ul>
      <div class="why__cta">
        <p><strong>Kombinizde ne olduğunu anlatın.</strong> Olası nedenleri telefonda konuşalım; yapılacak işlemi ve ücreti cihazı gördükten sonra, işlemden önce söyleyelim.</p>
        ${ikili({ loc: 'neden-biz' })}
      </div>
    </div>
    <figure class="mosaic">
      <figcaption class="mosaic__tag">${icon('check', 'ico ico--sm')}Sahadan gerçek kareler</figcaption>
      <ul class="mosaic__grid">
        <li class="mosaic__a">${img('saha-kontrol', 'Ön kapağı açılmış kombide elektronik ve hidrolik bölüm kontrolü', { sizes: '(min-width: 1000px) 300px, 46vw' })}</li>
        <li class="mosaic__b">${img('saha-fan', SAHA['saha-fan'][0], { sizes: '(min-width: 1000px) 220px, 46vw' })}</li>
        <li class="mosaic__c">${img('saha-anakart', SAHA['saha-anakart'][0], { sizes: '(min-width: 1000px) 220px, 46vw' })}</li>
        <li class="mosaic__d">${img('saha-petek', 'Evde makineli petek temizliği yapan Kombi 7/24 Ankara teknisyeni', { sizes: '(min-width: 1000px) 520px, 92vw' })}</li>
      </ul>
      <p class="mosaic__note">Kombi 7/24 Ankara’nın gerçek servis fotoğrafları; yalnızca ışık, renk ve netlik iyileştirmesi yapılmıştır.</p>
      ${tumKareler()}
    </figure>
  </div>`,
})}

<section class="section section--alt price" id="ucret" aria-labelledby="ucret-baslik">
  <div class="wrap price__grid">
    <div class="price__text">
      <p class="eyebrow">Fiyat teklifi</p>
      <h2 id="ucret-baslik">Fiyat teklifini WhatsApp’tan alın</h2>
      <p class="price__lead">${icon('shield', 'ico')}<span><strong>Ücret kombi görüldükten ve arıza tespiti yapıldıktan sonra, işlemden önce bildirilir.</strong> Onayınız olmadan işlem yapılmaz, parça değiştirilmez. Servis ücreti, adrese geliş ve arıza tespiti için alınan ziyaret ücretidir.</span></p>
      <p class="muted">Telefonda tek bir rakam söylemek yerine kombinizin bilgilerine göre teklif veriyoruz. Teklifi belirleyen başlıca etkenler:</p>
      <ul class="price__factors">${PRICE_FACTORS.map(([t, d]) => html`<li>${icon('check', 'ico')}<span><strong>${t}.</strong> ${d}</span></li>`)}</ul>
      <div class="cta-row">
        <a class="btn btn--wa" href="${waHref(PRICE_MSG)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="ucret">${icon('whatsapp')}<span>WhatsApp’tan teklif iste</span></a>
        <a class="btn btn--outline" href="${UCRET_YOLU}#hizmetler">${icon('book')}<span>Hizmetler ve parçalar</span></a>
      </div>
    </div>
    <div class="ucret price__calc" aria-labelledby="ucret-adim1">
      <h3 class="ucret__baslik" id="ucret-adim1"><span class="ucret__no">${icon('whatsapp', 'ico ico--sm')}</span>Hangi hizmet için teklif istiyorsunuz?</h3>
      <ul class="ucret__secenekler price__secim">${HIZMETLER.map((h) => html`<li><a class="ucret__kart" href="${UCRET_YOLU}?hizmet=${h.id}" data-track="ucret_click" data-loc="ucret-${h.id}"><span class="ucret__kart-ic"><span class="ucret__ikon">${icon(h.ikon, 'ico')}</span><span class="ucret__kart-metin"><strong>${h.ad}</strong><small>${h.alt}</small></span></span></a></li>`)}</ul>
      <p class="price__calc-not">${icon('whatsapp', 'ico ico--sm')}Seçiminizle teklif formu açılır; markanızı, ilçenizi ve notunuzu yazarsınız. Talebiniz WhatsApp’ta açılır; size kabataslak bir ücret tahmini iletiriz.</p>
    </div>
  </div>
</section>

<section class="section section--form talep" id="servis-kaydi" aria-labelledby="talep-baslik">
  <span id="kayit" class="anchor-alias" aria-hidden="true"></span><span id="servis-talebi" class="anchor-alias" aria-hidden="true"></span>
  <div class="wrap">
    <div class="talep__head">
      <p class="live-pill"><span class="live-dot" aria-hidden="true"></span>Çevrim içi · talepler 7/24 alınır</p>
      <h2 id="talep-baslik" class="talep__title">7/24 KOMBİ SERVİS TALEBİ</h2>
      <p class="talep__lead">Gece ya da gündüz, size uygun yolu seçin. Talebinizi aldıktan sonra sizi arar, arızayı dinler ve ziyaret zamanını birlikte planlarız.</p>
    </div>
    <ol class="talep__ways">
      <li class="talep__way">
        <span class="talep__num" aria-hidden="true">1</span>
        <h3>WhatsApp’tan arayın</h3>
        <p>Sohbet açılınca telefon simgesine dokunun; arızayı anlatın, hangi kontrolleri yapabileceğinizi birlikte bakalım.</p>
        ${callBtn({ cls: 'btn btn--ember btn--block', loc: 'talep247' })}
      </li>
      <li class="talep__way">
        <span class="talep__num" aria-hidden="true">2</span>
        <h3>WhatsApp’tan yazın</h3>
        <p>Ekrandaki kodun ya da kombinin fotoğrafını gönderin, hazırlıklı gelelim.</p>
        ${waBtn({ cls: 'btn btn--wa btn--block', label: 'WHATSAPP’TAN ULAŞ', loc: 'talep247', msg: 'Merhaba, Kombi 7/24 Ankara. 7/24 kombi servis talebi oluşturmak istiyorum.' })}
      </li>
      <li class="talep__way">
        <span class="talep__num" aria-hidden="true">3</span>
        <h3>Servis kaydı açın</h3>
        <p>Aşağıdaki formu yaklaşık 1 dakikada doldurun; talep WhatsApp mesajı olarak hazırlanır.</p>
        <a class="btn btn--navy btn--block" href="#servis-formu" data-track="form_cta_click" data-loc="talep247">${icon('form')}<span>SERVİS KAYDI OLUŞTUR</span></a>
      </li>
    </ol>
    <div class="form-layout talep__form">
      <div class="form-layout__aside">
        <h3 class="form-layout__title">Arama yapmadan servis kaydı</h3>
        <p>Formu doldurup “WhatsApp ile Gönder” düğmesine dokunun. Talebiniz hazır bir mesaj olarak WhatsApp’ta açılır; mesajı göndermeniz yeterli.</p>
        <ul class="aside-points">
          <li>${icon('check')}Yaklaşık 1 dakikada doldurulur</li>
          <li>${icon('check')}Hata kodunu veya fotoğrafı eklerseniz hazırlıklı geliriz</li>
          <li>${icon('check')}Ücret kombi görüldükten ve arıza tespiti yapıldıktan sonra, işlemden önce bildirilir</li>
          <li>${icon('check')}Bilgileriniz sitemizde saklanmaz</li>
        </ul>
        <figure class="form-layout__art">${sahneImg('sayfa-servis-kaydi')}</figure>
      </div>
      ${serviceForm({ id: 'servis-formu', title: 'Servis Kaydı Aç' })}
    </div>
  </div>
</section>

${section({
  id: 'bolgeler',
  cls: 'section--alt',
  title: 'Ankara hizmet bölgeleri',
  intro: 'Merkezimiz Keçiören Osmangazi’de. Aşağıdaki 9 ilçenin tüm mahallelerinde kombi bakım, onarım, revizyon ve petek temizliği hizmeti veriyoruz.',
  body: html`<div class="areas"><div class="areas__side">${serviceAreaMap({ compact: true })}${mahalleFinder()}</div>${districtGrid()}</div>${mahalleDizini()}`,
})}

<section class="section kbshow" aria-labelledby="bilgi-baslik">
  <div class="wrap kbshow__grid">
    <div class="kbshow__text">
      <p class="eyebrow">Kombi Teknik Bilgi Merkezi</p>
      <h2 id="bilgi-baslik">Kombinizi tanıyın, sorunu doğru anlatın</h2>
      <p class="section__intro">Kombinin nasıl çalıştığını, 30 parçanın görevini, ve 30 arızanın olası nedenlerini sade Türkçe ile anlattık. Her sayfada güvenle yapabileceğiniz kontroller ve kaynaklar yer alır.</p>
      ${kbSearchBox({ id: 'ana-ara' })}
      <ul class="kbshow__cats">${kb.categories.map((c) => html`<li><a href="${c.path}">${icon(c.icon)}<span>${esc(c.name)}</span><em>${c.count}</em></a></li>`)}</ul>
    </div>
    <figure class="kbshow__fig">
      <img src="/images/sema/genel-numarali.svg" width="400" height="650" alt="Duvar tipi kombinin numaralı şematik kesit görünümü" loading="lazy" decoding="async">
      <figcaption>Özgün kesit şeması · <a href="/kombi-teknik-bilgi-merkezi/#kesit">parçaları inceleyin</a></figcaption>
    </figure>
  </div>
</section>

${latest.length ? section({
  id: 'blog',
  cls: 'section--alt',
  title: 'Kombi rehberi: son yazılar',
  intro: 'Mevsimsel bakım, enerji tasarrufu ve karar destek rehberleri.',
  body: html`<ul class="posts posts--3 posts--kaydir">${latest.map((p) => postCard(p))}</ul><p class="center-link"><a class="link-strong" href="/blog/">Tüm yazılar${icon('chev-r', 'ico ico--sm')}</a></p>`,
}) : ''}

${section({
  id: 'sss',
  title: 'Sıkça sorulan sorular',
  intro: 'Kombi arızası, bakım ve servis süreciyle ilgili en çok merak edilenler.',
  body: html`<div class="faqhome">
    <div class="faqhome__list">${faqList(homeFaq)}<p class="center-link"><a class="link-strong" href="/sss/">Tüm soruları görün${icon('chev-r', 'ico ico--sm')}</a></p></div>
    <aside class="faqhome__ask" aria-labelledby="sss-sor">
      <span class="faqhome__art" aria-hidden="true">${sahneImg('sayfa-iletisim', { alt: '', cls: 'faqhome__img' })}</span>
      <div class="faqhome__body">
        <h3 id="sss-sor">Sorunuz burada yok mu?</h3>
        <p>Kombinizin markasını, belirtiyi ve varsa ekrandaki kodu iletin; size dönüş yapalım. Talepler 7 gün 24 saat alınır.</p>
        <div class="faqhome__ctas">${ikili({ loc: 'sss-yan', msg: 'Merhaba, Kombi 7/24 Ankara. Kombimle ilgili bir sorum var: ' })}</div>
      </div>
    </aside>
  </div>`,
})}

${selfCheck()}
${googleMapsSection()}
${finalCta({ formHref: '#kayit' })}`;

  return page({
    path: '/',
    title: 'Ankara Kombi Servisi | Bakım ve Onarım | Kombi 7/24 Ankara',
    description: 'Ankara kombi servisi: kombi bakım, onarım, revizyon, anakart tamiri ve petek temizliği. 9 ilçede profesyonel teknik servis; 7/24 servis kaydı ve WhatsApp.',
    body,
    schema: [faqSchema(homeFaq)],
    bodyClass: 'is-home',
    pageType: 'home',
    preload: '',
  });
}

// ---------------------------------------------------------------------------
// HİZMETLER
// /hizmetler/: bakım, arıza tespiti ve tamir, revizyon, petek temizliği karşılaştırması.
// Masaüstünde tablo, telefonda hizmet başına kart (aynı işaretleme, CSS ile).
const KARSILASTIRMA = [
  { ad: 'Kombi bakımı', ikon: 'wrench', yol: '/hizmetler/kombi-bakimi/', teklif: 'bakim',
    ne: 'Her yıl, ısıtma sezonundan önce; kombi sorunsuz çalışırken de.',
    yapilan: 'Yanma odası, brülör, fan, elektrot ve emniyet kontrolleri; temizlik ve ayarlar.',
    amac: 'Arızayı önlemek; güvenli ve verimli çalışma.' },
  { ad: 'Arıza tespiti ve tamir', ikon: 'gear', yol: '/hizmetler/kombi-tamirati/', teklif: 'servis',
    ne: 'Kombi çalışmıyor, hata kodu veriyor, su akıtıyor ya da ses yapıyorsa.',
    yapilan: 'Arıza yerinde tespit edilir, ücret bildirilir; onayınızla onarım veya parça değişimi.',
    amac: 'Mevcut arızayı gidermek.' },
  { ad: 'Kombi revizyonu', ikon: 'cycle', yol: '/hizmetler/kombi-revizyonu/', teklif: 'revizyon',
    ne: 'Yaşı ilerlemiş, sık arıza yapan ya da uzun süre bakımsız kalmış kombilerde.',
    yapilan: 'Aşınan parçalar kontrol edilir, yenilenecekler belirlenip size açıklanır; onayınızla yenileme ve çalışma testleri.',
    amac: 'Kombinin ömrünü uzatmak, sık arızanın önüne geçmek.' },
  { ad: 'Petek temizliği', ikon: 'radiator', yol: '/hizmetler/petek-temizligi/', teklif: 'petek',
    ne: 'Petekler geç ısınıyor, altları soğuk kalıyor ya da tesisat suyu kirliyse.',
    yapilan: 'Tesisattaki tortu ve çamur uygun ekipmanla temizlenir.',
    amac: 'Peteklerin eşit ve hızlı ısınması.' },
];
const hizmetKarsilastirma = () => html`<div class="kars" role="table" aria-label="Hizmet karşılaştırması">
  <div class="kars__satir kars__satir--bas" role="row"><span role="columnheader" class="kars__bos"></span>${['Ne zaman?', 'Ne yapılır?', 'Amaç', ''].map((t) => html`<span role="columnheader">${t}</span>`)}</div>
  ${KARSILASTIRMA.map((h) => html`<div class="kars__satir" role="row">
    <a class="kars__ad" role="rowheader" href="${h.yol}"><span class="kars__ikon">${icon(h.ikon)}</span><strong>${esc(h.ad)}</strong></a>
    <p role="cell"><span class="kars__etiket">Ne zaman?</span>${esc(h.ne)}</p>
    <p role="cell"><span class="kars__etiket">Ne yapılır?</span>${esc(h.yapilan)}</p>
    <p role="cell"><span class="kars__etiket">Amaç</span>${esc(h.amac)}</p>
    <p role="cell" class="kars__eylem"><a class="link-strong" href="${UCRET_YOLU}?hizmet=${h.teklif}">${icon('tag', 'ico ico--sm')}Fiyat teklifi al</a></p>
  </div>`)}
</div>
<p class="kars__not">${icon('info', 'ico ico--sm')}Kış öncesinde bakım ve petek temizliği aynı ziyarette yapılabilir. <a href="${UCRET_YOLU}?hizmet=bakim-petek">İkisi için birlikte teklif alın</a>.</p>`;

export function servicesHub() {
  const crumbs = [HOME, { name: 'Kombi Servisi', path: '/hizmetler/' }];
  const group = (title, intro, list, layout) => section({
    title,
    intro,
    headingLevel: 2,
    headId: 'g-' + list[0].slug,
    body: layout === 'cards' ? html`<div class="features">${list.map((s) => featureCard(s))}</div>` : html`<ul class="service-rows">${list.map(
      (s) => html`<li><a class="service-row" href="/hizmetler/${s.slug}/"><span class="service-row__icon">${icon(s.icon, 'ico ico--lg')}</span><span><strong>${s.name}</strong><span>${s.short}</span></span>${icon('chev-r', 'ico')}</a></li>`
    )}</ul>`,
  });
  const body = html`${pageHero({
    crumbs,
    h1: 'Ankara Kombi Servisi Hizmetleri',
    lead: 'Kombinizle ilgili ihtiyacınızı aşağıdan seçin. Her hizmet sayfasında belirtileri, servis sürecini ve sık sorulan soruları bulabilirsiniz.',
    media: html`<figure class="phero__fig phero__fig--sahne">${sahneImg('sayfa-hizmetler', { loading: 'eager', priority: true })}</figure>`,
    ctas: ctaTrio({ loc: 'hizmetler-hero' }),
  })}
  ${group('Ana hizmetler', '', byGroup('ana'), 'cards')}
  ${section({ title: 'Hangi hizmete ihtiyacınız var?', headId: 'karsilastirma', intro: 'Dört hizmet birbirine karıştırılabiliyor. Ne zaman gerektiğine ve ne yapıldığına bakarak seçin; emin değilseniz kombinizi tarif edin, birlikte karar verelim.', body: hizmetKarsilastirma() })}
  ${section({ cls: 'section--alt', title: 'Hizmet sürecimiz', headId: 'surec', intro: 'Servis talebinden teslime kadar süreç dört adımda ilerler.', body: processSteps() })}
  ${section({ title: 'Hizmet verdiğimiz markalar', headId: 'markalar', body: brandLogoRow() })}
  ${section({ cls: 'section--alt', title: 'Hizmet bölgelerimiz', headId: 'bolgeler', intro: 'Keçiören Osmangazi’deki merkezimizden Ankara’nın 9 ilçesine hizmet veriyoruz.', body: html`${districtGrid({ headingLevel: 3 })}${mahalleDizini()}` })}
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
        <button type="button" class="btn btn--navy" data-hatirlat-ics>${icon('calendar', 'ico')}<span>Takvime ekle</span></button>
        <a class="btn btn--outline" href="https://calendar.google.com/calendar/render" target="_blank" rel="noopener" data-hatirlat-google>${icon('calendar', 'ico')}<span>Google Takvim</span></a>
        <a class="btn btn--outline" href="/servis-kaydi/?hizmet=${encodeURIComponent('Kombi Yıllık Bakımı')}" data-hatirlat-randevu hidden>${icon('wrench', 'ico')}<span>Bakım randevusu iste</span></a>
      </div>
      <p class="hatirlat__not">“Takvime ekle” düğmesi bir takvim dosyası indirir; iPhone, Android ve Outlook takvimleri bu dosyayı açar. Bakımı ısıtma sezonu başlamadan, eylül–ekim aylarında yaptırmak randevu bulmayı kolaylaştırır.</p>
    </div>
  </section>`;
}


// İç sayfalarda çalışma ilkeleri bandı (doğrulanabilir ilkeler; vaat değil, işleyiş)
const ilkeBandi = (loc) => html`<section class="ilkeband" aria-labelledby="ilke-${loc}">
  <div class="wrap">
    <div class="ilkeband__bas"><h2 id="ilke-${loc}">Kombinize nasıl yaklaşıyoruz?</h2><p>Her serviste aynı dört kural geçerli. Ne yapılacağını ve ücretini işlemden önce bilirsiniz.</p></div>
    <ol class="ilkeband__l">
      <li><span class="ilkeband__ico">${icon('gauge', 'ico ico--lg')}</span><h3>Önce teşhis</h3><p>Kombi çalıştırılarak kontrol edilir; neden bulunmadan parça değişmez.</p></li>
      <li><span class="ilkeband__ico">${icon('shield', 'ico ico--lg')}</span><h3>Ücret önceden</h3><p>İşlem ve ücret işlemden önce söylenir; onay vermezseniz işlem yapılmaz.</p></li>
      <li><span class="ilkeband__ico">${icon('check', 'ico ico--lg')}</span><h3>Test ederek teslim</h3><p>Isıtma ve sıcak su çalıştırılır; basınç ve bağlantılar kontrol edilir.</p></li>
      <li><span class="ilkeband__ico">${icon('clock', 'ico ico--lg')}</span><h3>7/24 talep</h3><p>Gece ya da gündüz WhatsApp’tan arayın, yazın veya servis kaydı açın.</p></li>
    </ol>
    <div class="ilkeband__cta">${ikili({ loc: `ilke-${loc}` })}</div>
  </div>
</section>`;

export function servicePage(s) {
  const path = `/hizmetler/${s.slug}/`;
  const crumbs = [HOME, { name: 'Kombi Servisi', path: '/hizmetler/' }, { name: s.name, path }];
  const formHref = `/servis-kaydi/?hizmet=${encodeURIComponent(s.formValue)}`;
  const waMsg = s.wa || waServiceMsg(s.name);
  const ust = s.ustGorsel || s.image;
  const ustAlt = s.ustGorsel ? s.ustAlt : s.imageAlt;
  const credit = creditByImage[ust];
  const media = ust
    ? html`<figure class="phero__fig${ust.startsWith('saha-') ? ` phero__fig--gercek phero__fig--${ust}` : ''}">${img(ust, ustAlt, { loading: 'eager', sizes: '(min-width: 1000px) 480px, 92vw' })}${ust.startsWith('saha-') ? gercekRozet() : ''}${credit ? html`<figcaption class="credit">Fotoğraf: ${esc(credit.creator)} · <a href="/gorsel-kaynaklari/#${ust}">${esc(credit.license)}</a></figcaption>` : ust.startsWith('ai-') ? html`<figcaption class="credit">Temsilî görsel · <a href="/gorsel-kaynaklari/#${ust}">Görsel kaynakları</a></figcaption>` : ''}</figure>`
    : html`<div class="illus-tile illus-tile--hero">${illustrations[s.illus]()}</div>`;
  const toc = s.sections.map((sec, i) => ({ id: `b${i + 1}`, text: sec.h2 }));
  const related = s.related.map((r) => serviceBySlug[r]);

  const body = html`${pageHero({
    crumbs,
    h1: s.h1,
    lead: s.lead,
    media,
    ctas: html`${ctaTrio({ loc: 'hizmet-hero', waMsg, formHref })}${UCRET_HIZMET[s.slug] ? html`<p class="hero__ucret"><a class="link-strong" href="${UCRET_YOLU}?hizmet=${UCRET_HIZMET[s.slug]}" data-track="ucret_click" data-loc="hizmet-hero">${icon('tag', 'ico ico--sm')}Bu hizmet için fiyat teklifi alın${icon('chev-r', 'ico ico--sm')}</a></p>` : ''}`,
  })}
${kombi3dHizmet(s.slug)}
<div class="wrap content-grid">
  <article class="prose">
    <nav class="toc" aria-label="Bu sayfada"><p class="toc__title">Bu sayfada</p><ol>${toc.map((t) => html`<li><a href="#${t.id}">${t.text}</a></li>`)}<li><a href="#sss">Sık sorulan sorular</a></li></ol></nav>
    ${s.sections.map((sec, i) => html`<section aria-labelledby="b${i + 1}"><h2 id="b${i + 1}">${sec.h2}</h2>${i === Math.min(SAHNE_BOLUM[s.slug] ?? -1, s.sections.length - 1) ? sahneFig(`hizmet-${s.slug}`, { cls: 'sahne-fig--wide' }) : ''}${sec.html}</section>`)}
    ${s.image && s.illus ? html`<div class="illus-inline">${illustrations[s.illus]()}</div>` : ''}
    ${s.slug === 'kombi-bakimi' ? bakimHatirlatici() : ''}
    ${sahaSeridi(s.slug)}
    <section aria-labelledby="sss"><h2 id="sss">Sık sorulan sorular</h2>${faqList(s.faq, { idPrefix: 's' })}</section>
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'hizmet-yan' })}</div>
</div>
${section({
  cls: 'section--alt',
  title: 'Hizmet sürecimiz',
  headId: 'surec',
  intro: 'Servis talebinden teslime kadar süreç dört adımda ilerler.',
  body: processSteps(),
})}
${section({
  title: 'İlgili hizmetler',
  headId: 'ilgili',
  body: html`<ul class="service-rows service-rows--3">${related.map(
    (r) => html`<li><a class="service-row" href="/hizmetler/${r.slug}/"><span class="service-row__icon">${icon(r.icon, 'ico ico--lg')}</span><span><strong>${r.name}</strong><span>${r.short}</span></span>${icon('chev-r', 'ico')}</a></li>`
  )}</ul>`,
})}
${ilkeBandi('hizmet')}
${section({
  cls: 'section--alt',
  title: `${s.name}: hizmet verdiğimiz markalar`,
  headId: 'markalar',
  body: brandLogoRow(),
})}
${section({
  title: `${s.name} hizmet bölgeleri`,
  headId: 'bolgeler-baslik',
  intro: 'Bu hizmeti aşağıdaki ilçelerin tamamında veriyoruz.',
  body: chipLinks(orderedDistricts.map((d) => ({ href: `/bolgeler/${d.path}/`, text: `${d.name}`, icon: 'pin' }))),
})}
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
export function districtsHub() {
  const crumbs = [HOME, { name: 'Hizmet Bölgeleri', path: '/bolgeler/' }];
  const body = html`${pageHero({
    crumbs,
    h1: 'Ankara Kombi Servisi Hizmet Bölgeleri',
    lead: 'Keçiören Osmangazi’deki merkezimizden Ankara’nın 9 ilçesine kombi arıza, bakım ve petek temizliği hizmeti veriyoruz. İlçenizi seçerek bölgeye özel bilgileri görebilirsiniz.',
    ctas: ctaTrio({ loc: 'bolgeler-hero' }),
  })}
  ${section({ title: 'Hizmet bölgesi haritası', headId: 'harita', intro: 'İlçenizin üzerine dokunun; o ilçenin semtleri, mahalleleri ve servis bilgileri açılır.', body: serviceAreaMap() })}
  ${section({ cls: 'section--alt', title: 'İlçenizi seçin', headId: 'ilce-sec', body: districtGrid({ headingLevel: 3 }) })}
  ${section({ title: 'Semtinizi seçin', headId: 'semtler', intro: 'Semtinize özel konut dokusu, sık istenen işler ve ipuçları için semt sayfanızı açın.', body: html`<div class="semt-dizin">${orderedDistricts.filter((d) => semtlerIlce(d.slug).length).map((d) => html`<div class="semt-dizin__grp"><h3><a href="/bolgeler/${d.path}/">${d.name}</a></h3>${semtBaglantilari(d.slug, { kisa: true })}</div>`)}</div>` })}
  ${section({ title: 'Mahallenizi seçin', headId: 'mahalleler', intro: 'Ankara’daki 9 ilçemizin bütün mahalleleri aşağıda. Mahallenize dokunduğunuzda servis kaydı formu ilçe ve mahalle bilgisi dolu olarak açılır.', body: mahalleDizini({ headingLevel: 3 }) })}
  ${section({
    title: 'Listede olmayan bir bölgedeyseniz',
    headId: 'diger-bolge',
    body: html`<p class="narrow">Şu anda yukarıdaki 9 ilçede düzenli hizmet veriyoruz. Farklı bir ilçedeyseniz telefonla ya da WhatsApp üzerinden sorabilirsiniz; uygunluk durumunu size açıkça bildiririz.</p>`,
  })}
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
  const others = orderedDistricts.filter((x) => x.slug !== d.slug);
  const body = html`${pageHero({
    crumbs,
    h1: `${d.name} Kombi Servisi`,
    lead: d.intro,
    ctas: ctaTrio({ loc: 'ilce-hero', waMsg, formHref }),
    media: serviceAreaMap({ active: d.slug, compact: true, eager: true }),
    extra: html`<p class="phero__areas">${icon('pin', 'ico ico--sm')}<span>${d.neighborhoods.join(' · ')}</span></p>`,
  })}
<div class="wrap content-grid">
  <article class="prose">
    <h2>${d.locative} kombi servisi</h2>
    ${sahneFig(`ilce-${d.slug}`)}
    ${d.local.map((p) => html`<p>${p}</p>`)}
    ${semtler[d.slug] ? html`<h2>Semt semt ${d.name}</h2>
    ${semtler[d.slug].map((x) => html`<h3>${x.ad}</h3><p>${x.metin}</p>`)}` : ''}
    <h2>${d.locative} verdiğimiz hizmetler</h2>
    <ul class="service-rows service-rows--compact">${services.map(
      (s) => html`<li><a class="service-row" href="/hizmetler/${s.slug}/"><span class="service-row__icon">${icon(s.icon)}</span><span><strong>${s.name}</strong></span>${icon('chev-r', 'ico')}</a></li>`
    )}</ul>
    <h2>Servis kaydında belirtmeniz gerekenler</h2>
    <ul class="checklist">
      <li>Mahalleniz ve size uygun saat aralığı</li>
      <li>Kombinizin markası ve varsa modeli</li>
      <li>Yaşadığınız sorun ve ekrandaki hata kodu</li>
    </ul>
    <h2 id="sss">${d.name} kombi servisi hakkında sorular</h2>
    ${faqList(d.faq, { idPrefix: 'i' })}
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'ilce-yan' })}</div>
</div>
${ilkeBandi('ilce')}
${section({
  cls: 'section--alt',
  title: `${d.locative} hizmet verdiğimiz markalar`,
  headId: 'markalar',
  body: brandLogoRow(),
})}
${semtlerIlce(d.slug).length ? section({
  title: `${d.name} semt sayfaları`,
  headId: 'semtler',
  intro: `${ilceIlgi[d.slug] || d.name} semtlerine özel bilgiler, sık istenen işler ve ipuçları için semtinizi seçin.`,
  body: semtBaglantilari(d.slug),
}) : ''}
${mahalleler[d.slug] ? section({
  title: `${d.name} mahalleleri`,
  headId: 'mahalleler',
  intro: `${ilceIlgi[d.slug] || d.name} ${mahalleSayisi(d.slug)} mahallesinin tamamında kombi bakım ve onarım hizmeti veriyoruz. Mahallenizi seçin; servis kaydı formu ilçe ve mahalle bilgisi dolu olarak açılır.`,
  body: html`<div class="mahalle" data-mahalle>
    <label class="mahalle__search">${icon('search', 'ico ico--sm')}<span class="sr-only">Mahalle ara</span><input type="search" placeholder="Mahallenizi yazın (ör. ${esc(mahalleler[d.slug].gruplar[0].liste[0])})" autocomplete="off" data-mahalle-input></label>
    ${mahalleler[d.slug].gruplar.filter((g) => g.liste.length).map((g) => html`<div class="mahalle__grp">${mahalleler[d.slug].gruplar.length > 1 ? html`<h3>${esc(g.ad)}</h3>` : ''}<ul class="mahalle__list">${g.liste.map((m) => html`<li><a href="/servis-kaydi/?ilce=${encodeURIComponent(d.name)}&amp;mahalle=${encodeURIComponent(m)}">${esc(m)}</a></li>`)}</ul></div>`)}
    <p class="mahalle__empty" hidden data-mahalle-empty>Bu adla bir mahalle bulamadık. Mahallenizi servis kaydında yazabilir ya da bizi arayabilirsiniz.</p>
    <p class="mahalle__src">Mahalle listesi Türkçe Vikipedi’deki ilçe maddelerinden derlenmiştir; resmî ve güncel liste için e-Devlet adres bilgileri esas alınır.</p>
  </div>`,
}) : ''}
${section({
  cls: 'section--alt',
  title: 'Diğer hizmet bölgelerimiz',
  headId: 'diger-ilceler',
  body: chipLinks(others.map((o) => ({ href: `/bolgeler/${o.path}/`, text: `${o.name} Kombi Servisi`, icon: 'pin' }))),
})}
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
    crumbs,
    h1: about.h1,
    lead: about.lead,
    media: html`<figure class="phero__fig">${img('ai-ekip-teknisyen-tam', 'Kapağı açık kombinin kontrol kartında multimetreyle ölçüm yapan Kombi 7/24 Ankara teknisyeni', { loading: 'eager', sizes: '(min-width: 1000px) 520px, 92vw' })}<figcaption class="credit">Temsilî görsel</figcaption></figure>`,
    ctas: ctaTrio({ loc: 'hakkimizda-hero' }),
  })}
<div class="wrap content-grid content-grid--wide">
  <article class="prose">
    <h2>Ne yapıyoruz?</h2>
    <p>Kombi 7/24 Ankara; kombi arıza tespiti ve tamiri, periyodik bakım, makineli petek temizliği, kombi revizyonu ve parça değişimi hizmetleri veren profesyonel bir kombi teknik servisidir. Çalışma alanımız yalnızca kombi ve ısıtma sistemleridir.</p>
    <p>Adresimiz Keçiören Osmangazi Mahallesi’ndedir. Çankaya, Keçiören, Yenimahalle, Etimesgut, Mamak, Sincan, Altındağ, Pursaklar ve Gölbaşı ilçelerinde hizmet veriyoruz.</p>
    <h2>Nasıl çalışırız?</h2>
    ${sahneFig('sayfa-hakkimizda', { cap: 'Keçiören’deki merkezimizden 9 ilçeye: teknisyen, servis aracı ve alet çantası' })}
    <ul class="checklist">
      <li>Arızanın nedenini bulmadan parça değişimine gitmeyiz.</li>
      <li>Yapılacak işlemi ve ücreti işlemden önce paylaşır, onayınızı alırız.</li>
      <li>Gereksiz işlem önermeyiz; revizyon ya da onarımın mantıklı olmadığı durumda bunu açıkça söyleriz.</li>
      <li>İşi bitirdiğimizde kombiyi ısıtma ve sıcak su modlarında test ederek teslim ederiz.</li>
      <li>Servis taleplerini 7 gün 24 saat telefon, WhatsApp ve internet sitemiz üzerinden alırız.</li>
    </ul>
    <h2>Bağımsız servis bildirimi</h2>
    <p>Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko başta olmak üzere farklı marka kombilere hizmet veriyoruz. Bu markaların yetkili servisi değiliz; marka adları yalnızca hizmet verdiğimiz cihazları belirtmek için kullanılır. Garanti süresi devam eden cihazlarda garanti şartlarını kontrol etmenizi öneririz.</p>
  </article>
  <div class="content-grid__side">${sideCard({ loc: 'hakkimizda-yan' })}</div>
</div>
${section({ cls: 'section--alt', title: 'Sahadan gerçek kareler', headId: 'saha', body: html`<div class="gallery">
  <figure>${img('saha-kontrol', 'Ön kapağı açık kombinin iç aksamında kontrol', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>İç aksam kontrolü</figcaption></figure>
  <figure>${img('saha-bakim', 'Bakım için açılmış kombinin fan ve brülör bölümü', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>Periyodik bakım</figcaption></figure>
  <figure>${img('saha-ariza', 'Yanma odası ve eşanjör', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>Yanma odası ve eşanjör</figcaption></figure>
  <figure>${img('saha-revizyon', 'Fan ve yanma grubu', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>Fan ve yanma grubu</figcaption></figure>
  ${['saha-fan', 'saha-anakart', 'saha-panel', 'saha-petek'].map((n) => html`<figure>${img(n, SAHA[n][0], { sizes: '(min-width: 900px) 380px, 45vw' })}<figcaption>${SAHA[n][1]}</figcaption></figure>`)}
</div>
<p class="gallery__not">${icon('camera', 'ico ico--sm')}Gerçek servis fotoğraflarımız. Yalnızca ışık, renk ve netlik iyileştirmesi yapılmıştır; içerikleri değiştirilmemiştir.</p>
${tumKareler()}` })}
${factsBand()}
${section({ title: 'Hizmet bölgemiz', headId: 'bolge', intro: 'Keçiören Osmangazi’deki merkezimizden Ankara’nın 9 ilçesine hizmet veriyoruz. İlçenize dokunarak o bölgenin sayfasını açabilirsiniz.', body: serviceAreaMap() })}
${section({ cls: 'section--alt', title: 'Hizmet verdiğimiz markalar', headId: 'markalar', body: brandLogoRow() })}
${googleMapsSection({ id: 'konumumuz' })}
${finalCta()}`;
  return page({ path: '/hakkimizda/', title: about.title, description: about.description, body, crumbs, pageType: 'about' });
}

export function sahaGaleriPage() {
  const crumbs = [HOME, { name: 'Sahadan gerçek kareler', path: SAHA_YOLU }];
  const body = html`${pageHero({
    crumbs,
    h1: 'Sahadan gerçek kareler',
    lead: 'Ekibimizin Ankara’daki servis işlerinde çektiği fotoğraflar. Kareler kırpılmadan, çekildiği oranda gösterilir; yalnızca ışık, renk ve netlik iyileştirmesi yapılmıştır. Büyütmek için fotoğrafa dokunun.',
    ctas: ctaTrio({ loc: 'saha-galeri-hero' }),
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
    crumbs,
    h1: 'İletişim',
    lead: 'Servis talepleri 7 gün 24 saat alınır. En hızlı yol WhatsApp’tır: arayabilir ya da yazabilirsiniz; dilerseniz online servis kaydı da oluşturabilirsiniz.',
    media: html`<figure class="phero__fig phero__fig--sahne">${sahneImg('sayfa-iletisim', { loading: 'eager', priority: true })}</figure>`,
  })}
<div class="wrap">
  <ul class="contact-cards">
    <li class="contact-card contact-card--ara">
      ${waIkon('ara', 'wa-ikon--xl')}
      <h2>WhatsApp’tan arayın</h2>
      <p class="contact-card__value"><a href="${waAraHref}" target="_blank" rel="noopener" data-track="whatsapp_call_click" data-loc="iletisim">${site.phone.display}</a></p>
      <p>Sohbet açılır; sağ üstteki telefon simgesine dokunarak sesli arayın. Servis talepleri ve acil arızalar için ${site.hours.label}.</p>
      ${callBtn({ cls: 'btn btn--navy btn--block', showNumber: false, loc: 'iletisim', kart: false })}
    </li>
    <li class="contact-card contact-card--wa">
      ${waIkon('yaz', 'wa-ikon--xl')}
      <h2>WhatsApp’tan yazın</h2>
      <p class="contact-card__value">${site.phone.display}</p>
      <p>Hata kodunun ya da kombinin fotoğrafını gönderebilirsiniz.</p>
      ${waBtn({ cls: 'btn btn--wa btn--block', label: 'WhatsApp’tan Yaz', loc: 'iletisim', kart: false })}
    </li>
    <li class="contact-card contact-card--form">
      ${icon('form', 'ico ico--xl')}
      <h2>Online servis kaydı</h2>
      <p class="contact-card__value">Yaklaşık 1 dakika</p>
      <p>Formu doldurun; talebiniz hazır bir WhatsApp mesajı olarak açılır, size dönüş yapalım.</p>
      ${formBtn({ cls: 'btn btn--ember btn--block', label: 'Servis Kaydı Oluştur', loc: 'iletisim' })}
    </li>
  </ul>
  <div class="location location--page">
    <div class="location__text">
      <h2 class="location__title">${icon('pin')}Adres</h2>
      <address>${site.address.street}<br>${site.address.postalCode} ${site.address.district} / ${site.address.city}</address>
      <p class="muted">Ekip sahada olabileceği için gelmeden önce WhatsApp’tan arayıp yazmanızı öneririz.</p>
      ${site.email ? html`<p>${icon('mail')} <a href="mailto:${site.email}">${site.email}</a></p>` : ''}
    </div>
    <div class="location__actions">
      <a class="btn btn--outline" href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('map')}<span>Google Haritalar’da aç</span></a>
      <a class="btn btn--outline" href="https://www.google.com/maps/dir/?api=1&amp;destination=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener">${icon('route')}<span>Yol tarifi al</span></a>
    </div>
  </div>
  <section class="contact-forms" aria-labelledby="iletisim-formu-baslik">
    <div class="form-card contact-form">
      <div class="form-card__head">
        <p class="pill">${icon('mail', 'ico ico--sm')}İletişim formu</p>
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
      <p class="muted">Keçiören merkezli olarak Ankara’nın 9 ilçesinde hizmet veriyoruz.</p>
      ${chipLinks(orderedDistricts.map((d) => ({ href: `/bolgeler/${d.path}/`, text: d.name, icon: 'pin' })))}
      <h2>Çalışma şekli</h2>
      <ul class="dotlist">
        <li>Servis talepleri ${site.hours.label} alınır; ziyaret zamanı birlikte belirlenir.</li>
        <li>Ücret bilgisi işlemden önce paylaşılır; onayınız olmadan parça değiştirilmez.</li>
        <li>Servis ücreti, adrese geliş ve arıza tespiti için alınan ziyaret ücretidir; tespitten sonra onarım kararı sizindir.</li>
        <li>Gaz kokusu gibi acil durumlarda önce 187 Doğal Gaz Acil hattını arayın.</li>
      </ul>
      ${site.social.length ? html`<h2>Sosyal medya</h2>
      <p class="muted">Instagram ve Facebook hesaplarımızdan da bize ulaşabilir, bizi takip edebilirsiniz.</p>
      ${socialLinks({ cls: 'social--cards', loc: 'iletisim', withHandle: true })}` : ''}
    </div>
    <div class="contact-map">${mapEmbed({ large: true })}<p class="gmaps__note">${icon('star', 'ico ico--sm')}Haritadaki işletme kartından Google puanımızı ve <a href="${site.mapsCidUrl}" target="_blank" rel="noopener">müşteri yorumlarını</a> görebilirsiniz.</p></div>
</section>
</div>
<section class="section section--form" id="servis-kaydi" aria-label="Servis kayıt formu">
  <span id="kayit" class="anchor-alias" aria-hidden="true"></span>
  <div class="wrap narrow-form">${serviceForm({ id: 'servis-formu', title: 'Servis Kaydı Aç' })}</div>
</section>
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
  const body = html`<section class="phero phero--light phero--compact">
  <div class="wrap">${breadcrumbs(crumbs)}
    <h1>Online Servis Kaydı</h1>
    <p class="phero__lead">Formu doldurun ve “WhatsApp ile Gönder” düğmesine dokunun; talebiniz hazır bir mesaj olarak WhatsApp’ta açılır. Acil durumlarda <a href="${waAraHref}" target="_blank" rel="noopener" data-track="whatsapp_call_click" data-loc="servis-kaydi-ust">WhatsApp’tan ${site.phone.display}</a> numarasını sesli arayabilirsiniz.</p>
  </div>
</section>
<section class="section section--form section--tight" id="servis-kaydi" aria-label="Servis kayıt formu">
  <div class="wrap form-layout form-layout--form-first">
    ${serviceForm({ id: 'servis-formu', title: 'Servis Kaydı Aç' })}
    <div class="form-layout__aside form-layout__aside--after">
      <h2 class="form-layout__title">Nasıl çalışır?</h2>
      <figure class="form-layout__art">${sahneImg('sayfa-servis-kaydi')}</figure>
      <ol class="steps-inline">
        <li>Formu doldurun; hata kodu veya fotoğraf varsa ekleyin.</li>
        <li>“WhatsApp ile Gönder” düğmesine dokunun; mesajınız hazır olarak WhatsApp’ta açılır.</li>
        <li>WhatsApp’ta mesajı gönderin. Talebinizi inceleyip size dönüş yapar, ziyaret zamanını birlikte belirleriz.</li>
      </ol>
      <p class="small-note">Bilgileriniz sitemizde saklanmaz; yalnızca WhatsApp mesajınızla bize ulaşır.</p>
      <div class="aside-call">
        <p>Konuşarak iletmek isterseniz</p>
        ${callBtn({ cls: 'btn btn--navy btn--block', loc: 'servis-kaydi-yan' })}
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
// GÖRSEL KAYNAKLARI (CC BY / CC BY-SA atıf koşulu)
export function creditsPage() {
  const crumbs = [HOME, { name: 'Görsel kaynakları', path: '/gorsel-kaynaklari/' }];
  const own = [
    ['saha-kontrol', 'Kombi kontrolü'], ['saha-bakim', 'Kombi bakımı'], ['saha-ariza', 'Arıza tespiti'], ['saha-revizyon', 'Revizyon çalışması'], ['saha-petek', 'Makineli petek temizliği'], ['saha-fan', 'Fan motoru değişimi'], ['saha-anakart', 'Ana kart onarımı'], ['saha-panel', 'Kontrol paneli ve ekran'], ['saha-esanjor', 'Eşanjör ve brülör kontrolü'], ['saha-acik', 'İç aksam kontrolü'], ['saha-test', 'Çalıştırarak test'], ['saha-baca', 'Baca çıkışı kontrolü'],
  ];
  const body = html`${pageHero({
    crumbs,
    h1: 'Görsel kaynakları',
    lead: `Sitedeki görsellerin kaynağı: bu site için Google Gemini ile üretilen görseller, işletmemize ait fotoğraflar, özgün teknik şemalar ve ${sahneler.length} özgün çizim.`,
  })}
<div class="wrap section credits">
  <div class="prose prose--wide">
    <p>Görseller dört gruptan oluşur: bu site için Google Gemini ile özgün olarak üretilen görseller, işletmemize ait saha fotoğrafları, bu site için çizilen teknik şemalar ve <a href="#ozgun-cizimler">özgün sahne çizimleri</a>. Stok fotoğraf ya da rakip ve üretici sitelerinden alınmış görsel kullanılmamıştır. Yapay zekâ ile üretilen görseller gerçek bir kişiyi, markayı veya ürünü göstermez.</p>
  </div>
  <h2 class="kb-cat__group" id="yapay-zeka">Yapay zekâ ile üretilen görseller (${aiImages.length})</h2>
  <p class="muted">Bu görseller Google Gemini ile bu site için özgün olarak üretilmiştir; gerçek bir kişi, marka veya ürünü göstermez.</p>
  <ul class="credits__grid">${aiImages.map((g) => html`<li id="${g.name}"><figure>${img(g.name, g.title, { sizes: '220px' })}<figcaption><strong>${esc(g.title)}</strong><span>${esc(g.where)} · ${esc(g.tool || 'Google Gemini')}</span></figcaption></figure></li>`)}</ul>
  <h2 class="kb-cat__group">İşletmeye ait fotoğraflar</h2>
  <ul class="credits__grid">${own.map(([f, t]) => html`<li id="${f}"><figure>${img(f, t, { sizes: '220px' })}<figcaption><strong>${t}</strong><span>Kombi 7/24 Ankara saha fotoğrafı</span></figcaption></figure></li>`)}</ul>
  <h2 class="kb-cat__group" id="marka-logolari">Marka logoları</h2>
  <p class="muted">Kombi markalarının logoları, kendi kurumsal renkleriyle üreticilerin resmî internet sitelerinden alınmıştır (Bosch logosu: Wikimedia Commons). Logolar ve marka adları sahiplerine aittir ve yalnızca hizmet verdiğimiz cihazların markasını belirtmek için kullanılır. ${site.independentNotice} Bir üretici logosunun kaldırılmasını isterse sitedeki iletişim bilgilerinden bize ulaşabilir.</p>
  <h2 class="kb-cat__group" id="harita">Konum ve hizmet bölgesi haritaları</h2>
  <p class="muted">Statik konum haritası ve hizmet bölgesi haritası OpenStreetMap verilerinden üretilmiştir: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar (ODbL). Etkileşimli harita Google Haritalar’dan yüklenir.</p>
  <h2 class="kb-cat__group">Teknik şemalar</h2>
  <p class="muted">Kombi kesit şeması ve parça vurguları bu site için özgün olarak çizilmiştir (SVG). Gerçek bir modelin çizimi değildir; parçaların genel konumunu gösterir.</p>
  <h2 class="kb-cat__group" id="ozgun-cizimler">Özgün çizimler (${sahneler.length})</h2>
  <p class="muted">Rehber, arıza, ilçe ve hizmet sayfalarındaki sahneler bu site için elle tasarlanmış vektör çizimlerdir (SVG). Fotoğraf, stok görsel veya yapay zekâ çıktısı değildir; gerçek bir marka, model ya da kişiyi göstermez ve logo içermez. Marka rehberlerindeki çizimlerde ekranda yalnızca o markanın üretici belgelerinde doğrulanmış bir hata kodu görünür.</p>
  <ul class="sahne-sayac">${Object.entries(SAHNE_GRUPLARI).map(([g, ad]) => html`<li><strong>${sahneler.filter((x) => x.grup === g).length}</strong>${esc(ad)}</li>`)}</ul>
  <ul class="credits__grid credits__grid--sahne">${sahneler.map((x) => html`<li id="sahne-${x.key}"><figure>${sahneImg(x.key)}<figcaption><strong>${esc(SAHNE_GRUPLARI[x.grup])}</strong><span>${esc(x.alt)}</span>${x.hedef.startsWith('/') ? html`<a href="${x.hedef}">Kullanıldığı sayfa</a>` : html`<span>${x.hedef.startsWith('kod:') ? 'Tüm hata kodu sayfaları' : 'Ana sayfa'}</span>`}</figcaption></figure></li>`)}</ul>
</div>`;
  return page({ path: '/gorsel-kaynaklari/', title: 'Görsel Kaynakları | Kombi 7/24 Ankara', description: 'Kombi 7/24 Ankara sitesindeki görsellerin kaynağı: Google Gemini ile üretilen görseller, işletmeye ait saha fotoğrafları, özgün teknik şemalar ve özgün sahne çizimleri.', body, crumbs, pageType: 'credits' });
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
    crumbs,
    h1: 'Kombi Servisi Hakkında Sıkça Sorulan Sorular',
    lead: `Kombi bakımı, basınç, su kaçağı, ısınma ve sıcak su sorunları ile servis süreci hakkında ${total} soru ve cevap. Sorunuzu yazın ya da konuya göre göz atın.`,
    extra: html`<div class="faqhub__search">
      <label class="mahalle__search">${icon('search', 'ico ico--sm')}<span class="sr-only">Sorularda ara</span><input type="search" placeholder="Sorunuzu yazın (ör. basınç, petek, bakım)" autocomplete="off" data-faq-input></label>
      <ul class="faqhub__chips">${groups.map((g) => html`<li><a class="chip" href="#${g.id}">${icon(g.icon, 'ico ico--sm')}${g.title}<em>${g.items.length}</em></a></li>`)}</ul>
    </div>`,
  })}
  <div class="wrap faqhub" data-faqhub>
    ${groups.map((g, k) => html`<section class="faqhub__group" id="${g.id}" aria-labelledby="${g.id}-baslik">
      <div class="faqhub__head">
        <span class="faqhub__icon">${icon(g.icon, 'ico ico--lg')}</span>
        <h2 id="${g.id}-baslik">${g.title}</h2>
        ${g.href ? html`<a class="link-strong faqhub__link" href="${g.href}">Hizmet sayfası${icon('chev-r', 'ico ico--sm')}</a>` : ''}
      </div>
      ${faqList(g.items, { idPrefix: `s${k}`, openFirst: k === 0 })}
    </section>`)}
    <div class="faqhub__empty" hidden data-faq-empty>
      <p class="faqhub__empty-title">${icon('info', 'ico')}Sorunuzu burada bulamadık</p>
      <p>Bize doğrudan sorun; kombinizin markasını, belirtiyi ve varsa hata kodunu yazmanız yeterli.</p>
      ${ctaTrio({ loc: 'sss-bos' })}
    </div>
    <aside class="faqhub__ask">
      <div><p class="faqhub__ask-title">Sorunuz burada yok mu?</p><p>WhatsApp’tan arayın veya yazın ya da servis kaydı oluşturun. Talepler 7 gün 24 saat alınır.</p></div>
      ${ctaTrio({ loc: 'sss-alt' })}
    </aside>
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
  const body = html`<section class="phero phero--light phero--compact"><div class="wrap">${breadcrumbs(crumbs)}<h1>${p.h1}</h1></div></section>
  <div class="wrap"><article class="prose prose--legal">${p.html()}</article></div>`;
  return page({ path, title: p.title, description: p.description, body, crumbs, pageType: 'legal' });
}

export function notFoundPage() {
  const body = html`<section class="phero phero--light phero--compact notfound"><div class="wrap notfound__ic">
    <figure class="notfound__art">${sahneImg('sayfa-404', { loading: 'eager', priority: true })}</figure>
    <h1>Aradığınız sayfa bulunamadı</h1>
    <p class="phero__lead">Sayfa taşınmış ya da adres hatalı yazılmış olabilir. Aşağıdaki bağlantılardan devam edebilir ya da kombinizle ilgili doğrudan bize ulaşabilirsiniz.</p>
    ${ctaTrio({ loc: '404' })}
    ${chipLinks([
      { href: '/', text: 'Ana sayfa' },
      { href: '/hizmetler/', text: 'Kombi servisi hizmetleri' },
      { href: '/bolgeler/', text: 'Hizmet bölgeleri' },
      { href: '/blog/', text: 'Kombi rehberi' },
      { href: '/iletisim/', text: 'İletişim' },
    ])}
  </div></section>
  ${section({ title: 'Aradığınızı bulun', headId: 'ara', intro: 'Arıza belirtisi ya da parça adıyla bilgi merkezinde arayın.', body: kbSearchBox({ id: 'notfound-ara' }) })}
  ${section({ cls: 'section--alt', title: 'Kombi servisi hizmetleri', headId: 'hizmetler', body: html`<ul class="service-rows">${byGroup('ana').map((s) => html`<li><a class="service-row" href="/hizmetler/${s.slug}/"><span class="service-row__icon">${icon(s.icon, 'ico ico--lg')}</span><span><strong>${s.name}</strong><span>${s.short}</span></span>${icon('chev-r', 'ico')}</a></li>`)}</ul>` })}
  ${section({ title: 'Hizmet verdiğimiz markalar', headId: 'markalar', body: brandLogoRow() })}`;
  return page({ path: '/404.html', title: 'Sayfa Bulunamadı | Kombi 7/24 Ankara', description: 'Aradığınız sayfa bulunamadı. Kombi servisi hizmetlerine, hizmet bölgelerine ve iletişim bilgilerine buradan ulaşabilirsiniz.', body, noindex: true, pageType: '404' });
}
