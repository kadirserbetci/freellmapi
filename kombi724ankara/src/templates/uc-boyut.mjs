// 3D sahneler: ana ekrandaki kombi, etkileşimli anatomi ve ısıtma sistemi.
// Her sahne önce saydam zeminli yüksek kaliteli posterle gelir (JS ve WebGL gerekmez). Uygun cihazda
// src/assets/js/sahne3d.js canlı modeli yükler ve posterin yerine geçirir; kameralar aynı olduğu için geçiş görünmez.
import { esc, html } from '../lib/html.mjs';
import { serviceBySlug } from '../content/services.mjs';
import { UC_PARCALAR, ucParca } from '../content/uc-parcalar.mjs';
import { icon } from './icons.mjs';
import { img, waHref } from './components.mjs';
import { assets } from './layout.mjs';

const KB = '/kombi-teknik-bilgi-merkezi/';
const kaynak = () => (assets.uc ? html` data-motor="${assets.uc.motor}" data-model="${assets.uc.model}" data-doku="${assets.uc.doku}" data-golge="${assets.uc.golge}" data-sistem="${assets.uc.sistem}"` : '');

const sahne = (tur, { poster, cls = '', ic = '', etiket }) => html`<div class="uc uc--${tur}${cls ? ' ' + cls : ''}" data-uc="${tur}"${kaynak()}${etiket ? html` tabindex="0" role="application" aria-label="${etiket}"` : ''}>
  ${poster}
  <canvas class="uc__tuval" width="1" height="1" aria-hidden="true"></canvas>
  ${ic}
  <button class="uc__ac" type="button" hidden data-uc-ac>${icon('kup')}<span>3D modeli aç</span></button>
</div>`;

/** Ana ekran: gece ışığında, kapağı açık ve alevi yanan kombi. Oda, teknisyen ve kapak katmanları anaekran.mjs ile ana.css'tedir. */
export const kahramanSahne = (sizes) => sahne('kahraman', {
  poster: img('gece-kombi', 'Kapağı açık duvar tipi yoğuşmalı kombi: saydam kapağın ardında yanan alev, eşanjör, fan, pompa, gaz valfi ve kontrol kartı', { sizes, loading: 'eager', cls: 'uc__poster' }),
});

const parcaMesaj = (p) => `Merhaba, kombimin ${p.ile} ilgili bir sorun olduğunu düşünüyorum. Kontrol için servis desteği almak istiyorum.`;

const parcaPanel = (p, { ilk, H, sayfa, kb }) => {
  const h = serviceBySlug[p.hizmet];
  return html`<article class="pkart" id="parca-${p.ad}" data-parca-panel="${p.ad}"${ilk ? '' : ' hidden'}>
        <div class="pkart__bas">
          <div><${H} class="pkart__ad">${p.isim}</${H}><p class="pkart__kisa">${p.kisa}</p></div>
          ${img(`uc-parca-${p.ad}`, '', { sizes: '132px', cls: 'pkart__resim' })}
        </div>
        <p class="pkart__gorev">${p.gorev}</p>
        <p class="pkart__alt">Arızalandığında görülebilenler</p>
        <ul class="pkart__belirti">${p.belirtiler.map((b) => html`<li>${b}</li>`)}</ul>
        ${p.uyari ? html`<p class="pkart__uyari">${icon('alert')}<span>${p.uyari}</span></p>` : ''}
        <div class="pkart__yol">
          <a class="btn btn--wa btn--sm" href="${waHref(parcaMesaj(p))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="anatomi-${p.ad}">${icon('whatsapp')}<span>Bu parça için yazın</span></a>
          ${h.slug === sayfa ? '' : html`<a class="link-strong" href="/hizmetler/${h.slug}/">${h.name}${icon('chev-r', 'ico ico--sm')}</a>`}
          ${p.kb === kb ? '' : html`<a class="link-strong" href="${KB}kombi-parcalari/${p.kb}/">Ayrıntılı bilgi${icon('chev-r', 'ico ico--sm')}</a>`}
        </div>
      </article>`;
};

/**
 * Etkileşimli anatomi. parcalar verilirse yalnız o bileşenler listelenir (hizmet ve parça sayfaları).
 * sayfa / kb: bulunulan hizmet ya da parça sayfası; parça kartı o sayfaya yeniden bağlanmaz. İlk sıradaki parça açılışta seçilir.
 * tur: 'gece' → işletmenin sitesindeki gibi lacivert pano (hizmet sayfalarında üst bölümün hemen altında).
 * JS yoksa bütün bileşen metinleri alt alta görünür (@media (scripting: none)).
 */
