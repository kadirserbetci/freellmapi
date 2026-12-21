// Ana sayfa: "Kombinizin ön paneli" bölümü.
// Solda basınç göstergesi (manometre): ziyaretçi ibreyi kendi kombisindeki değere getirir, hangi aralıkta olduğunu görür.
// Sağda ekran kodu: kod ve marka servis kaydına ?kod=&marka= ile taşınır (markalar.mjs kodFormu).
// Basınç değerleri content/kombi-kullanim-rehberi.mjs ile aynıdır; kombinin kullanma kılavuzu esastır.
// Bölüm sınıfı "section kodcta" olarak kalmalı: tests/check.mjs kod formunu bu bölümde arar.
import { html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { kodFormu, kodAdimlari } from './markalar.mjs';

const C = 160; // kadranın merkezi (viewBox 320 × 320)
const BAS = 135; // 0 barın açısı: +x ekseninden saat yönünde (sol alt)
const ACI = 67.5; // 1 bar = 67,5°; 0–4 bar 270°'lik yaya yayılır
const sayi = (n) => +n.toFixed(2);
const nokta = (v, r) => {
  const a = ((BAS + v * ACI) * Math.PI) / 180;
  return [sayi(C + r * Math.cos(a)), sayi(C + r * Math.sin(a))];
};
const yay = (v1, v2, r) => {
  const [x1, y1] = nokta(v1, r);
  const [x2, y2] = nokta(v2, r);
  return `M${x1} ${y1}A${r} ${r} 0 ${(v2 - v1) * ACI > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};

// Kadrandaki renkli bölgeler (CSS: .mano__yay--*)
const YAYLAR = [
  [0, 0.8, 'dusuk'],
  [0.8, 1, 'az'],
  [1, 1.5, 'iyi'],
  [1.5, 2, 'calisma'],
  [2, 2.5, 'dikkat'],
  [2.5, 4, 'yuksek'],
];

/** Basınç aralıkları: ibre hangi aralıktaysa o satır vurgulanır. ust: aralığın üst sınırı (0,1 bar adımlarıyla) */
export const BASINC_ARALIKLARI = [
  { ust: 0.75, tur: 'dusuk', aralik: '0,8 barın altı', ad: 'Düşük', metin: 'Birçok kombi bu basınçta çalışmaz. Kombi soğukken doldurma musluğunu yavaşça açın, ibre 1–1,5 bara gelince tamamen kapatın.' },
  { ust: 0.95, tur: 'az', aralik: '0,8–1 bar', ad: 'Biraz düşük', metin: 'Kombi soğukken 1–1,5 bara tamamlanabilir.' },
  { ust: 1.5, tur: 'iyi', aralik: '1–1,5 bar', ad: 'Olması gereken aralık', metin: 'Kombi soğukken önerilen değer budur.' },
  { ust: 2.5, tur: 'calisma', aralik: '1,5–2,5 bar', ad: 'Çalışırken normal', metin: 'Isınan su basıncı birkaç onda bir yükseltir; genellikle 2 bar civarını geçmez. Kombi soğuyunca 1–1,5 bara inmiyorsa kontrol ettirin.' },
  { ust: 4, tur: 'yuksek', aralik: '2,5 barın üstü', ad: 'Yüksek', metin: 'Kontrol gerektirir; 3 bar civarında emniyet ventili su atar. Isınınca sürekli 2,5 barı aşıyorsa genleşme tankına bakılmalıdır.' },
];

const BASLANGIC = 1.2; // ibrenin ilk değeri (CSS'teki --bar ile aynı)
const virgul = (v) => v.toFixed(1).replace('.', ',');
const aralikOf = (v) => BASINC_ARALIKLARI.find((a) => v <= a.ust + 1e-9) || BASINC_ARALIKLARI[BASINC_ARALIKLARI.length - 1];

/** Manometre kadranı: bölge yayları, çizgiler, rakamlar ve ibre. İbre CSS ile --bar değerine döner. */
export const manometreSvg = () => {
  const cizgiler = [];
  for (let i = 0; i <= 40; i++) {
    const v = i / 10;
    const tur = i % 10 === 0 ? 'buyuk' : i % 5 === 0 ? 'orta' : 'kucuk';
    const [x1, y1] = nokta(v, 113);
    const [x2, y2] = nokta(v, tur === 'buyuk' ? 94 : tur === 'orta' ? 100 : 106);
    cizgiler.push(`<line class="mano__cizgi mano__cizgi--${tur}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
  }
  const rakamlar = [0, 1, 2, 3, 4].map((v) => {
    const [x, y] = nokta(v, 76);
    return `<text class="mano__rakam" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${v}</text>`;
  });
  return `<svg class="mano__kadran" viewBox="0 0 320 320" aria-hidden="true" focusable="false">
<circle class="mano__cerceve" cx="${C}" cy="${C}" r="154"/>
<circle class="mano__yuz" cx="${C}" cy="${C}" r="144"/>
${YAYLAR.map(([a, b, t]) => `<path class="mano__yay mano__yay--${t}" d="${yay(a, b, 124)}"/>`).join('')}
${cizgiler.join('')}
${rakamlar.join('')}
<text class="mano__birim" x="${C}" y="${C + 50}" text-anchor="middle">bar</text>
<g class="mano__ibre"><path d="M${C - 24} ${C}L${C} ${C - 6.5}L${C + 108} ${C}L${C} ${C + 6.5}Z"/></g>
<circle class="mano__gobek" cx="${C}" cy="${C}" r="13"/>
<circle class="mano__gobek-ic" cx="${C}" cy="${C}" r="4.5"/>
</svg>`;
};

