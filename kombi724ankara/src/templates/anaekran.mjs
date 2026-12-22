// Ana ekran (ana sayfanın kapağı). Yerleşim, işletmenin beğendiği iki tasarımın birleşimidir: lacivert zemin, büyük başlık ve 3D amblem,
// slogan, yeşil WhatsApp şeridi, "Hemen Ara" ve "Servis Kaydı", hazır mesajlı sorun düğmeleri, güvence kutuları, marka kartı, ilçe şeridi.
// Arkadaki fotoğrafın yerini gerçek bir 3D sahne aldı: gece odası (scripts/3d/oda.py) → alevi yanan kombi (poster, uygun cihazda canlı model)
// → teknisyen → yüzen kartlar. Bütün katmanlar aynı kameradan çizilir; yerleri kombinin orta noktasına göre verilir (ana.css: --u = 10 cm).
import { site } from '../config.mjs';
import { formDistricts, formServiceOptions } from '../content/services.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { gonderKart, imageManifest, img, orderedDistricts, telHref, waHref } from './components.mjs';
import { brandLogo } from './markalar.mjs';
import { kahramanSahne } from './uc-boyut.mjs';

export const talepMesaji = 'Merhaba, Kombi 7/24 Ankara. Kombimle ilgili servis talebi oluşturmak istiyorum.';

// Sitenin alev logosu, katman katman kabartılır (yalnızca CSS 3D)
const YAY = 'M15.74 49.76A23 23 0 1 1 48.26 49.76';
const ALEV = 'M32 13.5C36.8 20.6 44 25.8 44 35.2C44 42.2 38.6 47.8 32 47.8C25.4 47.8 20 42.2 20 35.2C20 29.4 23.6 25.6 26.4 21.8C27 25.8 28.6 28 30.8 29.2C30.1 23.8 30.4 18.8 32 13.5ZM32 30.6C34.6 33.8 36.6 36.2 36.6 39C36.6 41.7 34.5 43.7 32 43.7C29.5 43.7 27.4 41.7 27.4 39C27.4 36.5 29.4 34 32 30.6Z';
const KATMAN = 14;
const amblem = () => html`<span class="amb3d" aria-hidden="true"><svg class="amb3d__kaynak" width="0" height="0" focusable="false"><symbol id="amb-y" viewBox="0 0 64 64"><path d="${YAY}" fill="none" stroke-width="4.6" stroke-linecap="round"/></symbol><symbol id="amb-a" viewBox="0 0 64 64"><path d="${ALEV}" fill-rule="evenodd"/></symbol></svg><span class="amb3d__halka"><i></i></span><span class="amb3d__halka amb3d__halka--2"><i></i></span><span class="amb3d__don">${Array.from({ length: KATMAN }, () => html`<svg class="amb3d__k" viewBox="0 0 64 64" focusable="false"><use href="#amb-y"/><use href="#amb-a"/></svg>`)}</span></span>`;

// Kombinin çevresinde dönen hizmet kartları (yalnız geniş ekranda, süs)
const YORUNGE = [['brush', 'Bakım'], ['wrench', 'Tamir'], ['radiator', 'Petek temizliği'], ['board', 'Anakart'], ['cycle', 'Revizyon'], ['check', 'Arıza tespiti']];
const yorunge = () => html`<span class="gx__yorunge" aria-hidden="true"><span class="gx__yorunge-don">${YORUNGE.map(([ic, t]) => html`<span class="gx__uydu"><span class="gx__uydu-ic">${icon(ic)}<b>${t}</b></span></span>`)}</span></span>`;

const HIZMET = [
  ['/hizmetler/kombi-bakimi/', 'Bakım'],
  ['/hizmetler/kombi-tamirati/', 'Tamirat'],
  ['/hizmetler/kombi-revizyonu/', 'Revizyon'],
  ['/hizmetler/kombi-ariza-tespiti/', 'Arıza Tespiti'],
];
const SORUN = [
  ['power', 'Kombi çalışmıyor', 'Merhaba, kombim çalışmıyor / yanmıyor. Servis talep ediyorum.'],
  ['tap', 'Sıcak su yok', 'Merhaba, kombim sıcak su vermiyor. Servis talep ediyorum.'],
  ['radiator', 'Petekler ısınmıyor', 'Merhaba, kombim petekleri ısıtmıyor. Servis talep ediyorum.'],
  ['drop', 'Su akıtıyor, basınç düşüyor', 'Merhaba, kombim su akıtıyor / basınç düşüyor. Servis talep ediyorum.'],
  ['code', 'Ekranda hata kodu var', 'Merhaba, kombimin ekranında hata kodu var. Kod: '],
  ['brush', 'Bakım randevusu', 'Merhaba, kombi bakımı için randevu almak istiyorum.'],
];
const GUVENCE = [
  ['gear', 'Tüm marka ve model', 'Tüm kombilere servis'],
  ['pin', 'Merkez ilçelerde', 'Ankara’nın dört bir yanında'],
  ['clock', '7/24 servis talebi', 'Gece gündüz yazabilirsiniz'],
  ['shield', 'Şeffaf ücret', 'İşlemden önce bildirilir'],
];

