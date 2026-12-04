// Kombi servisi fiyat teklifi (/fiyat-teklifi/): hizmet seçimi → kombi bilgisi → durum → ilçe → hazır WhatsApp mesajı.
// İşletme kararı: sitede hiçbir hizmet için tutar veya aralık yazılmaz. Fiyat, WhatsApp'tan teklif olarak verilir;
// kesin ücret cihaz görüldükten sonra, işlemden önce bildirilir. content/fiyatlar.json sitede gösterilmez
// (yalnızca "ücreti etkileyen etkenler" metni okunur).
import { readFileSync } from 'node:fs';
import { site } from '../config.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, faqSchema } from './layout.mjs';
import { breadcrumbs, ctaTrio, callBtn, faqList, sahneImg, waHref, orderedDistricts } from './components.mjs';
import { BRANDS } from '../content/markalar.mjs';
import { brands as codeBrands } from '../../content/hata-kodlari.mjs';
import { kb } from '../../content/bilgi-merkezi.mjs';
import { modeller as katalog } from '../../content/modeller.mjs';
import { modelKodlari } from './modeller.mjs';

export const TEKLIF_YOLU = '/fiyat-teklifi/';
export const UCRET_YOLU = TEKLIF_YOLU; // eski ad; diğer şablonlar bu adı kullanır
export const ESKI_UCRET_YOLU = '/servis-ucreti-hesapla/';

const etkenler = JSON.parse(readFileSync(new URL('../../content/fiyatlar.json', import.meta.url), 'utf8')).etkenler || [];

// Bilgi merkezindeki parça sayfaları (hizmet listesinde bağlantı için)
const parcaSayfasi = Object.fromEntries((kb.categories.find((c) => c.slug === 'kombi-parcalari')?.items || []).map((a) => [a.slug, a.path]));

