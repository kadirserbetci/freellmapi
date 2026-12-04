// Kombi servis ücreti hesaplayıcı (/servis-ucreti-hesapla/) ve şeffaf fiyat rehberi.
// Tek veri kaynağı: content/fiyatlar.json. Onaylanmamış (taslak) tutarlar yalnızca TASLAK_FIYAT=1 ile
// yapılan derlemede (önizleme) görünür; canlı derlemede tutarı boşaltılır ve "Teklif alın" yazılır.
import { readFileSync } from 'node:fs';
import { site } from '../config.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, faqSchema } from './layout.mjs';
import { breadcrumbs, ctaTrio, callBtn, faqList, sahneImg } from './components.mjs';
import { BRANDS } from '../content/markalar.mjs';
import { brands as codeBrands } from '../../content/hata-kodlari.mjs';
import { kb } from '../../content/bilgi-merkezi.mjs';
import { modeller as katalog } from '../../content/modeller.mjs';
import { modelKodlari } from './modeller.mjs';

export const UCRET_YOLU = '/servis-ucreti-hesapla/';
export const TASLAK_GOSTER = process.env.TASLAK_FIYAT === '1';

const ham = JSON.parse(readFileSync(new URL('../../content/fiyatlar.json', import.meta.url), 'utf8'));

// Görünürlük: onaylı her zaman, taslak yalnızca önizlemede. Diğerlerinde tutar gizlenir.
const gorunur = (k) => k.durum === 'onayli' || (TASLAK_GOSTER && k.durum === 'taslak');
const temizle = (k) => (gorunur(k) ? { ...k, taslak: k.durum !== 'onayli' } : { ...k, min: null, max: null, taslak: false });
export const fiyat = {
  ...ham,
  hizmetler: ham.hizmetler.map(temizle),
  parcalar: ham.parcalar.map(temizle),
  ulasim: ham.ulasim.map(temizle),
  paketler: ham.paketler.map((p) => (gorunur(p) ? { ...p, taslak: p.durum !== 'onayli' } : { ...p, indirimYuzde: 0, taslak: false })),
  petek: gorunur(ham.petek) ? { ...ham.petek, taslak: ham.petek.durum !== 'onayli' } : { ...ham.petek, petekBasiMin: null, petekBasiMax: null, taslak: false },
};
export const taslakVar = [fiyat.hizmetler, fiyat.parcalar, fiyat.ulasim, fiyat.paketler, [fiyat.petek]].some((l) => l.some((k) => k.taslak));

const TL = (n) => (n == null ? '' : n.toLocaleString('tr-TR'));
const aralik = (k) => (k.min == null ? 'Teklif alın' : k.min === 0 && k.max === 0 ? 'Ek ücret yok' : k.min === k.max ? `${TL(k.min)} TL` : `${TL(k.min)} – ${TL(k.max)} TL`);
const rozet = (k) => (k.taslak ? html`<span class="fiyat-rozet" title="Piyasa araştırmasına dayanan taslak tutar; işletme onayı bekliyor">TASLAK</span>` : '');

