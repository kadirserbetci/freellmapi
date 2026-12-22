// Ana sayfa. Sıra işletmenin sitesindeki gibidir: kapak → yönlendirme → 3D anatomi → sorun seçici → hata kodu → markalar → hizmetler →
// süreç → ölçüm → rakamlar → neden biz → fiyat teklifi → servis talebi → bölgeler → ısıtma sistemi → bilgi merkezi → blog → SSS →
// üç kontrol → Google Haritalar → son çağrı. Yeni bölümler anabolum.mjs dosyasındadır.
import { site } from '../config.mjs';
import { services, serviceBySlug } from '../content/services.mjs';
import { homeFaq } from '../content/faq.mjs';
import { BELIRTILER } from '../content/belirtiler.mjs';
import { kb } from '../../content/bilgi-merkezi.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, faqSchema } from './layout.mjs';
import { araKart, faqList, formKart, googleMapsSection, img, waHref, yazKart } from './components.mjs';
import { hataKoduBolumu } from './markalar.mjs';
import { hizmetKart, markaIzgarasi } from './ic.mjs';
import { searchBox, konuListesi } from './kb.mjs';
import { postCard } from './pages.mjs';
import { anatomiBolumu, sistemBolumu } from './uc-boyut.mjs';
import { kapakBolumu, talepMesaji } from './anaekran.mjs';
import { bolgelerAna, nedenBiz, olcum, rakamlar, surecAna, talepAna, ucKontrol, ucretAna, yonlendirme } from './anabolum.mjs';

const ARIZA = '/kombi-teknik-bilgi-merkezi/kombi-arizalari/';

// ---------------------------------------------------------------- hizmetler
const hizmetler = () => html`<section class="section hizmetler" id="hizmetler" aria-labelledby="hizmetler-baslik">
  <div class="wrap">
    <div class="ikibas">
      <h2 id="hizmetler-baslik">Kombi servis hizmetlerimiz</h2>
      <p>Tamirden petek temizliğine altı hizmet. Ankara’nın dokuz ilçesinde, her marka ve model kombi için.</p>
    </div>
    <ul class="features features--home">${services.filter((s) => s.group === 'ana').map((s) => hizmetKart(s))}</ul>
  </div>
</section>`;

// ---------------------------------------------------------------- sorun seçici
const belirtiPanel = (b, i) => {
  const h = serviceBySlug[b.hizmet];
  return html`<div class="belirti__panel" id="belirti-${i + 1}" role="region" aria-labelledby="belirti-b-${i + 1}"${i ? ' hidden' : ''} data-belirti-panel>
        <p class="belirti__ad" aria-hidden="true">${b.ad}</p>
        <p class="belirti__alt">En sık görülen nedenler</p>
        <ul class="belirti__neden">${b.neden.map((n) => html`<li>${n}</li>`)}</ul>
        <p class="belirti__bak">${icon('check')}<span><strong>Önce şuna bakın.</strong> ${b.bak}</span></p>
        <div class="belirti__yol">
          ${b.kod
            ? html`<a class="btn btn--ember" href="#hata-kodu">${icon('code')}<span>Kodu yazın</span></a>`
            : html`<a class="btn btn--ember" href="/servis-kaydi/?hizmet=${encodeURIComponent(b.form)}#servis-formu" data-talep-sec="${esc(b.form)}" data-track="form_cta_click" data-loc="belirti-${b.kb}">${icon('form')}<span>Servis kaydı oluştur</span></a>`}
          <a class="btn btn--outline" href="${waHref(b.wa)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="belirti-${b.kb}">${icon('whatsapp')}<span>WhatsApp’tan yazın</span></a>
        </div>
        <p class="belirti__baglanti"><a class="link-strong" href="${ARIZA}${b.kb}/">Nedenleri ve çözümleri okuyun${icon('chev-r', 'ico ico--sm')}</a><a class="link-strong" href="/hizmetler/${h.slug}/">${h.name}${icon('chev-r', 'ico ico--sm')}</a></p>
      </div>`;
};
const belirtiler = () => html`<section class="section belirti" id="belirtiler" aria-labelledby="belirti-baslik">
  <div class="wrap">
    <div class="ikibas">
      <h2 id="belirti-baslik">Kombiniz Hangi Sorunu Yaşıyor?</h2>
      <p>Belirtiyi seçin; olası nedenleri, kapağı açmadan yapabileceğiniz kontrolü ve ilgili hizmeti görün.</p>
    </div>
    <div class="belirti__ic" data-belirti>${BELIRTILER.map((b, i) => html`
      <h3 class="belirti__bas"><button type="button" id="belirti-b-${i + 1}" aria-expanded="${i ? 'false' : 'true'}" aria-controls="belirti-${i + 1}" data-belirti-sec>${icon(b.ikon)}<span>${b.ad}</span>${icon('chev-d', 'ico belirti__ok')}</button></h3>
      ${belirtiPanel(b, i)}`)}
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------- markalar
const markalar = () => html`<section class="section markaana" id="markalar" aria-labelledby="markalar-baslik">
  <div class="wrap">
    <div class="ikibas">
      <h2 id="markalar-baslik">Her marka, her model kombi</h2>
      <p>En sık baktığımız markalar aşağıda. Kombiniz bu listede olmasa da, yıllar önce üretilmiş bir model de olsa Ankara’da <strong>tüm marka ve model kombilere</strong> bakım, arıza tespiti ve onarım hizmeti veriyoruz.</p>
    </div>
    ${markaIzgarasi()}
    <p class="markaana__not">Logolar yalnızca hizmet verdiğimiz cihazları belirtir; bu markaların yetkili servisi değiliz. <a class="link-strong" href="/markalar/">Tüm markalar${icon('chev-r', 'ico ico--sm')}</a></p>
  </div>