/** Oda: telefonda yalnız görünen bölümü iner (gece-oda-m), geniş ekranda bütün duvar. */
const oda = () => {
  const set = (ad, ext) => imageManifest[ad].widths.map((x) => `/images/${ad}-${x}.${ext} ${x}w`).join(', ');
  const g = imageManifest['gece-oda'], D = '(min-width: 1440px) 2093px, (min-width: 1000px) 1860px, 1500px', M = '119vw', dar = '(max-width: 599px)';
  return html`<picture><source media="${dar}" type="image/avif" srcset="${set('gece-oda-m', 'avif')}" sizes="${M}"><source media="${dar}" type="image/webp" srcset="${set('gece-oda-m', 'webp')}" sizes="${M}"><source type="image/avif" srcset="${set('gece-oda', 'avif')}" sizes="${D}"><img src="/images/gece-oda-${g.widths[2]}.webp" srcset="${set('gece-oda', 'webp')}" sizes="${D}" width="${g.w}" height="${g.h}" alt="" decoding="async" fetchpriority="high"></picture>`;
};

const KOMBI = '(min-width: 1440px) 560px, (min-width: 1000px) 500px, (min-width: 600px) 380px, 60vw';
const sahne = () => html`<div class="gx__sahne" data-kapak-sahne>
    <div class="gs"><div class="gs__dunya">
      <div class="gs__oda">${oda()}</div>
      <div class="gs__kombi">
        <span class="gs__isi gs__isi--duvar" aria-hidden="true"></span>
        <div class="gs__kutu">${kahramanSahne(KOMBI)}<span class="gs__isi" aria-hidden="true"></span>${img('gece-kapak', '', { sizes: KOMBI, loading: 'eager', cls: 'gs__kapak' })}</div>
        ${yorunge()}
      </div>
      <div class="gs__usta">${img('gece-usta', 'Kapağı açık kombide tornavidayla onarım yapan teknisyen; arkadaki pencerede Ankara Kalesi ve Atakule', { sizes: '(min-width: 1440px) 520px, (min-width: 1000px) 460px, (min-width: 600px) 350px, 56vw', loading: 'eager' })}</div>
    </div></div>
  </div>
  <div class="gx__perde" aria-hidden="true"></div>
  <div class="gx__kor" aria-hidden="true">${Array.from({ length: 9 }, () => html`<i></i>`)}</div>
  <div class="gx__on">
    <div class="gs"><div class="gs__dunya">
      <span class="hs hs--1" aria-hidden="true"><i></i><b>Yerinde onarım</b></span>
      <a class="gx__durum" href="${waHref(talepMesaji)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero-durum"><span class="gx__durum-ust"><span class="live-dot" aria-hidden="true"></span>Çevrim içi</span><strong>Şu an talep alıyoruz</strong><small>Saat <span data-saat>--:--</span><span class="gx__durum-ek"> · talepler 7/24 alınır</span></small></a>
      <a class="gx__kesfet" href="#kombinin-ici" data-track="anatomi_ac" data-loc="hero" aria-label="Kombinin içini 3D keşfedin">${icon('kup')}<span><span class="gx__genis">İçini </span>3D<span class="gx__genis"> keşfedin</span></span></a>
    </div></div>
  </div>`;

const hizliTalep = () => html`<form class="quick" action="https://wa.me/${site.whatsapp.number}" method="get" target="_blank" rel="noopener" data-quick-form aria-labelledby="hizli-baslik">
      <p class="quick__title" id="hizli-baslik">${icon('whatsapp')}Hızlı servis talebi</p>
      <label class="quick__field"><span>Hizmet</span>
        <select data-quick="hizmet">${formServiceOptions.slice(0, 11).map((o) => html`<option>${esc(o)}</option>`)}</select></label>
      <label class="quick__field"><span>İlçe</span>
        <select data-quick="ilce"><option value="">Seçiniz</option>${formDistricts.map((d) => html`<option>${d}</option>`)}</select></label>
      <input type="hidden" name="text" value="${site.whatsapp.defaultMessage}">
      ${gonderKart({ loc: 'hizli-talep' })}
    </form>`;

