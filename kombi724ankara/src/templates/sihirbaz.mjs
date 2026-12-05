// Arıza bulucu: belirti grubu → ilgili arıza rehberi. JS yoksa tüm gruplar bağlantı listesi olarak görünür.
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { articleByKey } from '../../content/bilgi-merkezi.mjs';

const GRUPLAR = [
  { id: 'gaz', ikon: 'alert', ad: 'Gaz kokusu var', acil: true },
  { id: 'calismiyor', ikon: 'power', ad: 'Kombi hiç çalışmıyor', soru: 'Ekran ve kombi ne durumda?', secenek: [
    ['Ekran tamamen kapalı, hiç tepki yok', 'kombi-elektrik-almiyor'],
    ['Kombi çalışınca sigorta atıyor', 'kombi-sigorta-attiriyor'],
    ['Ekran açık ama kombi devreye girmiyor', 'kombi-devreye-girmiyor'],
    ['Oda termostatı açıyor ama kombi tepki vermiyor', 'kombi-oda-termostatina-tepki-vermiyor'],
    ['Uzun süre kapalı kaldıktan sonra çalışmıyor', 'kombi-uzun-sure-kapali-kaldiktan-sonra-calismiyor'],
  ] },
  { id: 'kod', ikon: 'code', ad: 'Ekranda hata kodu var', soru: 'Kodu biliyorsanız modelinize göre anlamına bakın.', secenek: [
    ['Ekranda bir kod ya da uyarı yanıp sönüyor', 'kombi-hata-kodu-veriyor'],
    ['Kod gösterip kendini kapatıyor', 'kombi-ekranda-hata-gosteriyor'],
    ['Reset istiyor, resetleyince yine kapanıyor', 'kombi-reset-istiyor'],
  ], ekBag: ['/kombi-hata-kodlari/', 'Marka ve modele göre hata kodu bulucu'] },
  { id: 'sicak-su', ikon: 'drop', ad: 'Sıcak su sorunu', soru: 'Musluktan gelen su nasıl?', secenek: [
    ['Hiç sıcak su gelmiyor', 'kombi-sicak-su-vermiyor'],
    ['Su bir ısınıp bir soğuyor', 'kombi-sicak-su-dalgali'],
    ['Petekler ısınıyor, sıcak suya geçmiyor', 'kombi-sicak-suya-gecmiyor'],
    ['Su çok sıcak geliyor', 'kombi-sicak-su-cok-sicak-geliyor'],
    ['Musluk kapanınca kombi çalışmaya devam ediyor', 'kombi-musluk-kapaninca-calismaya-devam-ediyor'],
  ] },
  { id: 'petek', ikon: 'radiator', ad: 'Petekler ısınmıyor', soru: 'Peteklerde ne görüyorsunuz?', secenek: [
    ['Hiçbir petek ısınmıyor', 'kombi-petekleri-isitmiyor'],
    ['Bazı petekler ısınıyor, bazıları soğuk', 'kombi-peteklerin-tamamini-isitmiyor'],
    ['Ev çok geç ısınıyor', 'kombi-gec-isitiyor'],
    ['Yaz modunda bile petekler ısınıyor', 'kombi-yaz-modunda-petekleri-isitiyor'],
  ] },
  { id: 'basinc', ikon: 'gauge', ad: 'Basınç ya da su kaçağı', soru: 'Manometre ve kombinin altı ne durumda?', secenek: [
    ['Basınç sürekli düşüyor', 'kombi-basinc-dusuruyor'],
    ['Sürekli su eklemem gerekiyor', 'kombi-su-eksiltiyor'],
    ['Basınç 2,5–3 bar üstüne çıkıyor', 'kombi-basinc-yukseltiyor'],
    ['Kombinin altından su damlıyor', 'kombi-su-akitiyor'],
    ['Düşük basınçta hiç çalışmıyor', 'kombi-dusuk-basincta-calismiyor'],
  ] },
  { id: 'yanma', ikon: 'flame', ad: 'Yanıp sönüyor, ateşlemiyor', soru: 'Kombi nasıl davranıyor?', secenek: [
    ['Ateşleme sesi geliyor ama yanmıyor', 'kombi-atesleme-yapmiyor'],
    ['Yanıyor, birkaç saniyede sönüyor', 'kombi-alev-algilamiyor'],
    ['Çalışırken alevi kesiyor', 'kombi-alevi-kesiyor'],
    ['Sık sık açılıp kapanıyor', 'kombi-calisip-duruyor'],
    ['Su ısınmadan devreden çıkıyor', 'kombi-suyu-isitmadan-devreden-cikiyor'],
    ['Aşırı ısınıp kapanıyor', 'kombi-asiri-isiniyor'],
  ] },
  { id: 'ses', ikon: 'sound', ad: 'Ses yapıyor', soru: 'Ses nereden ve ne zaman geliyor?', secenek: [
    ['Kaynama, vınlama ya da tıkırtı sesi', 'kombi-ses-yapiyor'],
    ['Pompadan uğultu veya hava sesi', 'kombi-pompa-sesi'],
    ['Fan durmadan çalışıyor', 'kombi-fani-surekli-calisiyor'],
    ['Pompa hiç durmuyor', 'kombi-pompasi-surekli-calisiyor'],
  ] },
  { id: 'tuketim', ikon: 'chart', ad: 'Fatura yüksek geliyor', soru: 'Tüketimde ne fark ettiniz?', secenek: [
    ['Doğal gaz faturası beklenenden yüksek', 'kombi-fazla-gaz-yakiyor'],
    ['Kombi kısa aralıklarla açılıp kapanıyor', 'kombi-kisa-araliklarla-calisiyor'],
  ] },
];