// Verdiğimiz bütün hizmetler. "form": servis kaydı formundaki talep türü; "sayfa": ayrıntı sayfası.
// "one": ana sayfadaki kısa listede gösterilir. Liste A'dan Z'ye sıralanır (Türkçe alfabe).
const HAM = [
  { id: 'bakim', ad: 'Kombi bakımı', alt: 'Yıllık bakım ve kontrol', ikon: 'wrench', form: 'Kombi Yıllık Bakımı', sayfa: '/hizmetler/kombi-bakimi/', one: 1, tur: 'bakim' },
  { id: 'tamir', ad: 'Kombi tamiri', alt: 'Arıza onarımı', ikon: 'gear', form: 'Kombi Tamiri / Onarım', sayfa: '/hizmetler/kombi-tamirati/', one: 1, tur: 'ariza' },
  { id: 'tespit', ad: 'Arıza tespiti', alt: 'Sorunun yerinde belirlenmesi', ikon: 'search', form: 'Kombi Arıza Tespiti', sayfa: '/hizmetler/kombi-ariza-tespiti/', one: 1, tur: 'ariza' },
  { id: 'revizyon', ad: 'Kombi revizyonu', alt: 'Kapsamlı yenileme', ikon: 'cycle', form: 'Kombi Revizyonu', sayfa: '/hizmetler/kombi-revizyonu/', one: 1, tur: 'revizyon' },
  { id: 'anakart-tamiri', ad: 'Anakart (elektronik kart) tamiri', alt: 'Kart üzerinde onarım', ikon: 'code', form: 'Kombi Anakart Tamiri', sayfa: '/hizmetler/kombi-anakart-tamiri/', one: 1, tur: 'ariza' },
  { id: 'anakart-degisimi', ad: 'Anakart değişimi', alt: 'Yeni kartın takılması', ikon: 'code', form: 'Kombi Anakart Tamiri', sayfa: parcaSayfasi['elektronik-ana-kart'], one: 1, tur: 'ariza' },
  { id: 'petek', ad: 'Petek temizliği', alt: 'Makineli tesisat temizliği', ikon: 'radiator', form: 'Petek Temizliği', sayfa: '/hizmetler/petek-temizligi/', one: 1, tur: 'petek' },
  { id: 'kis-hazirlik', ad: 'Kışa hazırlık paketi', alt: 'Kombi bakımı ve petek temizliği', ikon: 'heat', form: 'Kombi Yıllık Bakımı', one: 1, tur: 'bakim petek' },
  { id: 'revizyon-bakim', ad: 'Revizyon ve bakım', alt: 'Tek ziyarette', ikon: 'board', form: 'Kombi Revizyonu', one: 1, tur: 'revizyon' },
  { id: 'pompa', ad: 'Sirkülasyon pompası değişimi', alt: 'Suyu tesisatta dolaştıran pompa', ikon: 'cycle', sayfa: parcaSayfasi['sirkulasyon-pompasi'], tur: 'ariza' },
  { id: 'fan', ad: 'Fan motoru değişimi', alt: 'Yanma havası ve baca gazı fanı', ikon: 'gear', sayfa: parcaSayfasi['fan-motoru'], tur: 'ariza' },
  { id: 'esanjor', ad: 'Ana eşanjör değişimi', alt: 'Isıtma eşanjörünün yenilenmesi', ikon: 'heat', sayfa: parcaSayfasi['ana-esanjor'], tur: 'ariza' },
  { id: 'esanjor-temizlik', ad: 'Eşanjör kireç temizliği', alt: 'Kireç ve tortunun giderilmesi', ikon: 'brush', sayfa: parcaSayfasi['ana-esanjor'], tur: 'ariza' },
  { id: 'uc-yollu-vana', ad: 'Üç yollu vana değişimi', alt: 'Isıtma ve sıcak su geçişi', ikon: 'pipe', sayfa: parcaSayfasi['uc-yollu-vana'], tur: 'ariza' },
  { id: 'genlesme-tanki', ad: 'Genleşme tankı değişimi', alt: 'Basınç dalgalanmasını dengeleyen tank', ikon: 'gauge', sayfa: parcaSayfasi['genlesme-tanki'], tur: 'ariza' },
  { id: 'gaz-valfi', ad: 'Gaz valfi değişimi', alt: 'Brülöre giden gazı ayarlayan valf', ikon: 'pipe', sayfa: parcaSayfasi['gaz-valfi'], tur: 'ariza' },
  { id: 'plakali-esanjor', ad: 'Plakalı (sıcak su) eşanjör değişimi', alt: 'Kullanım suyunu ısıtan eşanjör', ikon: 'tap', sayfa: parcaSayfasi['plakali-esanjor'], tur: 'ariza' },
  { id: 'ntc', ad: 'NTC sıcaklık sensörü değişimi', alt: 'Su sıcaklığını ölçen sensör', ikon: 'gauge', sayfa: parcaSayfasi['ntc-sensoru'], tur: 'ariza' },
  { id: 'basinc-sensoru', ad: 'Su basınç sensörü değişimi', alt: 'Tesisat basıncını ölçen sensör', ikon: 'gauge', sayfa: parcaSayfasi['su-basinc-sensoru'], tur: 'ariza' },
  { id: 'akis-sensoru', ad: 'Akış (debi) sensörü değişimi', alt: 'Sıcak su kullanımını algılayan sensör', ikon: 'drop', sayfa: parcaSayfasi['debi-sensoru'], tur: 'ariza' },
  { id: 'elektrot', ad: 'Ateşleme ve iyonizasyon elektrodu değişimi', alt: 'Kıvılcım ve alev algılama', ikon: 'heat', sayfa: parcaSayfasi['atesleme-elektrodu'], tur: 'ariza' },
  { id: 'emniyet-ventili', ad: 'Emniyet ventili değişimi', alt: 'Aşırı basınçta suyu tahliye eden ventil', ikon: 'shield', sayfa: parcaSayfasi['emniyet-ventili'], tur: 'ariza' },
  { id: 'hava-purjoru', ad: 'Otomatik hava purjörü değişimi', alt: 'Tesisattaki havayı atan purjör', ikon: 'drop', sayfa: parcaSayfasi['otomatik-hava-purjoru'], tur: 'ariza' },
  { id: 'yogusma-sifonu', ad: 'Yoğuşma sifonu temizliği ve değişimi', alt: 'Yoğuşmalı kombilerde', ikon: 'drop', sayfa: parcaSayfasi['kondens-sifonu'], tur: 'ariza' },
  { id: 'brulor', ad: 'Brülör temizliği ve değişimi', alt: 'Alevin oluştuğu bölüm', ikon: 'brush', sayfa: parcaSayfasi.bruler, tur: 'ariza' },
];
const tr = (a, b) => a.localeCompare(b, 'tr', { sensitivity: 'base' });
export const TUM_HIZMETLER = HAM.map((h) => ({ form: 'Parça Değişimi', ...h })).sort((a, b) => tr(a.ad, b.ad));
export const DIGER = { id: 'diger', ad: 'Diğer / emin değilim', alt: 'Bize anlatın', ikon: 'info', form: 'Genel Servis Talebi', tur: 'ariza' };
// Ana sayfadaki kısa liste (öne çıkan hizmetler, A'dan Z'ye)
export const HIZMETLER = [...TUM_HIZMETLER.filter((h) => h.one), DIGER];