export const onPanel = () => {
  const ilk = aralikOf(BASLANGIC);
  return html`<section class="section kodcta" id="on-panel" aria-labelledby="panel-baslik">
  <span id="hata-kodu" class="anchor-alias" aria-hidden="true"></span>
  <div class="wrap kodcta__inner kodcta__inner--panel">
    <div class="kodcta__head">
      <h2 id="panel-baslik">Kombinizin ön paneli ne gösteriyor?</h2>
      <p>Basınç ibresi ve ekrandaki kod, arızayı anlatmanın en kısa yolu. İbreyi kombinizdeki değere getirin; ekranda bir kod varsa yazın, servis kaydı bu bilgiyle açılsın.</p>
    </div>
    <div class="onpanel">
      <div class="panel-kart panel-kart--mano" data-mano>
        <div class="mano">
          ${manometreSvg()}
          <p class="mano__okuma"><output id="mano-cikti" for="mano-deger" data-mano-out>${virgul(BASLANGIC)}</output> bar</p>
        </div>
        <div class="mano__yan">
          <h3 class="panel-kart__baslik">Basınç göstergesi</h3>
          <p class="panel-kart__giris">Kombinin önündeki ibre, tesisattaki suyun basıncını gösterir. Değerleri kombi soğukken okuyun.</p>
          <label class="mano__ayar" for="mano-deger" hidden data-mano-ayar><span>İbre kaç bar gösteriyor?</span>
            <input type="range" id="mano-deger" min="0" max="4" step="0.1" value="${BASLANGIC}" aria-describedby="mano-durum" data-mano-input></label>
          <p class="mano__durum" id="mano-durum" role="status" data-mano-durum><strong>${virgul(BASLANGIC)} bar:</strong> <span data-mano-ad>${ilk.ad}</span></p>
          <ul class="mano__bolgeler" aria-label="Basınç aralıkları">
            ${BASINC_ARALIKLARI.map((a) => html`<li class="mano__bolge mano__bolge--${a.tur}" data-ust="${a.ust}" data-ad="${a.ad}"${a === ilk ? ' aria-current="true"' : ''}><span class="mano__aralik">${a.aralik}</span><span><strong>${a.ad}.</strong> <span data-metin>${a.metin}</span></span></li>`)}
          </ul>
          <p class="mano__not">Değerler genel aralıktır; kombinizin kullanma kılavuzu esastır. Doldurma musluğunu bulamıyorsanız diğer vanaları (gaz vanası dahil) kurcalamayın, servis desteği isteyin. <a href="/kombi-teknik-bilgi-merkezi/kombi-kullanimi/kombi-basinci-nasil-kontrol-edilir/">Basınç nasıl kontrol edilir?</a></p>
        </div>
      </div>
      <div class="panel-kart panel-kart--ekran">
        <h3 class="panel-kart__baslik">Ekranda bir kod mu var?</h3>
        <p class="panel-kart__giris">Kodu ekranda göründüğü gibi yazın, markanızı seçin. Kodun anlamını araştırmanıza gerek yok; arızayı kombiyi görerek tespit ederiz.</p>
        ${kodFormu({ loc: 'ana-panel' })}
        ${kodAdimlari()}
      </div>
    </div>
    <aside class="panel-uyari" aria-label="Gaz kokusu uyarısı">
      <span class="panel-uyari__ikon">${icon('alert', 'ico')}</span>
      <p><strong>Gaz kokusu alırsanız</strong> kombiyi çalıştırmayın, elektrik anahtarlarına dokunmayın, gaz vanasını kapatın, ortamı havalandırın ve <strong>187 Doğal Gaz Acil</strong> hattını arayın.</p>
      <a class="panel-uyari__link" href="/acil-durum/">Acil durumlarda ne yapılır?${icon('chev-r', 'ico ico--sm')}</a>
    </aside>
  </div>
</section>`;
};
