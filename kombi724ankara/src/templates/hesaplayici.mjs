// Kombi servisi fiyat teklifi (/fiyat-teklifi/): hizmet → kombi markası → ayrıntılar → ilçe → hazır WhatsApp mesajı.
// İşletme kararı: sitede hiçbir hizmet için tutar veya aralık yazılmaz. Fiyat, WhatsApp'tan teklif olarak verilir;
// kesin ücret cihaz görüldükten sonra, işlemden önce bildirilir. content/fiyatlar.json sitede gösterilmez
// (yalnızca "ücreti etkileyen etkenler" metni okunur).
// Yapı işletme sahibinin belirlediği ana bölümlerdir: servis ücreti, kombi bakımı, petek temizliği,
// kombi bakımı + petek temizliği, kombi revizyonu, anakart tamiri, parça değişimi. Yalnızca marka sorulur;
// model isteğe bağlı ve bilgi amaçlıdır. Parça değişiminde sorun ya da parça elle yazılır (biri yeterli).
import { readFileSync } from 'node:fs';
import { site } from '../config.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, faqSchema } from './layout.mjs';
import { breadcrumbs, ctaTrio, callBtn, faqList, sahneImg, waHref, orderedDistricts } from './components.mjs';
import { BRANDS } from '../content/markalar.mjs';
import { brands as codeBrands } from '../../content/hata-kodlari.mjs';
import { kb } from '../../content/bilgi-merkezi.mjs';

export const TEKLIF_YOLU = '/fiyat-teklifi/';
export const UCRET_YOLU = TEKLIF_YOLU; // eski ad; diğer şablonlar bu adı kullanır

const etkenler = JSON.parse(readFileSync(new URL('../../content/fiyatlar.json', import.meta.url), 'utf8')).etkenler || [];
const PARCA_KOK = '/kombi-teknik-bilgi-merkezi/kombi-parcalari/';
const kbParca = Object.fromEntries((kb.categories.find((c) => c.slug === 'kombi-parcalari')?.items || []).map((a) => [a.slug, a.path]));

const MARKA_SATIRI = 'Kombi markam: \nİlçem: ';
// Ana bölümler, işletmenin belirlediği sırayla. "form": servis kaydı formundaki talep türü.
export const ANA_HIZMETLER = [
  { id: 'servis', ad: 'Servis ücreti', alt: 'Teknisyenin adrese gelip kombiyi incelemesi ve arızayı tespit etmesi', ikon: 'search', form: 'Kombi Arıza Tespiti', sayfa: '/hizmetler/kombi-ariza-tespiti/',
    wa: `Merhaba, Kombi 7/24 Ankara. Kombim için servis ücretini öğrenmek istiyorum.\nKombideki sorun: \n${MARKA_SATIRI}` },
  { id: 'bakim', ad: 'Kombi bakımı', alt: 'Yıllık bakım, temizlik ve güvenlik kontrolleri', ikon: 'wrench', form: 'Kombi Yıllık Bakımı', sayfa: '/hizmetler/kombi-bakimi/' },
  { id: 'petek', ad: 'Petek temizliği', alt: 'Makineyle kalorifer tesisatı ve petek temizliği', ikon: 'radiator', form: 'Petek Temizliği', sayfa: '/hizmetler/petek-temizligi/' },
  { id: 'bakim-petek', ad: 'Kombi bakımı + petek temizliği', alt: 'İkisi aynı ziyarette', ikon: 'heat', form: 'Kombi Yıllık Bakımı' },
  { id: 'revizyon', ad: 'Kombi revizyonu', alt: 'Eskiyen kombinin kapsamlı elden geçirilmesi', ikon: 'cycle', form: 'Kombi Revizyonu', sayfa: '/hizmetler/kombi-revizyonu/' },
  { id: 'anakart', ad: 'Anakart tamiri', alt: 'Elektronik kartın onarımı', ikon: 'code', form: 'Kombi Anakart Tamiri', sayfa: '/hizmetler/kombi-anakart-tamiri/' },
  { id: 'parca', ad: 'Parça değişimi', alt: 'Sorunu ya da değişecek parçayı yazın', ikon: 'gear', form: 'Parça Değişimi', sayfa: '#parca-degisimi',
    wa: `Merhaba, Kombi 7/24 Ankara. Kombim için parça değişimi teklifi almak istiyorum.\nSorun: \nDeğişecek parça (biliyorsam): \n${MARKA_SATIRI}` },
].map((h) => ({ wa: `Merhaba, Kombi 7/24 Ankara. ${h.ad} için fiyat teklifi almak istiyorum.\n${MARKA_SATIRI}`, ...h }));
export const HIZMETLER = ANA_HIZMETLER; // ana sayfadaki kısa liste