// Belirtiler (genel teknik bilgi; kesin teşhis değildir)
const BELIRTILER = [
  ['calismiyor', 'Kombi hiç çalışmıyor'], ['sicak-su', 'Sıcak su vermiyor'], ['petek', 'Petekleri ısıtmıyor'], ['su-akitiyor', 'Su akıtıyor'],
  ['basinc-dusuyor', 'Basınç düşüyor'], ['basinc-yukseliyor', 'Basınç sürekli yükseliyor'], ['ses', 'Ses yapıyor'], ['atesleme', 'Ateşleme yapmıyor'],
  ['hata-kodu', 'Hata kodu veriyor'], ['kapaniyor', 'Sürekli kapanıyor'], ['diger', 'Diğer'],
];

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
  // Model kataloğundaki modellerin kendi kılavuzlarından gelen kodlar
  for (const m of katalog) {
    if (m.kod?.tur !== 'vg2' && m.kod?.tur !== 'vg3') continue;
    const ad = `${BRANDS.find((b) => b.slug === m.marka).name} ${m.ad}`;
    (kodlar[m.marka] ||= []).push(...modelKodlari(m).kodlar.map((c) => [c.code, c.meaning, ad]));
  }
  const modeller = {};
  for (const m of katalog) (modeller[m.marka] ||= []).push(m.ad);
  for (const b of codeBrands) {
    const adlar = b.sources.map((s) => s.models).filter(Boolean).flatMap((x) => x.split(/\s*;\s*/));
    modeller[b.slug] = [...new Set([...(modeller[b.slug] || []), ...adlar])];
  }
  return {
    wa: site.whatsapp.number,
    tel: site.phone.e164,
    hizmet: Object.fromEntries([...TUM_HIZMETLER, DIGER].map((h) => [h.id, [h.ad, h.form, h.tur]])),
    belirti: Object.fromEntries(BELIRTILER),
    markalar: Object.fromEntries(BRANDS.map((b) => [b.slug, b.name])),
    kodlar,
    modeller,
  };
};

const kart = (name, x, type = 'checkbox') => html`<label class="ucret__kart" data-hizmet-ad="${esc(x.ad)}"><input type="${type}" name="${name}" value="${x.id}"><span class="ucret__kart-ic"><span class="ucret__ikon">${icon(x.ikon, 'ico')}</span><span class="ucret__kart-metin"><strong>${x.ad}</strong>${x.alt ? html`<small>${x.alt}</small>` : ''}</span></span></label>`;
const cip = (name, items, type = 'radio') => html`<div class="ucret__cipler">${items.map(
  ([v, t]) => html`<label class="ucret__cip"><input type="${type}" name="${name}" value="${v}"><span>${t}</span></label>`
)}</div>`;

export const ADIMLAR = ['Hizmet', 'Cihaz', 'Durum', 'Bölge', 'Mesaj'];