export const anatomiBolumu = ({
  id = 'kombinin-ici', baslik = 'Kombinizin İçinde Neler Var?', metin = 'Kombinizin çalışma prensibini ve temel bileşenlerini keşfedin.',
  parcalar = UC_PARCALAR.map((p) => p.ad), seviye = 2, ozet = '', tur = '', sayfa = '', kb = '',
} = {}) => {
  const liste = parcalar.map((a) => ucParca[a]);
  const H = `h${seviye + 1}`;
  return html`<section class="anatomi${tur ? ` anatomi--${tur}` : ''}" id="${id}" aria-labelledby="${id}-baslik" data-anatomi data-kapak="acik" data-ayrik="0">
  <div class="wrap">
    <div class="ikibas">
      <h${seviye} id="${id}-baslik">${baslik}</h${seviye}>
      <p>${metin}</p>
    </div>
    ${ozet}
    <div class="anatomi__ic">
      <div class="anatomi__sahne">
        ${sahne('anatomi', {
          etiket: 'Kombinin üç boyutlu kesiti. Ok tuşlarıyla döndürün, Home tuşuyla görünümü sıfırlayın.',
          poster: img('uc-acik', 'Kapağı açık yoğuşmalı kombinin içi: solda genleşme tankı, ortada ana eşanjör, üstte fan, altta plakalı eşanjör, gaz valfi, pompa ve kontrol kartı', { sizes: '(min-width: 1000px) 56vw, 100vw', cls: 'uc__poster uc__poster--acik' }),
          ic: html`<ul class="uc__noktalar" aria-label="Model üzerindeki parçalar">${liste.map((p) => html`<li><button class="nokta nokta--${p.ad}" type="button" data-nokta="${p.ad}" aria-pressed="false" aria-label="${p.isim}"><span aria-hidden="true">${p.isim}</span></button></li>`)}</ul>`,
        })}
        <div class="uc__dugme" role="group" aria-label="3D görünüm">
          <button type="button" data-uc-kapak aria-pressed="true">${icon('kapak')}<span>Kapağı kapat</span></button>
          <button type="button" data-uc-ayir aria-pressed="false">${icon('ayir')}<span>Parçaları ayır</span></button>
          <button type="button" data-uc-sifirla aria-label="Görünümü sıfırla">${icon('cycle')}<span>Sıfırla</span></button>
        </div>
      </div>
      <div class="anatomi__yan">
        <ul class="psec" aria-label="Kombi parçaları" data-parca-sec>${liste.map((p, i) => html`<li><button class="psec__b" type="button" id="sec-${p.ad}" data-parca="${p.ad}" aria-controls="parca-${p.ad}" aria-pressed="${i ? 'false' : 'true'}">${img(`uc-parca-${p.ad}`, '', { sizes: '44px', cls: 'psec__r' })}<span>${p.isim.replace(' (kontrol kartı)', '')}</span></button></li>`)}</ul>
        <div class="pkutu" data-parca-kutu>${liste.map((p, i) => parcaPanel(p, { ilk: !i, H, sayfa, kb }))}</div>
      </div>
    </div>
    <p class="anatomi__not">Kavramsal teknik çizimdir; belirli bir marka ya da modelin iç yerleşimini göstermez. Yanma odası kapağı, alevi göstermek için saydam çizilmiştir. <button class="anatomi__liste" type="button" aria-pressed="false" data-parca-liste>Tüm parçaları metin olarak göster</button></p>
  </div>
</section>`;
};

const SISTEM = {
  isitma: [
    ['Brülör suyu ısıtır', 'Ana eşanjörden geçen kalorifer suyu ısınır.'],
    ['Pompa suyu gönderir', 'Sıcak su gidiş hattından peteklere yürür.'],
    ['Petek odayı ısıtır', 'Su, ısısını petek yüzeyinden odaya bırakır.'],
    ['Soğuyan su geri döner', 'Dönüş hattındaki su kombide yeniden ısınır.'],
  ],
  sicaksu: [
    ['Musluk açılır', 'Akış sensörü suyu algılar; kombi sıcak suya öncelik verir.'],
    ['Üç yollu vana yön değiştirir', 'Isınan su peteklere değil, plakalı eşanjöre gider.'],
    ['Şebeke suyu ısınır', 'Isı plakalardan geçer; iki su birbirine karışmaz.'],
    ['Musluk kapanır', 'Vana geri döner, kombi petekleri ısıtmayı sürdürür.'],
  ],
};
const ETIKETLER = [
  ['kombi', 'Kombi'], ['esanjor', 'Ana eşanjör'], ['vana', 'Üç yollu vana'], ['plaka', 'Plakalı eşanjör'], ['pompa', 'Pompa'],
  ['gidis', 'Gidiş hattı', '60 °C', 'sicak'], ['donus', 'Dönüş hattı', '45 °C', 'soguk'], ['petek', 'Petek'],
  ['sicak', 'Sıcak su', '45 °C', 'sicak'], ['soguk', 'Soğuk su', '10 °C', 'soguk'],
];