// Değiştirdiğimiz kombi parçaları (bilgi merkezindeki parça sayfalarıyla eşleşir), A'dan Z'ye
const tr = (a, b) => a.localeCompare(b, 'tr', { sensitivity: 'base' });
export const PARCALAR = [
  ['Akış türbini', 'akis-turbini'], ['Ana eşanjör', 'ana-esanjor'], ['Anakart (elektronik kart)', 'elektronik-ana-kart'],
  ['Çakmak (ateşleme elektrodu)', 'atesleme-elektrodu'], ['İyonizasyon çubuğu', 'iyonizasyon-elektrodu'], ['Fan motoru', 'fan-motoru'],
  ['Gaz valfi', 'gaz-valfi'], ['Genleşme tankı', 'genlesme-tanki'], ['Plakalı eşanjör', 'plakali-esanjor'],
  ['Sirkülasyon pompası', 'sirkulasyon-pompasi'], ['NTC sıcaklık sensörü', 'ntc-sensoru'], ['Su basınç sensörü', 'su-basinc-sensoru'],
  ['Üç yollu motor', 'uc-yollu-vana'], ['Üç yollu vana kartuşu', 'uc-yollu-vana'], ['Üç yollu tamir takımı', 'uc-yollu-vana'],
  ['Sağ blok (hidrolik grup)'], ['Sol blok (hidrolik grup)'],
  ['Emniyet ventili', 'emniyet-ventili'], ['Hava presostatı', 'hava-prosestati'], ['Brülör', 'bruler'],
  ['Aşırı ısı (limit) termostatı', 'limit-termostat'], ['Otomatik hava purjörü', 'otomatik-hava-purjoru'], ['Ekran (kontrol paneli)'],
].map(([ad, slug]) => ({ ad, slug, sayfa: kbParca[slug] })).sort((a, b) => tr(a.ad, b.ad));
// "Kombim ..." sorunları: her biri o sorun yazılı hazır bir WhatsApp teklif mesajı açar
const SORUNLAR = [
  ['drop', 'Kombim su akıtıyor', 'Altında su birikiyor ya da damlatıyor'], ['heat', 'Kombim ateşlemiyor', 'Yanmıyor, sönüyor ya da arızaya geçiyor'],
  ['tap', 'Kombim sıcak su vermiyor', 'Su hiç ısınmıyor ya da ılık kalıyor'], ['radiator', 'Kombim petekleri ısıtmıyor', 'Ev ısınmıyor, bazı petekler soğuk'],
  ['gauge', 'Kombimin basıncı düşüyor', 'Sık su eklemeniz gerekiyor'], ['code', 'Kombim hata kodu veriyor', 'Ekranda kod çıkıyor, reset sonrası tekrar ediyor'],
  ['alert', 'Kombim ses yapıyor', 'Vınlama, tıkırtı ya da kaynama sesi'], ['cycle', 'Kombim sürekli kapanıyor', 'Çalışıp duruyor, sık sık devreden çıkıyor'],
  ['gauge', 'Kombimin basıncı sürekli yükseliyor', 'İbre 3 bara yaklaşıyor, ventilden su atıyor'], ['tap', 'Kombimin sıcak suyu bir ısınıp bir soğuyor', 'Duşta su sıcak ile soğuk arasında gidip geliyor'],
  ['board', 'Kombimin ekranı yanmıyor', 'Elektrik var ama ekran ve ışıklar sönük'], ['pipe', 'Kombim soğukta arızaya geçiyor', 'Ayazda dışarıdaki yoğuşma gider borusu donmuş olabilir'],
  ['flame', 'Kombim ateşlerken patlama sesi yapıyor', 'Yanarken “pat” diye ses geliyor'], ['tap', 'Kombimin sıcak suyu az akıyor', 'Su ısınıyor ama musluktan zayıf geliyor'],
  ['radiator', 'Peteklerimin altı soğuk kalıyor', 'Üstü ısınıyor, altı soğuk; tesisat kirlenmiş olabilir'], ['wrench', 'Kombimin bakımı geçti', 'Son bakımın üzerinden bir yıldan fazla geçti'],
];
const sorunMesaji = (t) => `Merhaba, Kombi 7/24 Ankara. ${t}. Fiyat teklifi almak istiyorum.\n${MARKA_SATIRI}`;
const sorunBolumu = () => html`<ul class="symptoms teklif-sorunlar">${SORUNLAR.map(([ik, t, d]) => html`<li><a class="symptom" href="${waHref(sorunMesaji(t))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="teklif-sorun">
  <span class="symptom__icon">${icon(ik, 'ico')}</span><span class="symptom__text"><strong>${t}</strong><span>${d}</span></span>
  <span class="teklif-sorunlar__al">${icon('whatsapp', 'ico ico--sm')}Fiyat teklifi al</span></a></li>`)}</ul>`;