// Parça sayfası adresleri (bilgi merkezi) ve hata kodlarındaki parça adlarının fiyat kalemlerine eşlemesi
const parcaSayfasi = Object.fromEntries((kb.categories.find((c) => c.slug === 'kombi-parcalari')?.items || []).map((a) => [a.slug, a.path]));
export const PARCA_FIYAT = {
  'ana-esanjor': 'esanjor', 'plakali-esanjor': 'plakali-esanjor', 'sirkulasyon-pompasi': 'pompa', 'genlesme-tanki': 'genlesme-tanki',
  'uc-yollu-vana': 'uc-yollu-vana', 'gaz-valfi': 'gaz-valfi', 'fan-motoru': 'fan', 'ntc-sensoru': 'ntc', 'sicaklik-sensorleri': 'ntc',
  'akis-turbini': 'akis-sensoru', 'debi-sensoru': 'akis-sensoru', 'su-akis-anahtari': 'akis-sensoru', 'emniyet-ventili': 'emniyet-ventili',
  'otomatik-hava-purjoru': 'hava-purjoru', 'atesleme-elektrodu': 'elektrot', 'iyonizasyon-elektrodu': 'elektrot', 'alev-algilama-sistemi': 'elektrot',
  'elektronik-ana-kart': 'anakart-tamiri', 'bruler': 'brulor', 'su-basinc-sensoru': 'basinc-sensoru', 'kondens-sifonu': 'yogusma-sifonu', 'yogusma-gideri': 'yogusma-sifonu',
};
const FIYAT_PARCA_SAYFA = {
  esanjor: 'ana-esanjor', 'plakali-esanjor': 'plakali-esanjor', pompa: 'sirkulasyon-pompasi', 'genlesme-tanki': 'genlesme-tanki', 'uc-yollu-vana': 'uc-yollu-vana',
  'gaz-valfi': 'gaz-valfi', fan: 'fan-motoru', ntc: 'ntc-sensoru', 'akis-sensoru': 'debi-sensoru', 'emniyet-ventili': 'emniyet-ventili', 'hava-purjoru': 'otomatik-hava-purjoru',
  elektrot: 'atesleme-elektrodu', 'basinc-sensoru': 'su-basinc-sensoru', 'yogusma-sifonu': 'kondens-sifonu', brulor: 'bruler', 'esanjor-temizlik': 'ana-esanjor',
};

// Sihirbazın seçenekleri. "f": hesapta kullanılan fiyat kalemi.
export const HIZMETLER = [
  { id: 'bakim', ad: 'Kombi bakımı', alt: 'Yıllık bakım ve kontrol', ikon: 'wrench', form: 'Kombi Yıllık Bakımı' },
  { id: 'tamir', ad: 'Kombi tamiri', alt: 'Arıza onarımı', ikon: 'gear', form: 'Kombi Tamiri / Onarım' },
  { id: 'tespit', ad: 'Arıza tespiti', alt: 'Sorunun belirlenmesi', ikon: 'search', form: 'Kombi Arıza Tespiti' },
  { id: 'revizyon', ad: 'Kombi revizyonu', alt: 'Kapsamlı yenileme', ikon: 'cycle', form: 'Kombi Revizyonu' },
  { id: 'anakart-tamiri', ad: 'Anakart tamiri', alt: 'Elektronik kart onarımı', ikon: 'code', form: 'Kombi Anakart Tamiri' },
  { id: 'anakart-degisimi', ad: 'Anakart değişimi', alt: 'Yeni kart takılması', ikon: 'code', form: 'Kombi Anakart Tamiri' },
  { id: 'petek', ad: 'Petek temizliği', alt: 'Makineli tesisat temizliği', ikon: 'radiator', form: 'Petek Temizliği' },
  { id: 'kis-hazirlik', ad: 'Bakım + petek temizliği', alt: 'Kışa Hazırlık Paketi', ikon: 'heat', form: 'Kombi Yıllık Bakımı' },
  { id: 'revizyon-bakim', ad: 'Revizyon + bakım', alt: 'Tek ziyarette', ikon: 'board', form: 'Kombi Revizyonu' },
  { id: 'parca', ad: 'Parça değişimi', alt: 'Pompa, fan, vana…', ikon: 'pipe', form: 'Parça Değişimi' },
  { id: 'diger', ad: 'Diğer / emin değilim', alt: 'Bize anlatın', ikon: 'info', form: 'Genel Servis Talebi' },
];
// Belirti → olası işlemler (genel teknik bilgi; kesin teşhis değildir)
export const BELIRTILER = [
  { id: 'calismiyor', ad: 'Kombi hiç çalışmıyor', olasi: ['anakart-tamiri'] },
  { id: 'sicak-su', ad: 'Sıcak su vermiyor', olasi: ['uc-yollu-vana', 'plakali-esanjor', 'akis-sensoru'] },
  { id: 'petek', ad: 'Petekleri ısıtmıyor', olasi: ['pompa', 'uc-yollu-vana'] },
  { id: 'su-akitiyor', ad: 'Su akıtıyor', olasi: ['emniyet-ventili', 'genlesme-tanki', 'hava-purjoru'] },
  { id: 'basinc-dusuyor', ad: 'Basınç düşüyor', olasi: ['genlesme-tanki', 'emniyet-ventili'] },
  { id: 'basinc-yukseliyor', ad: 'Basınç sürekli yükseliyor', olasi: ['plakali-esanjor', 'genlesme-tanki'] },
  { id: 'ses', ad: 'Ses yapıyor', olasi: ['pompa', 'fan', 'esanjor-temizlik'] },
  { id: 'atesleme', ad: 'Ateşleme yapmıyor', olasi: ['elektrot', 'gaz-valfi', 'anakart-tamiri'] },
  { id: 'hata-kodu', ad: 'Hata kodu veriyor', olasi: [] },
  { id: 'kapaniyor', ad: 'Sürekli kapanıyor', olasi: ['fan', 'ntc', 'yogusma-sifonu'] },
  { id: 'diger', ad: 'Diğer', olasi: [] },
];