const markaKarti = () => html`<div class="gx__marka">
      <p class="gx__marka-bas"><a href="/markalar/"><b id="gx-marka">Tüm marka ve modeller</b><small>Burada olmayan markalar da dahil</small></a></p>
      <ul class="gx__logolar" aria-labelledby="gx-marka">${BRANDS.map((b) => html`<li><a href="${brandPath(b.slug)}" title="${esc(b.name)} kombi servisi">${brandLogo(b)}</a></li>`)}</ul>
    </div>`;

const ilceSeridi = () => html`<nav class="gx__ilceler" aria-label="Hizmet verilen ilçeler"><div class="gx__kayan">
    <ul>${orderedDistricts.map((d) => html`<li><a href="/bolgeler/${d.path}/">${d.name}</a></li>`)}</ul>
    ${['a', 'b'].map(() => html`<ul aria-hidden="true">${orderedDistricts.map((d) => html`<li><span>${d.name}</span></li>`)}</ul>`)}
  </div></nav>`;

export const kapakBolumu = () => html`<section class="gx" aria-labelledby="hero-baslik" data-kapak>
  <div class="wrap gx__ic">
    <div class="gx__sol">
      <a class="gx__ust" href="#servis-talebi" data-track="form_cta_click" data-loc="hero-live"><span class="gx__cevrim"><span class="live-dot" aria-hidden="true"></span>Çevrim içi</span><strong>7/24 KOMBİ SERVİS TALEBİ</strong>${icon('chev-r', 'ico ico--sm')}</a>
      <div class="gx__baslik-kap" data-amblem>
        <h1 id="hero-baslik" class="gx__baslik"><span class="gx__satir"><span>Ankara</span></span> <span class="gx__satir"><span class="gx__ates">Kombi Servisi</span></span></h1>
        ${amblem()}
      </div>
      <p class="gx__slogan">Kombiniz mi arızalandı? <em>Tek dokunuşla bize ulaşın.</em></p>
      <ul class="gx__hizmet" aria-label="Hizmetlerimiz">
        ${HIZMET.map(([href, t]) => html`<li><a href="${href}">${t}</a></li>`)}
        <li class="gx__acil"><a href="${waHref('Merhaba, Kombi 7/24 Ankara. Kombim acil arıza verdi, servis talep ediyorum.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero-acil">${icon('alert')}Acil Arıza Desteği</a></li>
      </ul>
      <p class="gx__vaat"><b>Kombi bakım, tamir, arıza tespiti ve petek temizliğinde güvenilir teknik destek.</b> Ücret işlemden önce bildirilir, onayınız olmadan onarıma başlanmaz.</p>
      <div class="gx__eylem">
        <a class="gx__wa" href="${waHref(talepMesaji)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero" aria-label="WhatsApp’tan ulaşın: ${site.phone.display}">
          <span class="gx__wa-ico">${icon('whatsapp')}</span>
          <span class="gx__wa-yazi"><small>WhatsApp’tan Ulaşın</small><strong>${site.phone.display}</strong></span>
          ${icon('chev-r', 'ico gx__wa-ok')}
        </a>
        <a class="gx__ara" href="${telHref}" data-track="phone_click" data-loc="hero" aria-label="Hemen ara: ${site.phone.display}">${icon('phone')}<span><strong>Hemen Ara</strong><small>Tek dokunuşla<span class="gx__genis"> arayın</span></small></span></a>
        <a class="gx__kayit" href="#kayit" data-track="form_cta_click" data-loc="hero">${icon('form')}<span><strong>Servis Kaydı Oluştur</strong><small>1 dakikada oluşturun</small></span></a>
      </div>
      <div class="gx__sorun">
        <p class="gx__sorun-bas" id="gx-sorun">${icon('whatsapp')}<span>Sorununuzu seçin, mesajınız <span class="gx__genis">WhatsApp’ta </span>hazır olsun</span></p>
        <ul aria-labelledby="gx-sorun">${SORUN.map(([ic, t, m]) => html`<li><a href="${waHref(m)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="hero-sorun">${icon(ic)}<span>${t}</span></a></li>`)}</ul>
      </div>
    </div>
    <ul class="gx__guven" aria-label="Neden Kombi 7/24 Ankara">${GUVENCE.map(([ic, b, s]) => html`
      <li>${icon(ic)}<span><b>${b}</b><small>${s}</small></span></li>`)}
    </ul>
    ${markaKarti()}
  </div>
  ${sahne()}
  ${ilceSeridi()}
  <div class="wrap gx__alt">${hizliTalep()}</div>
</section>`;