const parcaMesaji = (ad) => `Merhaba, Kombi 7/24 Ankara. Kombimde ${ad.charAt(0).toLocaleLowerCase('tr') + ad.slice(1)} değişimi için fiyat teklifi almak istiyorum.\nSorun: \n${MARKA_SATIRI}`;

// İstemcinin ihtiyaç duyduğu veri (sayfaya JSON olarak gömülür). Tutar içermez.
const veri = () => {
  const kodlar = {};
  for (const b of codeBrands) {
    const tablolar = b.groups ? b.groups.map((g) => ({ ...g, sources: b.sources })) : [{ codes: b.codes, sources: b.sources }];
    kodlar[b.slug] = tablolar.flatMap((t) => {
      const kapsam = t.title || (t.sources || []).map((s) => s.models).filter(Boolean).join(', ');
      return (t.codes || []).map((c) => [c.code, c.meaning, kapsam]);
    });
  }
  return {
    wa: site.whatsapp.number,
    tel: site.phone.e164,
    hizmet: Object.fromEntries(ANA_HIZMETLER.map((h) => [h.id, [h.ad, h.form]])),
    markalar: Object.fromEntries(BRANDS.map((b) => [b.slug, b.name])),
    kodlar,
  };
};

const hizmetKart = (h) => html`<label class="ucret__kart teklif__secenek teklif__secenek--${h.id}"><input type="checkbox" name="hizmet" value="${h.id}"><span class="ucret__kart-ic"><span class="ucret__ikon">${icon(h.ikon, 'ico')}</span><span class="ucret__kart-metin"><strong>${h.ad}</strong><small>${h.alt}</small></span></span></label>`;
const markaKart = (b) => html`<label class="teklif__marka"><input type="radio" name="marka" value="${b.slug}"><span class="teklif__marka-ic"><img src="/images/markalar/${b.logo.file}" width="${b.logo.w}" height="${b.logo.h}" alt="${esc(b.name)}" loading="lazy" decoding="async"></span></label>`;

export const ADIMLAR = ['Hizmet', 'Marka', 'Ayrıntı', 'Bölge', 'Mesaj'];