</section>`;

// ---------------------------------------------------------------- bilgi merkezi
const bilgi = () => html`<section class="section bilgiana" id="bilgi" aria-labelledby="bilgi-baslik">
  <div class="wrap bilgiana__ic">
    <div class="bilgiana__bas">
      <div class="ikibas"><h2 id="bilgi-baslik">Kombinizi tanıyın, sorunu doğru anlatın</h2>
      <p>Kombinin nasıl çalıştığını, parçaların görevini ve arızaların olası nedenlerini sade Türkçe ile, kaynaklarıyla anlattık.</p></div>
      ${searchBox({ id: 'ana-ara' })}
      ${konuListesi()}
    </div>
    <figure class="bilgiana__kesit"><a href="/kombi-teknik-bilgi-merkezi/#kesit" aria-label="Kombinin parçalarını inceleyin">${img('uc-ayrik', 'Parçaları ayrılmış kombinin 3D kesiti: genleşme tankı, eşanjör, brülör, fan, gaz valfi ve pompa', { sizes: '(min-width: 1000px) 540px, 92vw' })}</a><figcaption>Kavramsal 3D kesit. <a href="/kombi-teknik-bilgi-merkezi/#kesit">Parçaları inceleyin</a></figcaption></figure>
  </div>
</section>`;

const blog = (posts) => (posts.length ? html`<section class="section yaziana" id="blog" aria-labelledby="blog-baslik">
  <div class="wrap">
    <div class="ikibas"><h2 id="blog-baslik">Kombi rehberi: son yazılar</h2><p>Mevsimsel bakım, enerji tasarrufu ve karar destek rehberleri.</p></div>
    <ul class="posts posts--3 posts--kaydir">${posts.slice(0, 3).map((p) => postCard(p))}</ul>
    <p class="yaziana__tum"><a class="link-strong" href="/blog/">Tüm yazılar${icon('chev-r', 'ico ico--sm')}</a></p>
  </div>
</section>` : '');

// ---------------------------------------------------------------- SSS + son çağrı
const sss = () => html`<section class="section sssana" id="sss" aria-labelledby="sss-baslik">
  <div class="wrap">
    <div class="ikibas"><h2 id="sss-baslik">Sıkça sorulan sorular</h2><p>Kombi arızası, bakım ve servis süreciyle ilgili en çok merak edilenler.</p></div>
    <div class="sssana__ic">
      <div>${faqList(homeFaq, { openFirst: false })}<p class="sssana__tum"><a class="link-strong" href="/sss/">Tüm soruları görün${icon('chev-r', 'ico ico--sm')}</a></p></div>
      <aside class="sorkart" aria-labelledby="sss-sor">
        <span class="sorkart__gorsel" aria-hidden="true">${img('uc-soru', '', { sizes: '(min-width: 1000px) 380px, 86vw' })}</span>
        <h3 id="sss-sor">Sorunuz burada yok mu?</h3>
        <p>Kombinizin markasını, belirtiyi ve varsa ekrandaki kodu iletin; size dönüş yapalım. Talepler 7 gün 24 saat alınır.</p>
        ${yazKart({ msg: 'Merhaba, Kombi 7/24 Ankara. Kombimle ilgili bir sorum var: ', loc: 'sss-yan' })}
      </aside>
    </div>
  </div>
</section>`;

const sonCagri = () => html`<section class="son" aria-labelledby="son-cta-baslik">
  <div class="son__kart">
    <div class="son__yazi">
      <h2 id="son-cta-baslik">Kombiniz İçin Profesyonel Teknik Destek Alın.</h2>
      <p>Servis talebinizi oluşturun ya da hemen bizimle iletişime geçin. Talepler ${site.hours.label} alınır.</p>
      <div class="son__yol">${yazKart({ msg: talepMesaji, loc: 'son-cta' })}${araKart({ loc: 'son-cta' })}${formKart({ href: '#kayit', loc: 'son-cta' })}</div>
    </div>
    <div class="son__arac" aria-hidden="true">${img('uc-arac', '', { sizes: '(min-width: 1000px) 640px, 94vw' })}</div>
  </div>
</section>`;

export function homePage(posts = []) {
  const body = html`${kapakBolumu()}
${yonlendirme()}
${anatomiBolumu()}
${belirtiler()}
${hataKoduBolumu()}
${markalar()}
${hizmetler()}
${surecAna()}
${olcum()}
${rakamlar()}
${nedenBiz()}
${ucretAna()}
${talepAna()}
${bolgelerAna()}
${sistemBolumu({ cls: 'section' })}
${bilgi()}
${blog(posts)}
${sss()}
${ucKontrol()}
${googleMapsSection()}
${sonCagri()}`;

  return page({
    path: '/',
    title: 'Ankara Kombi Servisi | Bakım ve Onarım | Kombi 7/24 Ankara',
    description: 'Ankara kombi servisi: kombi bakım, onarım, revizyon, anakart tamiri ve petek temizliği. 9 ilçede profesyonel teknik servis; 7/24 servis kaydı ve WhatsApp.',
    body,
    schema: [faqSchema(homeFaq)],
    bodyClass: 'is-home',
    pageType: 'home',
    preload: '',
    extraCss: ['ana'],
    extraScripts: ['bolumler', 'sahne3d'],
  });
}