function sihirbaz() {
  return html`<form class="ucret teklif" id="teklif-sihirbazi" data-ucret novalidate aria-label="Fiyat teklifi talebi">
  <ol class="ucret__ilerleme" aria-hidden="true">${ADIMLAR.map((a, i) => html`<li data-adim-gosterge="${i + 1}"${i === 0 ? ' class="is-aktif"' : ''}><span>${i + 1}</span>${a}</li>`)}</ol>
  <div class="ucret__cubuk" aria-hidden="true"><span data-ucret-cubuk></span></div>
  <p class="sr-only" aria-live="polite" data-ucret-durum></p>

  <fieldset class="ucret__adim is-aktif" data-adim="1">
    <legend class="ucret__baslik"><span class="ucret__no">1</span>Hangi hizmetler için teklif istiyorsunuz?</legend>
    <p class="ucret__alt-not">Birden fazla seçebilirsiniz. Liste A’dan Z’ye sıralıdır.</p>
    <label class="search search--sm teklif__ara">${icon('search', 'ico ico--sm')}<span class="sr-only">Hizmet ara</span><input type="search" placeholder="Hizmet ara (ör. pompa, petek)" autocomplete="off" data-hizmet-ara></label>
    <div class="ucret__secenekler teklif__hizmetler" data-hizmet-liste>${TUM_HIZMETLER.map((h) => kart('hizmet', h))}${kart('hizmet', DIGER)}</div>
    <p class="ucret__bos" data-hizmet-bos hidden>Aradığınız hizmet listede yoksa “Diğer / emin değilim”i seçin; mesajınızda anlatın.</p>
    <p class="ucret__hata" data-hata="hizmet" hidden>Devam etmek için en az bir hizmet seçin.</p>
  </fieldset>

  <fieldset class="ucret__adim" data-adim="2" hidden>
    <legend class="ucret__baslik"><span class="ucret__no">2</span>Kombinizi tanıyalım</legend>
    <div class="ucret__izgara">
      <label class="field"><span class="field__label">Marka</span>
        <select name="marka"><option value="">Marka seçin</option>${BRANDS.map((b) => html`<option value="${b.slug}">${esc(b.name)}</option>`)}<option value="diger">Diğer / bilmiyorum</option></select>
      </label>
      <label class="field"><span class="field__label">Model <small>(biliyorsanız)</small></span>
        <input type="text" name="model" list="ucret-modeller" maxlength="60" autocomplete="off" placeholder="Ör. etiket üzerindeki model adı">
        <datalist id="ucret-modeller"></datalist>
      </label>
    </div>
    <p class="ucret__alt-baslik">Kombi tipi</p>
    ${cip('tip', [['standart', 'Yoğuşmasız (standart)'], ['yogusmali', 'Yoğuşmalı'], ['bilinmiyor', 'Bilmiyorum']])}
    <p class="ucret__alt-baslik">Cihaz yaşı</p>
    ${cip('yas', [['0-5', '0–5 yıl'], ['5-10', '5–10 yıl'], ['10+', '10 yıldan eski'], ['bilinmiyor', 'Bilmiyorum']])}
    <p class="ucret__ipucu">${icon('info', 'ico ico--sm')}Model adı genellikle kombinin alt kapağındaki veya yan yüzündeki etikette yazar.</p>
  </fieldset>

  <fieldset class="ucret__adim" data-adim="3" hidden>
    <legend class="ucret__baslik"><span class="ucret__no">3</span>Biraz daha bilgi</legend>
    <div data-bolum="ariza">
      <p class="ucret__alt-baslik">Kombinizde ne oluyor? <small>(birden fazla seçebilirsiniz)</small></p>
      ${cip('belirti', BELIRTILER, 'checkbox')}
      <label class="field ucret__kod"><span class="field__label">Ekrandaki hata kodu <small>(varsa)</small></span>
        <input type="text" name="kod" list="ucret-kodlar" maxlength="12" autocomplete="off" placeholder="Ör. F.28, E01">
        <datalist id="ucret-kodlar"></datalist>
      </label>
      <div class="ucret__kod-bilgi" data-kod-bilgi hidden></div>
    </div>
    <div data-bolum="bakim" hidden>
      <p class="ucret__alt-baslik">Son bakım ne zaman yapıldı?</p>
      ${cip('sonBakim', [['1yil', '1 yıl içinde'], ['1-2', '1–2 yıl önce'], ['2+', '2 yıldan önce'], ['bilinmiyor', 'Bilmiyorum']])}
    </div>
    <div data-bolum="petek" hidden>
      <div class="ucret__izgara">
        <label class="field"><span class="field__label">Petek sayısı</span>
          <span class="ucret__sayac"><button type="button" data-sayac="-1" aria-label="Azalt">−</button><input name="petekSayisi" type="number" inputmode="numeric" min="1" max="40" value="6"><button type="button" data-sayac="1" aria-label="Artır">+</button></span>
        </label>
        <label class="field"><span class="field__label">Ev büyüklüğü <small>(isteğe bağlı)</small></span>
          <select name="ev"><option value="">Seçin</option><option>1+1</option><option>2+1</option><option>3+1</option><option>4+1 ve üzeri</option><option>Müstakil / dubleks</option></select>
        </label>
      </div>
      <p class="ucret__alt-baslik">Daha önce petek temizliği yapıldı mı?</p>
      ${cip('onceki', [['2yil', 'Son 2 yılda'], ['eski', '2 yıldan önce'], ['hic', 'Hiç yapılmadı'], ['bilinmiyor', 'Bilmiyorum']])}
    </div>
    <div data-bolum="revizyon" hidden>
      <p class="ucret__alt-baslik">Cihaz şu an</p>
      ${cip('calisma', [['calisiyor', 'Sorunsuz çalışıyor'], ['sorunlu', 'Çalışıyor ama sorunlu'], ['calismiyor', 'Çalışmıyor']])}
      <label class="field"><span class="field__label">Bilinen sorunlar veya daha önce değişen parçalar <small>(isteğe bağlı)</small></span>
        <textarea name="gecmis" rows="3" maxlength="300" placeholder="Ör. geçen yıl pompa değişti, zaman zaman basınç düşüyor"></textarea>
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

// Hizmete özel WhatsApp teklif mesajı
export const teklifMesaji = (ad) => `Merhaba, Kombi 7/24 Ankara. ${ad} için fiyat teklifi almak istiyorum.\nKombi markam / modelim: \nİlçem: `;

// A'dan Z'ye tam liste, harfe göre gruplu
function tumListe() {
  const gruplar = [];
  for (const h of TUM_HIZMETLER) {
    const harf = h.ad.charAt(0).toLocaleUpperCase('tr');
    const son = gruplar[gruplar.length - 1];
    if (son && son.harf === harf) son.liste.push(h);
    else gruplar.push({ harf, liste: [h] });
  }
  return html`<nav class="hizmet-az__harfler" aria-label="Harfe göre git">${gruplar.map((g) => html`<a href="#hizmet-${g.harf.toLocaleLowerCase('tr')}">${g.harf}</a>`)}</nav>
  <div class="hizmet-az">${gruplar.map((g) => html`<section class="hizmet-az__grup" id="hizmet-${g.harf.toLocaleLowerCase('tr')}" aria-label="${g.harf} harfi">
    <p class="hizmet-az__harf" aria-hidden="true">${g.harf}</p>
    <ul class="hizmet-az__liste">${g.liste.map((h) => html`<li class="hizmet-az__oge">
      <span class="hizmet-az__ikon">${icon(h.ikon, 'ico')}</span>
      <span class="hizmet-az__metin"><strong>${h.sayfa ? html`<a href="${h.sayfa}">${h.ad}</a>` : h.ad}</strong><small>${h.alt}</small></span>
      <span class="hizmet-az__eylem">
        <a class="hizmet-az__wa" href="${waHref(teklifMesaji(h.ad))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="teklif-liste">${icon('whatsapp', 'ico ico--sm')}<span>Teklif al</span><span class="sr-only">: ${h.ad}</span></a>
        <a class="hizmet-az__form" href="${TEKLIF_YOLU}?hizmet=${h.id}" data-track="ucret_click" data-loc="teklif-liste" aria-label="${h.ad}: teklif formuyla ayrıntı ekleyin">${icon('form', 'ico ico--sm')}</a>
      </span>
    </li>`)}</ul>
  </section>`)}</div>`;
}

const SSS = [
  { q: 'Fiyat teklifini nasıl alırım?', a: 'Teklif istediğiniz hizmetleri seçin, kombinizin markasını ve ilçenizi belirtin. Talebiniz hazır bir mesaj olarak WhatsApp’ta açılır; göndermeniz yeterlidir. Mesajı aldıktan sonra size dönüş yapar, teklifimizi iletiriz.' },
  { q: 'Teklif için hangi bilgiler gerekli?', a: 'Kombinin markası ve modeli, varsa ekrandaki hata kodu, yaşadığınız sorun ve ilçeniz yeterlidir. Model etiketinin ya da ekranın fotoğrafını WhatsApp’tan eklerseniz daha isabetli teklif verebiliriz.' },
  { q: 'Kesin ücret ne zaman belli olur?', a: 'Kesin ücret, cihaz görüldükten sonra arızanın, parça ihtiyacının ve işçiliğin netleşmesiyle belirlenir ve işlemden önce size bildirilir. Onayınız olmadan işlem yapılmaz, parça değiştirilmez.' },
  { q: 'Aynı hizmetin ücreti neden kombiden kombiye değişir?', a: 'Kombinin markası, modeli ve kapasitesi, yoğuşmalı olup olmaması, cihazın yaşı ve durumu, parça ihtiyacı ve adresinizin merkezimize uzaklığı ücreti etkiler. Bu yüzden teklifi kombinizin bilgilerine göre veriyoruz.' },
  { q: 'Hata kodum listede yoksa ne yapmalıyım?', a: 'Kodu ve kombinizin modelini WhatsApp mesajınıza yazın ya da ekranın fotoğrafını gönderin. Aynı kod farklı modellerde farklı anlama gelebildiğinden kodu modelinizin kılavuzuna göre değerlendiririz.' },
  { q: 'Kombi revizyonuna neler dahil?', a: 'Revizyon, cihazın durumuna göre kapsamlı bakım, yıpranan parçaların kontrolü ve onayınızla gerekli parçaların yenilenmesini kapsar. Her cihazda aynı parçalar değişmez; yapılacak işlemler ve kapsam cihaz görüldükten sonra size açıklanır.' },
];

export function ucretPage() {
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Fiyat Teklifi', path: TEKLIF_YOLU }];
  const body = html`<section class="phero phero--light phero--compact ucret-hero">
  <div class="wrap">${breadcrumbs(crumbs)}
    <h1>Kombi Servisi Fiyat Teklifi Alın</h1>
    <p class="phero__lead">Hizmetleri, kombinizi ve ilçenizi seçin; teklif talebiniz hazır bir WhatsApp mesajı olarak açılsın. <strong>Kesin ücret cihaz görüldükten sonra, işlemden önce bildirilir.</strong></p>
    <p class="ucret-hero__baglanti"><a class="link-strong" href="#hizmetler">${icon('book', 'ico ico--sm')}Verdiğimiz bütün hizmetler (A’dan Z’ye)</a></p>
  </div>
</section>
<section class="section section--tight ucret-bolum" aria-label="Teklif formu">
  <div class="wrap ucret-duzen">
    ${sihirbaz()}
    <aside class="ucret-yan">
      <figure class="ucret-yan__gorsel">${sahneImg('sayfa-servis-kaydi')}</figure>
      <h2 class="ucret-yan__baslik">Teklif nasıl verilir?</h2>
      <ol class="steps-inline">
        <li>Hizmetleri ve kombi bilgilerinizi seçin; mesajınız hazırlanır.</li>
        <li>Mesajı WhatsApp’tan gönderin. Talebinizi inceleyip size teklifimizi iletiriz.</li>
        <li>Teknisyenimiz kombinizi yerinde inceler. Kesin ücret işlemden önce bildirilir; onayınız olmadan işlem yapılmaz.</li>
      </ol>
      <div class="aside-call"><p>Hemen konuşmak isterseniz</p>${callBtn({ cls: 'btn btn--navy btn--block', loc: 'ucret-yan' })}</div>
    </aside>
  </div>
</section>
<section class="section section--alt" id="hizmetler" aria-labelledby="hizmetler-baslik">
  <div class="wrap">
    <div class="section__head"><h2 id="hizmetler-baslik">Verdiğimiz bütün hizmetler: A’dan Z’ye</h2>
      <p class="section__intro">Ankara’da tüm marka ve model kombiler için bakım, onarım, revizyon, parça değişimi ve petek temizliği. Bir hizmetin yanındaki “Teklif al” bağlantısı, o hizmet için hazır bir WhatsApp mesajı açar.</p></div>
    ${tumListe()}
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
    description: 'Kombi bakımı, tamiri, revizyon, anakart, petek temizliği ve parça değişimi için WhatsApp’tan fiyat teklifi alın. Ankara’da verdiğimiz bütün kombi servis hizmetleri A’dan Z’ye.',
    body,
    crumbs,
    pageType: 'tool',
    schema: [faqSchema(SSS)],
    extraScripts: ['ucret'],
  });
}