function sihirbaz() {
  return html`<form class="ucret teklif" id="teklif-sihirbazi" data-ucret novalidate aria-label="Fiyat teklifi talebi">
  <ol class="ucret__ilerleme" aria-hidden="true">${ADIMLAR.map((a, i) => html`<li data-adim-gosterge="${i + 1}"${i === 0 ? ' class="is-aktif"' : ''}><span>${i + 1}</span>${a}</li>`)}</ol>
  <div class="ucret__cubuk" aria-hidden="true"><span data-ucret-cubuk></span></div>
  <p class="sr-only" aria-live="polite" data-ucret-durum></p>

  <fieldset class="ucret__adim is-aktif" data-adim="1">
    <legend class="ucret__baslik"><span class="ucret__no">1</span>Hangi hizmet için teklif istiyorsunuz?</legend>
    <p class="ucret__alt-not">Birden fazla seçebilirsiniz. Arızanın ne olduğunu bilmiyorsanız “Servis ücreti”ni seçin.</p>
    <div class="teklif__hizmetler">${ANA_HIZMETLER.map(hizmetKart)}</div>
    <p class="teklif__bilgi" data-birlesti hidden>${icon('info', 'ico ico--sm')}<span>Kombi bakımı ve petek temizliğini birlikte seçtiniz; “Kombi bakımı + petek temizliği” olarak işaretlendi.</span></p>
    <p class="ucret__hata" data-hata="hizmet" hidden>Devam etmek için en az bir hizmet seçin.</p>
  </fieldset>

  <fieldset class="ucret__adim" data-adim="2" hidden>
    <legend class="ucret__baslik"><span class="ucret__no">2</span>Kombinizin markası</legend>
    <div class="teklif__markalar">${BRANDS.map(markaKart)}<label class="teklif__marka teklif__marka--diger"><input type="radio" name="marka" value="diger"><span class="teklif__marka-ic">Diğer / bilmiyorum</span></label></div>
    <p class="ucret__hata" data-hata="marka" hidden>Kombinizin markasını seçin. Bilmiyorsanız “Diğer / bilmiyorum”u seçin.</p>
    <label class="field teklif__model"><span class="field__label">Model <small>(isteğe bağlı, bilgi amaçlı)</small></span>
      <input type="text" name="model" maxlength="60" autocomplete="off" placeholder="Ör. kombinin etiketinde yazan model adı">
    </label>
  </fieldset>

  <fieldset class="ucret__adim" data-adim="3" hidden>
    <legend class="ucret__baslik"><span class="ucret__no">3</span>Ayrıntılar</legend>
    <p class="teklif__parca-not" data-bolum="parca" hidden>${icon('gear', 'ico ico--sm')}<span><strong>Parça değişimi:</strong> sorunu ya da değişecek parçayı yazın. İkisinden biri yeterli.</span></p>
    <label class="field"><span class="field__label"><span data-sorun-etiket="parca" hidden>Sorun ne?</span><span data-sorun-etiket="genel">Kombideki sorun veya notunuz <small>(isteğe bağlı)</small></span></span>
      <textarea name="sorun" rows="3" maxlength="400" placeholder="Ör. kombi su akıtıyor, basınç sürekli düşüyor, sıcak su gelmiyor"></textarea>
    </label>
    <div data-bolum="parca" hidden>
      <label class="field teklif__parca"><span class="field__label">Değişecek parça <small>(biliyorsanız)</small></span>
        <input type="text" name="parca" list="teklif-parcalar" maxlength="80" autocomplete="off" placeholder="Ör. sirkülasyon pompası">
        <datalist id="teklif-parcalar">${PARCALAR.map((p) => html`<option value="${p.ad}"></option>`)}</datalist>
      </label>
      <p class="ucret__hata" data-hata="parca" hidden>Parça değişimi için sorunu ya da değişecek parçayı yazın.</p>
    </div>
    <div data-bolum="kod" hidden>
      <label class="field ucret__kod"><span class="field__label">Ekrandaki hata kodu <small>(varsa)</small></span>
        <input type="text" name="kod" list="ucret-kodlar" maxlength="12" autocomplete="off" placeholder="Ör. F.28, E01">
        <datalist id="ucret-kodlar"></datalist>
      </label>
      <div class="ucret__kod-bilgi" data-kod-bilgi hidden></div>
    </div>
    <div data-bolum="petek" hidden>
      <label class="field teklif__petek"><span class="field__label">Petek sayısı</span>
        <span class="ucret__sayac"><button type="button" data-sayac="-1" aria-label="Azalt">−</button><input name="petekSayisi" type="number" inputmode="numeric" min="1" max="40" value="6"><button type="button" data-sayac="1" aria-label="Artır">+</button></span>
      </label>
    </div>
  </fieldset>

  <fieldset class="ucret__adim" data-adim="4" hidden>
    <legend class="ucret__baslik"><span class="ucret__no">4</span>Kombiniz hangi ilçede?</legend>
    <div class="ucret__secenekler ucret__secenekler--ilce">${orderedDistricts.map(
      (d) => html`<label class="ucret__kart ucret__kart--ilce"><input type="radio" name="ilce" value="${d.name}"><span class="ucret__kart-ic">${icon('pin', 'ico')}<span class="ucret__kart-metin"><strong>${d.name}</strong></span></span></label>`
    )}<label class="ucret__kart ucret__kart--ilce"><input type="radio" name="ilce" value="Diğer"><span class="ucret__kart-ic">${icon('map', 'ico')}<span class="ucret__kart-metin"><strong>Diğer ilçe</strong></span></span></label></div>
    <p class="ucret__hata" data-hata="ilce" hidden>Devam etmek için ilçenizi seçin.</p>
    <label class="field ucret__mahalle"><span class="field__label">Mahalle <small>(isteğe bağlı)</small></span><input type="text" name="mahalle" maxlength="60" autocomplete="address-level4" placeholder="Ör. Etlik"></label>
  </fieldset>

  <section class="ucret__adim ucret__sonuc" data-adim="5" hidden aria-labelledby="teklif-sonuc-baslik" tabindex="-1">
    <h2 class="ucret__baslik" id="teklif-sonuc-baslik"><span class="ucret__no">${icon('check', 'ico ico--sm')}</span>Teklif mesajınız hazır</h2>
    <div data-sonuc></div>
  </section>

  <div class="ucret__gezinti">
    <button type="button" class="btn btn--outline" data-geri hidden>${icon('chev-r', 'ico ico--sm ico--flip')}<span>Geri</span></button>
    <button type="button" class="btn btn--ember" data-ileri><span>Devam</span>${icon('chev-r', 'ico ico--sm')}</button>
    <button type="button" class="btn btn--ghost" data-yeniden hidden>${icon('cycle', 'ico ico--sm')}<span>Baştan başla</span></button>
  </div>
  <noscript><p class="callout callout--info">Teklif formu JavaScript gerektirir. Aşağıdaki listeden hizmeti seçip <a href="${waHref('Merhaba, Kombi 7/24 Ankara. Fiyat teklifi almak istiyorum.')}">WhatsApp’tan</a> teklif isteyebilirsiniz.</p></noscript>
</form>
<script type="application/json" id="ucret-verisi">${JSON.stringify(veri()).replace(/</g, '\\u003c')}</script>`;
}