const ariza = (slug) => {
  const a = articleByKey[`kombi-arizalari/${slug}`];
  if (!a) throw new Error(`Arıza bulucu: kombi-arizalari/${slug} bulunamadı`);
  return a;
};

export function arizaBulucu() {
  return html`<section class="tani" aria-labelledby="tani-baslik" data-tani>
  <div class="tani__giris">
    <h2 id="tani-baslik">Arıza bulucu: kombinizde ne oluyor?</h2>
    <p>Gördüğünüz belirtiyi seçin. İlgili arıza rehberine, evde güvenle yapabileceğiniz kontrollere ve servis gerektiren durumlara ulaşın.</p>
  </div>
  <ul class="tani__gruplar" role="list">
    ${GRUPLAR.map((g) => html`<li><a class="tani__grup${g.acil ? ' tani__grup--acil' : ''}" href="#tani-${g.id}" data-tani-grup="${g.id}">${icon(g.ikon, 'ico')}<span>${esc(g.ad)}</span></a></li>`)}
  </ul>
  ${GRUPLAR.map((g) => g.acil
    ? html`<div class="tani__panel tani__panel--acil" id="tani-${g.id}" data-tani-panel tabindex="-1">
      <h3>${icon('alert', 'ico')}Gaz kokusu alıyorsanız hemen</h3>
      <ol>
        <li>Kombiyi, ocağı ve elektrik anahtarlarını çalıştırmayın; fişe dokunmayın.</li>
        <li>Ana gaz vanasını kapatın, kapı ve pencereleri açın.</li>
        <li>Binadan çıkın ve dışarıdan <a href="tel:187">187 Doğal Gaz Acil</a> hattını arayın.</li>
      </ol>
      <p>Gaz kaçağı kombi servisinin değil, doğal gaz acil ekibinin işidir. Tesisat güvenli bulunduktan sonra kombinin kontrolü için bize ulaşabilirsiniz.</p>
    </div>`
    : html`<div class="tani__panel" id="tani-${g.id}" data-tani-panel tabindex="-1">
      <h3>${esc(g.ad)}</h3>
      <p class="tani__soru">${esc(g.soru)}</p>
      <ul class="tani__liste" role="list">
        ${g.secenek.map(([ad, slug]) => { const a = ariza(slug); return html`<li><a href="${a.path}"><strong>${esc(ad)}</strong><span>${esc(a.title)}</span></a></li>`; })}
      </ul>
      ${g.ekBag ? html`<p class="tani__ek"><a class="link-strong" href="${g.ekBag[0]}">${esc(g.ekBag[1])}</a></p>` : ''}
    </div>`)}
  <p class="tani__alt">Belirtinizi listede bulamadınız mı? <a href="/servis-kaydi/?hizmet=${encodeURIComponent('Diğer / Emin Değilim')}">Servis kaydı oluşturun</a>, arızayı kendi cümlelerinizle yazın.</p>
</section>`;
}