// İstemcinin ihtiyaç duyduğu sıkıştırılmış veri (sayfaya JSON olarak gömülür)
const veri = () => {
  const kodlar = {};
  for (const b of codeBrands) {
    const tablolar = b.groups ? b.groups.map((g) => ({ ...g, sources: b.sources })) : [{ codes: b.codes, sources: b.sources }];
    kodlar[b.slug] = tablolar.flatMap((t) => {
      const kapsam = t.title || (t.sources || []).map((s) => s.models).filter(Boolean).join(', ');
      return (t.codes || []).map((c) => [c.code, c.meaning, PARCA_FIYAT[c.part] || '', kapsam]);
    });
  }
  // Model kataloğundaki modellerin kendi kılavuzlarından gelen kodlar (marka tablosunda olmayanlar)
  for (const m of katalog) {
    if (m.kod?.tur !== 'vg2' && m.kod?.tur !== 'vg3') continue;
    const ad = `${BRANDS.find((b) => b.slug === m.marka).name} ${m.ad}`;
    (kodlar[m.marka] ||= []).push(...modelKodlari(m).kodlar.map((c) => [c.code, c.meaning, PARCA_FIYAT[c.part] || '', ad]));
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
    yuvarlama: fiyat.yuvarlama,
    kdvDahil: fiyat.kdvDahil,
    hizmetler: Object.fromEntries(fiyat.hizmetler.map((k) => [k.id, [k.min, k.max, k.taslak ? 1 : 0, k.ad]])),
    parcalar: Object.fromEntries(fiyat.parcalar.map((k) => [k.id, [k.min, k.max, k.taslak ? 1 : 0, k.ad]])),
    petek: [fiyat.petek.petekBasiMin, fiyat.petek.petekBasiMax, fiyat.petek.taslak ? 1 : 0, fiyat.petek.asgariPetek, fiyat.petek.buyukPetekKatsayi, fiyat.petek.ilkTemizlikKatsayi],
    paket: Object.fromEntries(fiyat.paketler.map((p) => [p.id, [p.indirimYuzde || 0, p.taslak ? 1 : 0]])),
    ulasim: Object.fromEntries(fiyat.ulasim.map((k) => [k.id, [k.min, k.max, k.taslak ? 1 : 0]])),
    bolgeler: Object.fromEntries(fiyat.bolgeler.map((b) => [b.ilce, [b.kademe, b.km]])),
    hizmetAd: Object.fromEntries(HIZMETLER.map((h) => [h.id, [h.ad, h.form]])),
    belirti: Object.fromEntries(BELIRTILER.map((b) => [b.id, [b.ad, b.olasi]])),
    markalar: Object.fromEntries(BRANDS.map((b) => [b.slug, b.name])),
    kodlar,
    modeller,
  };
};