// Sayfanın alt bölümü: ana hizmetler ve parça değişimi paneli
const eylem = (h, loc) => html`<div class="hizmet-ana__eylem">
      <a class="hizmet-ana__wa" href="${waHref(h.wa)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}">${icon('whatsapp', 'ico ico--sm')}<span>Teklif al</span><span class="sr-only">: ${h.ad}</span></a>
      <a class="hizmet-ana__form" href="${TEKLIF_YOLU}?hizmet=${h.id}" data-track="ucret_click" data-loc="${loc}">Formla<span class="sr-only"> ${h.ad} teklifi al</span></a>
    </div>`;
function hizmetBolumu() {
  const ana = ANA_HIZMETLER.filter((h) => h.id !== 'parca');
  const parca = ANA_HIZMETLER.find((h) => h.id === 'parca');
  return html`<ul class="hizmet-ana">${ana.map((h) => html`<li class="hizmet-ana__oge hizmet-ana__oge--${h.id}">
    <span class="hizmet-ana__ikon">${icon(h.ikon, 'ico')}</span>
    <div class="hizmet-ana__metin">
      <h3>${h.sayfa ? html`<a href="${h.sayfa}">${h.ad}</a>` : h.ad}</h3>
      <p>${h.alt}</p>
    </div>
    ${eylem(h, `teklif-${h.id}`)}
  </li>`)}</ul>
  <div class="parca-panel" id="parca-degisimi">
    <div class="parca-panel__bas">
      <span class="hizmet-ana__ikon">${icon(parca.ikon, 'ico')}</span>
      <div class="hizmet-ana__metin">
        <h3>Parça değişimi</h3>
        <p>Kombinizdeki sorunu yazın. Hangi parçanın değişeceğini biliyorsanız parçayı yazın; ikisinden biri yeterli. Parça, kombi görüldükten ve onayınız alındıktan sonra değiştirilir.</p>
      </div>
      ${eylem(parca, 'teklif-parca')}
    </div>
    <p class="parca-panel__baslik" id="parca-liste-baslik"><strong>Değiştirdiğimiz kombi parçaları</strong> <span>A’dan Z’ye. Parçaya dokunun; o parça için hazır WhatsApp mesajı açılır.</span></p>
    <ul class="parca-panel__liste" aria-labelledby="parca-liste-baslik">${PARCALAR.map((p) => html`<li><a class="parca-cip" href="${waHref(parcaMesaji(p.ad))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="teklif-parca-${p.slug}">${icon('whatsapp', 'ico ico--sm')}<span>${p.ad}</span><span class="sr-only"> değişimi için teklif al</span></a></li>`)}</ul>
    <p class="parca-panel__dip">Listede olmayan bir parça mı? “Teklif al” ile parçanın adını yazın. <a class="link-strong" href="${PARCA_KOK}">Parçalar ne işe yarar? Bilgi merkezinde okuyun</a></p>
  </div>`;
}

const SSS = [
  { q: 'Fiyat teklifini nasıl alırım?', a: 'Teklif istediğiniz hizmeti ve kombinizin markasını seçin, ilçenizi belirtin. Talebiniz hazır bir mesaj olarak WhatsApp’ta açılır; göndermeniz yeterlidir. Mesajınızı aldıktan sonra teklifimizi WhatsApp’tan iletiriz.' },
  { q: 'Arızanın ne olduğunu bilmiyorum, hangisini seçmeliyim?', a: '“Servis ücreti”ni seçin ve kombideki sorunu kısaca yazın. Teknisyenimiz adrese gelip kombiyi inceler, arızayı tespit eder; yapılacak işlemi ve ücretini işlemden önce size söyler.' },
  { q: 'Parça değişimi için ne yazmalıyım?', a: 'Kombinizdeki sorunu (ör. “su akıtıyor”, “sıcak su gelmiyor”) ya da hangi parçanın değişeceğini biliyorsanız parçanın adını yazın. İkisinden biri yeterlidir. Parça, kombi görüldükten ve onayınız alındıktan sonra değiştirilir.' },
  { q: 'Model bilgisini yazmak zorunda mıyım?', a: 'Hayır. Kombinizin markası yeterlidir. Modeli biliyorsanız bilgi amaçlı yazabilirsiniz.' },
  { q: 'Kesin ücret ne zaman belli olur?', a: 'Kesin ücret, cihaz görüldükten sonra arızanın, parça ihtiyacının ve işçiliğin netleşmesiyle belirlenir ve işlemden önce size bildirilir. Onayınız olmadan işlem yapılmaz, parça değiştirilmez.' },
  { q: 'Kombi bakımı ile petek temizliğini birlikte yaptırabilir miyim?', a: 'Evet. “Kombi bakımı + petek temizliği”ni seçin; ikisi aynı ziyarette yapılır. Teklif için petek sayınızı yazmanız yeterlidir.' },
];

export function ucretPage() {
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Fiyat Teklifi', path: TEKLIF_YOLU }];
  const body = html`<section class="phero phero--light phero--compact ucret-hero">
  <div class="wrap">${breadcrumbs(crumbs)}
    <h1>Kombi Servisi Fiyat Teklifi Alın</h1>
    <p class="phero__lead">Hizmeti ve kombinizin markasını seçin; teklif talebiniz hazır bir WhatsApp mesajı olarak açılsın. <strong>Kesin ücret cihaz görüldükten sonra, işlemden önce bildirilir.</strong></p>
    <p class="ucret-hero__baglanti"><a class="link-strong" href="#hizmetler">${icon('book', 'ico ico--sm')}Hizmetlerimiz ve değiştirdiğimiz parçalar</a></p>
  </div>
</section>
<section class="section section--tight ucret-bolum" aria-label="Teklif formu">
  <div class="wrap ucret-duzen">
    ${sihirbaz()}
    <aside class="ucret-yan">
      <figure class="ucret-yan__gorsel">${sahneImg('sayfa-servis-kaydi')}</figure>
      <h2 class="ucret-yan__baslik">Teklif nasıl verilir?</h2>
      <ol class="steps-inline">
        <li>Hizmeti ve kombinizin markasını seçin; mesajınız hazırlanır.</li>
        <li>Mesajı WhatsApp’tan gönderin. Talebinizi inceleyip size teklifimizi iletiriz.</li>
        <li>Teknisyenimiz kombinizi yerinde inceler. Kesin ücret işlemden önce bildirilir; onayınız olmadan işlem yapılmaz.</li>
      </ol>
      <div class="aside-call"><p>Hemen konuşmak isterseniz</p>${callBtn({ cls: 'btn btn--navy btn--block', loc: 'ucret-yan' })}</div>
    </aside>
  </div>
</section>
<section class="section" aria-labelledby="sorun-baslik">
  <div class="wrap">
    <div class="section__head"><h2 id="sorun-baslik">Kombiniz ne yapıyor?</h2>
      <p class="section__intro">Sorununuzu seçin; o sorun yazılı hazır bir WhatsApp mesajıyla fiyat teklifi isteyin.</p></div>
    ${sorunBolumu()}
  </div>
</section>
<section class="section section--alt" id="hizmetler" aria-labelledby="hizmetler-baslik">
  <div class="wrap">
    <div class="section__head"><h2 id="hizmetler-baslik">Teklif alabileceğiniz hizmetler</h2>
      <p class="section__intro">Ankara’da tüm marka kombiler için. Sitede ücret yazmıyoruz; teklifi kombinizin bilgilerine göre WhatsApp’tan veriyoruz. “Teklif al” o hizmet için hazır bir mesaj açar.</p></div>
    ${hizmetBolumu()}
  </div>
</section>
<section class="section" aria-labelledby="etken-baslik">
  <div class="wrap ucret-etken">
    <div><h2 id="etken-baslik">Teklifi neler etkiler?</h2>
      <p class="muted">Telefonda tek bir rakam söylemek yerine kombinizin bilgilerine göre teklif veriyor, cihazı gördükten sonra ne yapılması gerektiğini açıklıyoruz. Teklifi belirleyen başlıca etkenler:</p></div>
    <ul class="ucret-etken__liste">${etkenler.map((e) => html`<li>${icon('check', 'ico ico--sm')}<span>${esc(e)}</span></li>`)}</ul>
  </div>
</section>
<section class="section section--alt" aria-labelledby="ucret-sss-baslik">
  <div class="wrap wrap--narrow"><h2 id="ucret-sss-baslik">Fiyat teklifiyle ilgili sık sorulan sorular</h2>${faqList(SSS, { idPrefix: 'ucret' })}
    ${ctaTrio({ loc: 'ucret-sss', waMsg: 'Merhaba, Kombi 7/24 Ankara. Kombim için fiyat teklifi almak istiyorum.' })}
  </div>
</section>`;
  return page({
    path: TEKLIF_YOLU,
    title: 'Kombi Servisi Fiyat Teklifi | Kombi 7/24 Ankara',
    description: 'Servis ücreti, kombi bakımı, petek temizliği, revizyon, anakart tamiri ve parça değişimi için WhatsApp’tan fiyat teklifi alın. Ankara’da tüm marka kombiler.',
    body,
    crumbs,
    pageType: 'tool',
    schema: [faqSchema(SSS)],
    extraScripts: ['ucret'],
  });
}