/** Isıtma sistemi: kombi, eşanjör, gidiş-dönüş hatları, petekler ve kullanım sıcak suyu. */
export const sistemBolumu = ({ id = 'isitma-sistemi', seviye = 2, cls = '' } = {}) => html`<section class="sistem ${cls}" id="${id}" aria-labelledby="${id}-baslik" data-sistem data-kip="isitma">
  <div class="wrap">
    <div class="ikibas">
      <h${seviye} id="${id}-baslik">Isı Nasıl Üretilir, Nasıl Dağıtılır?</h${seviye}>
      <p>Kombi aynı ısıyı iki ayrı yoldan evinize taşır: peteklerle odalara, plakalı eşanjörle musluklara.</p>
    </div>
    <div class="sistem__ic">
      <div class="sistem__sahne">
        ${sahne('sistem', {
          etiket: 'Isıtma sisteminin üç boyutlu görünümü. Ok tuşlarıyla döndürün, Home tuşuyla sıfırlayın.',
          poster: sistemPoster(),
          ic: html`<ul class="uc__etiketler" aria-hidden="true">${ETIKETLER.map(([ad, t, d, renk]) => html`<li class="etk etk--${ad}${renk ? ` etk--r-${renk}` : ''}" data-etiket="${ad}"><span>${t}${d ? html` <b>${d}</b>` : ''}</span></li>`)}</ul>`,
        })}
      </div>
      <div class="sistem__yan">
        <div class="sistem__kip" role="group" aria-label="Çalışma biçimi">
          <button type="button" aria-pressed="true" data-kip-sec="isitma">${icon('radiator')}<span>Isıtma</span></button>
          <button type="button" aria-pressed="false" data-kip-sec="sicaksu">${icon('tap')}<span>Sıcak su</span></button>
        </div>
        ${Object.entries(SISTEM).map(([kip, adim]) => html`<ol class="sistem__adim" data-kip-adim="${kip}"${kip === 'isitma' ? '' : ' hidden'} aria-label="${kip === 'isitma' ? 'Isıtma sırasında' : 'Sıcak su kullanırken'}">${adim.map(([t, d]) => html`<li><strong>${t}</strong><span>${d}</span></li>`)}</ol>`)}
      </div>
    </div>
    <p class="sistem__not"><span class="sistem__renk sistem__renk--sicak">Sıcak su</span><span class="sistem__renk sistem__renk--soguk">Soğuyan ya da soğuk su</span><span>Sıcaklıklar örnektir; tesisata ve kombi ayarına göre değişir.</span></p>
  </div>
</section>`;

function sistemPoster() {
  const alt = 'Kesit ev çizimi: duvardaki kombiden çıkan kırmızı gidiş hattı iki peteğe ulaşır, mavi dönüş hattı kombiye döner; solda mutfak musluğuna giden soğuk ve sıcak su boruları görülür';
  const s = (ad, enler, uz) => enler.map((e) => `/images/${ad}-${e}.${uz} ${e}w`).join(', ');
  const dar = [480, 760, 1080], genis = [640, 1000, 1600];
  return html`<picture><source media="(max-width: 699px)" type="image/avif" srcset="${s('uc-sistem-mobil', dar, 'avif')}" sizes="100vw"><source media="(max-width: 699px)" type="image/webp" srcset="${s('uc-sistem-mobil', dar, 'webp')}" sizes="100vw"><source type="image/avif" srcset="${s('uc-sistem', genis, 'avif')}" sizes="(min-width: 1300px) 1240px, 94vw"><img class="uc__poster" src="/images/uc-sistem-1600.webp" srcset="${s('uc-sistem', genis, 'webp')}" sizes="(min-width: 1300px) 1240px, 94vw" width="1600" height="1200" alt="${esc(alt)}" loading="lazy" decoding="async"></picture>`;
}

// Poster üzerindeki işaret noktaları (%): scripts/3d/noktalar.mjs canlı modelden ölçer.
import NOKTA from '../assets/3d/noktalar.json' with { type: 'json' };
export const ucNoktaCss = () => Object.entries(NOKTA.acik).map(([ad, [x, y]]) => `.uc:not(.uc--hazir) .nokta--${ad}{left:${x}%;top:${y}%}`).join('')
  + Object.entries(NOKTA.ayrik).map(([ad, [x, y]]) => `[data-ayrik="1"] .uc:not(.uc--hazir) .nokta--${ad}{left:${x}%;top:${y}%}`).join('');

export { UC_PARCALAR, ucParca };