const radyo = (name, items, { cls = '', required = false } = {}) => html`<div class="ucret__secenekler ${cls}">${items.map(
  (x, i) => html`<label class="ucret__kart"><input type="radio" name="${name}" value="${x.id}"${required && i === 0 ? ' required' : ''}><span class="ucret__kart-ic">${x.ikon ? html`<span class="ucret__ikon">${icon(x.ikon, 'ico')}</span>` : ''}<span class="ucret__kart-metin"><strong>${x.ad}</strong>${x.alt ? html`<small>${x.alt}</small>` : ''}</span></span></label>`
)}</div>`;
const cip = (name, items, type = 'radio') => html`<div class="ucret__cipler">${items.map(
  ([v, t]) => html`<label class="ucret__cip"><input type="${type}" name="${name}" value="${v}"><span>${t}</span></label>`
)}</div>`;

export const ADIMLAR = ['Hizmet', 'Cihaz', 'Durum', 'Bölge', 'Sonuç'];

function sihirbaz() {
  return html`<form class="ucret" id="ucret-sihirbazi" data-ucret novalidate aria-label="Servis ücreti hesaplayıcı">
  <ol class="ucret__ilerleme" aria-hidden="true">${ADIMLAR.map((a, i) => html`<li data-adim-gosterge="${i + 1}"${i === 0 ? ' class="is-aktif"' : ''}><span>${i + 1}</span>${a}</li>`)}</ol>
  <div class="ucret__cubuk" aria-hidden="true"><span data-ucret-cubuk></span></div>
  <p class="sr-only" aria-live="polite" data-ucret-durum></p>

  <fieldset class="ucret__adim is-aktif" data-adim="1">
    <legend class="ucret__baslik"><span class="ucret__no">1</span>Hangi hizmete ihtiyacınız var?</legend>
    ${radyo('hizmet', HIZMETLER, { cls: 'ucret__secenekler--hizmet', required: true })}
    <p class="ucret__hata" data-hata="hizmet" hidden>Devam etmek için bir hizmet seçin.</p>
  </fieldset>

  <fieldset class="ucret__adim" data-adim="2" hidden>
    <legend class="ucret__baslik"><span class="ucret__no">2</span>Kombinizi tanıyalım</legend>
    <div class="ucret__izgara">
      <label class="field"><span class="field__label">Marka</span>
        <select name="marka"><option value="">Marka seçin</option>${BRANDS.map((b) => html`<option value="${b.slug}">${esc(b.name)}</option>`)}<option value="diger">Diğer / bilmiyorum</option></select>
      </label>
      <label class="field"><span class="field__label">Model <small>(biliyorsanız)</small></span>
        <input name="model" list="ucret-modeller" maxlength="60" autocomplete="off" placeholder="Ör. etiket üzerindeki model adı">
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
    <legend class="ucret__baslik"><span class="ucret__no">3</span><span data-durum-baslik>Kombinizin durumu</span></legend>
    <div data-bolum="belirti">
      <p class="ucret__alt-baslik">Ne oluyor? <small>(birden fazla seçebilirsiniz)</small></p>
      ${cip('belirti', BELIRTILER.map((b) => [b.id, b.ad]), 'checkbox')}
      <label class="field ucret__kod"><span class="field__label">Ekrandaki hata kodu <small>(varsa)</small></span>
        <input name="kod" list="ucret-kodlar" maxlength="12" autocomplete="off" placeholder="Ör. F.28, E01">
        <datalist id="ucret-kodlar"></datalist>
      </label>
      <div class="ucret__kod-bilgi" data-kod-bilgi hidden></div>
    </div>
    <div data-bolum="parca" hidden>
      <p class="ucret__alt-baslik">Hangi parça? <small>(biliyorsanız)</small></p>
      ${cip('parca', fiyat.parcalar.map((p) => [p.id, p.ad.replace(/ değişimi$/, '')]), 'checkbox')}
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
      <p class="ucret__alt-baslik">Petek boyu</p>
      ${cip('petekBoyu', [['standart', 'Standart'], ['buyuk', 'Büyük / uzun']])}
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
    <div data-bolum="bakim" hidden>
      <p class="ucret__alt-baslik">Son bakım ne zaman yapıldı?</p>
      ${cip('sonBakim', [['1yil', '1 yıl içinde'], ['1-2', '1–2 yıl önce'], ['2+', '2 yıldan önce'], ['bilinmiyor', 'Bilmiyorum']])}
    </div>
  </fieldset>

  <fieldset class="ucret__adim" data-adim="4" hidden>
    <legend class="ucret__baslik"><span class="ucret__no">4</span>Kombiniz hangi ilçede?</legend>
    <div class="ucret__secenekler ucret__secenekler--ilce">${fiyat.bolgeler.map(
      (b) => html`<label class="ucret__kart ucret__kart--ilce"><input type="radio" name="ilce" value="${b.ilce}"><span class="ucret__kart-ic">${icon('pin', 'ico')}<span class="ucret__kart-metin"><strong>${b.ilce}</strong><small>Merkeze yaklaşık ${b.km} km</small></span></span></label>`
    )}<label class="ucret__kart ucret__kart--ilce"><input type="radio" name="ilce" value="Diğer"><span class="ucret__kart-ic">${icon('map', 'ico')}<span class="ucret__kart-metin"><strong>Diğer ilçe</strong><small>Ankara içi, sorunuz</small></span></span></label></div>
    <p class="ucret__hata" data-hata="ilce" hidden>Devam etmek için ilçenizi seçin.</p>
    <label class="field ucret__mahalle"><span class="field__label">Mahalle <small>(isteğe bağlı)</small></span><input name="mahalle" maxlength="60" autocomplete="address-level4" placeholder="Ör. Etlik"></label>
    <p class="ucret__ipucu">${icon('route', 'ico ico--sm')}Hizmet merkezimiz Keçiören’dedir; mesafe ulaşım bedelini etkileyebilir.</p>
  </fieldset>

  <section class="ucret__adim ucret__sonuc" data-adim="5" hidden aria-labelledby="ucret-sonuc-baslik" tabindex="-1">
    <h2 class="ucret__baslik" id="ucret-sonuc-baslik"><span class="ucret__no">${icon('check', 'ico ico--sm')}</span>Yaklaşık ücret aralığınız</h2>
    <div data-sonuc></div>
  </section>

  <div class="ucret__gezinti">
    <button type="button" class="btn btn--outline" data-geri hidden>${icon('chev-r', 'ico ico--sm ico--flip')}<span>Geri</span></button>
    <button type="button" class="btn btn--ember" data-ileri><span>Devam</span>${icon('chev-r', 'ico ico--sm')}</button>
    <button type="button" class="btn btn--ghost" data-yeniden hidden>${icon('cycle', 'ico ico--sm')}<span>Yeniden hesapla</span></button>
  </div>
  <noscript><p class="callout callout--info">Hesaplayıcı JavaScript gerektirir. Aşağıdaki fiyat rehberine göz atabilir ya da <a href="${`https://wa.me/${site.whatsapp.number}`}">WhatsApp’tan</a> teklif isteyebilirsiniz.</p></noscript>
</form>
<script type="application/json" id="ucret-verisi">${JSON.stringify(veri()).replace(/</g, '\\u003c')}</script>`;
}

const satir = (k, href) => html`<li class="fiyat-rehber__satir"><span class="fiyat-rehber__ad">${href ? html`<a href="${href}">${esc(k.ad)}</a>` : esc(k.ad)}${rozet(k)}</span><span class="fiyat-rehber__tutar${k.min == null ? ' is-bos' : ''}">${aralik(k)}</span></li>`;

function rehber() {
  const p = fiyat.petek;
  const petekSatir = { ad: `${p.ad} (petek başına)`, min: p.petekBasiMin, max: p.petekBasiMax, taslak: p.taslak };
  const hizmetHref = { bakim: '/hizmetler/kombi-bakimi/', 'bakim-yogusmali': '/hizmetler/kombi-bakimi/', revizyon: '/hizmetler/kombi-revizyonu/', 'anakart-tamiri': '/hizmetler/kombi-anakart-tamiri/', tespit: '/hizmetler/kombi-ariza-tespiti/' };
  return html`<div class="fiyat-rehber">
    <article class="fiyat-rehber__kutu">
      <h3>${icon('wrench', 'ico')}Bakım, onarım ve revizyon</h3>
      <ul>${fiyat.hizmetler.map((k) => satir(k, hizmetHref[k.id]))}${satir(petekSatir, '/hizmetler/petek-temizligi/')}</ul>
    </article>
    <article class="fiyat-rehber__kutu">
      <h3>${icon('gear', 'ico')}Parça değişimleri <small>(parça + işçilik)</small></h3>
      <ul>${fiyat.parcalar.map((k) => satir(k, parcaSayfasi[FIYAT_PARCA_SAYFA[k.id]]))}</ul>
    </article>
    <article class="fiyat-rehber__kutu">
      <h3>${icon('tag', 'ico')}Paketler</h3>
      <ul>${fiyat.paketler.map((x) => html`<li class="fiyat-rehber__satir"><span class="fiyat-rehber__ad"><strong>${esc(x.ad)}</strong>${rozet(x)}<small>${esc(x.icerik)}</small></span><span class="fiyat-rehber__tutar">${x.indirimYuzde ? `%${x.indirimYuzde} paket indirimi` : '—'}</span></li>`)}</ul>
      <h3>${icon('route', 'ico')}Bölgeye göre ulaşım</h3>
      <ul>${fiyat.ulasim.map((k) => satir(k))}</ul>
      <p class="fiyat-rehber__ilceler">${fiyat.bolgeler.map((b) => html`<span>${b.ilce} <em>${b.km} km</em></span>`)}</p>
    </article>
  </div>`;
}

const SSS = [
  { q: 'Hesaplayıcının gösterdiği ücret kesin mi?', a: 'Hayır. Hesaplayıcı seçtiğiniz hizmete, cihaz bilgilerine ve ilçenize göre yaklaşık bir aralık gösterir. Kesin ücret, cihaz görüldükten sonra arızanın, parça ihtiyacının ve işçiliğin netleşmesiyle belirlenir ve işlemden önce size bildirilir. Onayınız olmadan işlem yapılmaz.' },
  { q: 'Aynı parça için neden fiyat aralığı bu kadar geniş?', a: 'Parça fiyatı kombinin markasına, modeline ve kapasitesine göre değişir. Orijinal, muadil ya da onarılmış parça seçeneği ve parçanın bulunabilirliği de fiyatı etkiler. Model bilgisini paylaşırsanız daha dar bir aralık söyleyebiliriz.' },
  { q: 'Petek temizliği ücreti nasıl hesaplanır?', a: 'Petek temizliği ücreti çoğunlukla petek sayısına göre belirlenir. Petek boyu, tesisatın kirlilik durumu ve daha önce temizlik yapılıp yapılmadığı süreyi ve kullanılacak malzemeyi etkiler. Kombi bakımıyla birlikte yaptırıldığında paket olarak teklif verilir.' },
  { q: 'Hata kodum listede yoksa ne yapmalıyım?', a: 'Kodu ve kombinizin modelini WhatsApp’tan yazın ya da ekranın fotoğrafını gönderin. Aynı kod farklı modellerde farklı anlama gelebildiğinden kodu modelinizin kılavuzuna göre değerlendiririz.' },
  { q: 'Kombi revizyonuna neler dahil?', a: 'Revizyon, cihazın durumuna göre kapsamlı bakım, yıpranan parçaların kontrolü ve onayınızla gerekli parçaların yenilenmesini kapsar. Her cihazda aynı parçalar değişmez; yapılacak işlemler ve kapsam cihaz görüldükten sonra size açıklanır.' },
];

export function ucretPage() {
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Servis Ücreti Hesaplayıcı', path: UCRET_YOLU }];
  const body = html`<section class="phero phero--light phero--compact ucret-hero">
  <div class="wrap">${breadcrumbs(crumbs)}
    <p class="eyebrow">Şeffaf ücret · 4 soruda</p>
    <h1>Kombi Servis Ücreti Hesaplayıcı</h1>
    <p class="phero__lead">Hizmeti, kombinizi ve ilçenizi seçin; yaklaşık ücret aralığını hemen görün. <strong>Kesin ücret cihaz görüldükten sonra, işlemden önce bildirilir.</strong></p>
    ${taslakVar ? html`<p class="callout callout--taslak">${icon('alert', 'ico')}<span><strong>Önizleme:</strong> “TASLAK” işaretli tutarlar 2026 piyasa araştırmasına dayanır ve işletme onayı bekler. Canlı sitede yalnızca işletmenin onayladığı tutarlar gösterilir.</span></p>` : ''}
  </div>
</section>
<section class="section section--tight ucret-bolum" aria-label="Hesaplayıcı">
  <div class="wrap ucret-duzen">
    ${sihirbaz()}
    <aside class="ucret-yan">
      <figure class="ucret-yan__gorsel">${sahneImg('sayfa-servis-kaydi')}</figure>
      <h2 class="ucret-yan__baslik">Ücret nasıl kesinleşir?</h2>
      <ol class="steps-inline">
        <li>Hesaplayıcıdan yaklaşık aralığı görün, talebinizi WhatsApp’tan gönderin.</li>
        <li>Teknisyenimiz kombinizi yerinde inceler, arızayı ve parça ihtiyacını belirler.</li>
        <li>Kesin ücret işlemden önce size bildirilir; onayınız olmadan işlem yapılmaz.</li>
      </ol>
      <div class="aside-call"><p>Hemen konuşmak isterseniz</p>${callBtn({ cls: 'btn btn--navy btn--block', loc: 'ucret-yan' })}</div>
    </aside>
  </div>
</section>
<section class="section section--alt" id="fiyat-rehberi" aria-labelledby="fiyat-rehberi-baslik">
  <div class="wrap">
    <div class="section__head"><p class="eyebrow">Şeffaf Fiyat Rehberi</p><h2 id="fiyat-rehberi-baslik">Hizmet ve parça değişimi ücret aralıkları</h2>
      <p class="section__intro">Aralıklar parça ve işçiliği birlikte gösterir. “Teklif alın” yazan kalemlerde ücret, cihaz ve parça bilgisine göre ayrıca bildirilir.${fiyat.guncelleme ? ` Son güncelleme: ${fiyat.guncelleme.split('-').reverse().join('.')}.` : ''}</p></div>
    ${rehber()}
  </div>
</section>
<section class="section" aria-labelledby="etken-baslik">
  <div class="wrap ucret-etken">
    <div><p class="eyebrow">Fiyatı neler etkiler?</p><h2 id="etken-baslik">Aynı hizmet neden farklı ücretlendirilebilir?</h2>
      <p class="muted">Telefonda tek bir rakam söylemek yerine kombinizi görüp ne yapılması gerektiğini açıklıyoruz. Ücreti belirleyen başlıca etkenler şunlardır:</p></div>
    <ul class="ucret-etken__liste">${fiyat.etkenler.map((e) => html`<li>${icon('check', 'ico ico--sm')}<span>${esc(e)}</span></li>`)}</ul>
  </div>
</section>
<section class="section section--alt" aria-labelledby="ucret-sss-baslik">
  <div class="wrap wrap--narrow"><h2 id="ucret-sss-baslik">Ücretlerle ilgili sık sorulan sorular</h2>${faqList(SSS, { idPrefix: 'ucret' })}
    ${ctaTrio({ loc: 'ucret-sss', waMsg: 'Merhaba, kombim için fiyat teklifi almak istiyorum.' })}
  </div>
</section>`;
  return page({
    path: UCRET_YOLU,
    title: 'Kombi Servis Ücreti Hesaplama | Kombi 7/24 Ankara',
    description: 'Kombi bakımı, tamiri, revizyon, anakart tamiri ve petek temizliği için yaklaşık ücret aralığını hesaplayın. Marka, model, arıza ve ilçeye göre Ankara kombi servisi ücretleri.',
    body,
    crumbs,
    pageType: 'tool',
    schema: [faqSchema(SSS)],
    extraScripts: ['ucret'],
  });
}
