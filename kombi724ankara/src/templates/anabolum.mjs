// Ana sayfanın bölümleri. Sıra ve bileşenler işletmenin sitesindekiyle aynıdır (yönlendirme kartları, süreç, ölçüm, rakamlar,
// neden biz, fiyat teklifi, bölge kartları, üç kontrol); çizimlerin yerini 3D eşyalar ve ilçe maketleri aldı (scripts/3d/esyalar.py, maketler.py).
import { BRANDS } from '../content/markalar.mjs';
import { districts } from '../content/districts.mjs';
import { mahalleSayisi } from '../content/mahalleler.mjs';
import { kb, KB_ROOT } from '../../content/bilgi-merkezi.mjs';
import { MODELLER_YOLU } from '../../content/modeller.mjs';
import { html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { araKart, img, ikili, mahalleFinder, orderedDistricts, processSteps, sembolListe, serviceAreaMap, serviceForm, waHref, yazKart } from './components.mjs';
import { HIZMETLER, UCRET_YOLU } from './hesaplayici.mjs';
import { MAKET } from './ic.mjs';
import { modelSayisi } from './markalar.mjs';
import { SAHA, SAHA_YOLU } from './pages.mjs';

/** Bölüm başı: turuncu çizgi, büyük harf başlık, kısa açıklama */
const bas = (id, baslik, metin = '') => html`<div class="ikibas"><h2 id="${id}">${baslik}</h2>${metin ? html`<p>${metin}</p>` : ''}</div>`;

// ---------------------------------------------------------------- ne yapmak istiyorsunuz
const YONLER = [
  ['/hizmetler/kombi-tamirati/', 'alert', 'Kombim çalışmıyor', 'Yanmıyor, sönüyor ya da arızaya geçiyor.', 'ai-ekip-yanma'],
  ['/hizmetler/kombi-bakimi/', 'check', 'Bakım zamanı geldi', 'Yıllık bakımda neler yapılır, nasıl randevu alınır?', 'ai-ekip-bakim'],
  ['/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-petekleri-isitmiyor/', 'radiator', 'Petekler ısınmıyor', 'Olası nedenler ve makineli petek temizliği.', 'ai-ekip-tesisat'],
  ['/markalar/', 'tag', 'Modelimi seçeyim', 'Markanıza dokunun, modelinizi seçin; servis kaydı hazır açılsın.', 'ai-ekip-olcum'],
  ['/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-basinc-dusuruyor/', 'drop', 'Su akıtıyor, basınç düşüyor', 'Basınç neden düşer, ne zaman servis gerekir?', 'ai-ekip-basinc'],
  ['/fiyat-teklifi/', 'mesaj', 'Fiyat teklifi istiyorum', 'Hizmeti ve markanızı seçin, teklifi WhatsApp’tan alın.', 'ai-ekip-revizyon'],
];
export const yonlendirme = () => html`<section class="section yonlen" aria-labelledby="yonlen-baslik">
  <div class="wrap">
    ${bas('yonlen-baslik', 'Ne yapmak istiyorsunuz?')}
    <ul class="yonlen__liste">${YONLER.map(([href, ic, t, d, g]) => html`<li><a class="yol k3" href="${href}">
      <span class="yol__foto">${img(g, '', { sizes: '(min-width: 1240px) 390px, (min-width: 900px) 31vw, 46vw' })}</span>
      <span class="yol__ikon">${icon(ic)}</span>
      <span class="yol__yazi"><strong>${t}</strong><span>${d}</span></span>${icon('chev-r', 'ico yol__ok')}
    </a></li>`)}</ul>
    <p class="credit">Kart görselleri temsilî görsellerdir.</p>
  </div>
</section>`;

// ---------------------------------------------------------------- süreç
export const surecAna = () => html`<section class="section surec" id="nasil-calisiyoruz" aria-labelledby="surec-baslik">
  <div class="wrap">
    ${bas('surec-baslik', 'Servis nasıl işler?', html`Talepten teslime dört adım. Her adımda ne yapılacağını ve ne ödeyeceğinizi önceden bilirsiniz.`)}
    ${processSteps()}
  </div>
</section>`;

// ---------------------------------------------------------------- ölçerek teşhis
export const olcum = () => html`<section class="section olcum" aria-labelledby="olcum-baslik">
  <div class="olcum__kart">
    <figure class="olcum__foto">${img('ai-ekip-teknisyen-genis', 'Kapağı açık kombinin kontrol kartında multimetreyle ölçüm yapan teknisyen', { sizes: '(min-width: 1000px) 560px, 92vw' })}<figcaption>Temsilî görsel</figcaption></figure>
    <span class="olcum__alet" aria-hidden="true">${img('uc-multimetre', '', { sizes: '(min-width: 1000px) 360px, 48vw' })}</span>
    <div class="olcum__yazi">
      <h2 id="olcum-baslik">Arızayı tahminle değil, ölçerek buluyoruz</h2>
      <p>Parça değiştirmeden önce nedeni buluruz. Teknisyenimiz kombiyi ölçer, sorunu size gösterir ve onayınızı aldıktan sonra işe başlar.</p>
      <ol class="olcum__adim">
        <li><strong>Ölçer</strong><span>Kart, sensör ve fan ölçü aletiyle kontrol edilir.</span></li>
        <li><strong>Söyler</strong><span>Sorun ve ücret işlemden önce bildirilir; karar sizindir.</span></li>
        <li><strong>Test eder</strong><span>Kombi çalıştırılıp denenerek teslim edilir.</span></li>
      </ol>
      ${ikili({ loc: 'olcum' })}
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------- rakamlar: gaz sayacı gibi dönen tamburlar
const RAKAM = '0123456789';
const tambur = (n) => html`<span class="sayac" aria-hidden="true">${String(n).padStart(3, '0').split('').map((c) => html`<span class="sayac__goz"><span class="sayac__tambur sayac__tambur--${c}">${RAKAM.split('').map((r) => html`<i>${r}</i>`)}</span></span>`)}</span><span class="sr-only">${n} </span>`;
export const rakamlar = () => {
  const model = BRANDS.reduce((n, b) => n + modelSayisi(b.slug), 0), mahalle = districts.reduce((n, d) => n + mahalleSayisi(d.slug), 0);
  const liste = [
    [BRANDS.length, 'Hizmet verilen kombi markası', '/markalar/', 'Listede olmayan markalar dahil'],
    [model, 'Kombi modeli', MODELLER_YOLU, 'Modelinizi seçin, servis kaydı açın'],
    [kb.all.length, 'Teknik rehber', KB_ROOT, 'Kombi Teknik Bilgi Merkezi'],
    [mahalle, 'Mahallede servis', '/bolgeler/', `${districts.length} ilçe, Keçiören merkezli`],
  ];
  return html`<section class="rakam" aria-labelledby="rakamlar-baslik">
  <div class="wrap">
    <h2 id="rakamlar-baslik">Rakamlarla Kombi 7/24 Ankara</h2>
    <ul class="rakam__liste" data-gorunce>${liste.map(([n, ad, href, not]) => html`<li><a href="${href}">${tambur(n)}<strong>${ad}</strong><small>${not}</small></a></li>`)}</ul>
  </div>
</section>`;
};

// ---------------------------------------------------------------- neden biz + gerçek saha fotoğrafları
const ILKELER = [
  ['gauge', 'Önce teşhis, sonra işlem', 'Kombi çalıştırılarak kontrol edilir; arızanın nedeni bulunmadan parça değişimine gidilmez.'],
  ['shield', 'Ücret önceden, onay sizden', 'Yapılacak işlem ve ücret işlemden önce paylaşılır. Onayınız olmadan parça değiştirilmez.'],
  ['check', 'Test ederek teslim', 'İşlem sonrası kombi ısıtma ve sıcak su modlarında çalıştırılır, basınç ve bağlantılar kontrol edilir.'],
  ['clock', '7/24 servis talebi', 'Arayın, WhatsApp’tan yazın ya da online servis kaydı oluşturun.'],
];
const MOZAIK = [['saha-kontrol', '(min-width: 1000px) 300px, 50vw'], ['saha-fan', '(min-width: 1000px) 240px, 42vw'], ['saha-anakart', '(min-width: 1000px) 240px, 42vw'], ['saha-petek', '(min-width: 1000px) 560px, 92vw']];
export const nedenBiz = () => html`<section class="section neden" id="neden-biz" aria-labelledby="neden-baslik">
  <div class="wrap">
    ${bas('neden-baslik', 'Neden Kombi 7/24 Ankara?')}
    <div class="neden__ic">
      <div class="neden__yazi">
        <p class="neden__giris">Kombi servisinde güven, ne yapıldığını ve neden yapıldığını bilmekle başlar. Çalışma şeklimizi dört ilkeyle özetliyoruz.</p>
        <ul class="ilkeler">${ILKELER.map(([ic, t, d]) => html`<li>${icon(ic)}<div><h3>${t}</h3><p>${d}</p></div></li>`)}</ul>
        <div class="neden__cagri"><p><strong>Kombinizde ne olduğunu anlatın.</strong> Olası nedenleri konuşalım; yapılacak işlemi ve ücreti cihazı gördükten sonra, işlemden önce söyleyelim.</p>${ikili({ loc: 'neden-biz' })}</div>
      </div>
      <figure class="mozaik" id="sahadan">
        <figcaption class="mozaik__bas">${icon('check', 'ico ico--sm')}Sahadan gerçek kareler</figcaption>
        <ul>${MOZAIK.map(([n, s]) => html`<li>${img(n, SAHA[n][0], { sizes: s })}</li>`)}</ul>
        <p class="mozaik__not">Kendi servislerimizde çektiğimiz fotoğraflar; yalnızca ışık, renk ve netlik iyileştirildi. <a class="link-strong" href="${SAHA_YOLU}">Tüm saha fotoğrafları${icon('chev-r', 'ico ico--sm')}</a></p>
      </figure>
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------- fiyat teklifi
const ETKEN = [
  ['Kombi tipi', 'Yoğuşmalı kombilerde sifon, yoğuşma gideri ve yanma ayarı gibi ek adımlar bulunur.'],
  ['İşlemin kapsamı', 'Bakım, arıza onarımı, revizyon ya da petek temizliği farklı işlem ve süre gerektirir.'],
  ['Cihazın durumu', 'Uzun süre bakım görmemiş, kireçlenmiş ya da kurumlanmış cihazda temizlik daha uzun sürer.'],
  ['Parça ihtiyacı', 'Değişmesi gereken parça varsa gerekçesi ve ücreti önceden söylenir; onayınız alınır.'],
];
const UCRET_MESAJ = 'Merhaba, Kombi 7/24 Ankara. Kombim için fiyat teklifi almak istiyorum.\nİhtiyacım olan hizmet: \nKombi markam / modelim: \nİlçem: ';
export const ucretAna = () => html`<section class="section ucretana" id="ucret" aria-labelledby="ucret-baslik">
  <div class="wrap ucretana__ic">
    <div class="ucretana__yazi">
      ${bas('ucret-baslik', 'Fiyat teklifini WhatsApp’tan alın')}
      <p class="ucretana__ilke">${icon('shield')}<span><strong>Ücret, kombi görüldükten ve arıza tespiti yapıldıktan sonra, işlemden önce bildirilir.</strong> Onayınız olmadan işlem yapılmaz, parça değiştirilmez.</span></p>
      <p class="ucretana__giris">Tek bir rakam söylemek yerine kombinizin bilgilerine göre teklif veriyoruz. Teklifi belirleyen başlıca etkenler:</p>
      <ul class="ucretana__etken">${ETKEN.map(([t, d]) => html`<li>${icon('check')}<span><strong>${t}.</strong> ${d}</span></li>`)}</ul>
    </div>
    <div class="ucretana__kart">
      <h3>${icon('whatsapp')}Hangi hizmet için teklif istiyorsunuz?</h3>
      <ul class="ucretana__sec">${HIZMETLER.map((h) => html`<li><a href="${UCRET_YOLU}?hizmet=${h.id}" data-track="ucret_click" data-loc="ucret-${h.id}">${icon(h.ikon)}<span><strong>${h.ad}</strong><small>${h.alt}</small></span></a></li>`)}</ul>
      <p class="ucretana__not">Seçiminizle teklif formu açılır; markanızı, ilçenizi ve notunuzu yazarsınız. Talebiniz WhatsApp’ta hazır mesaj olarak açılır.</p>
      <a class="btn btn--wa" href="${waHref(UCRET_MESAJ)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="ucret">${icon('whatsapp')}<span>WhatsApp’tan teklif iste</span></a>
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------- servis talebi: üç yol ve form
export const talepAna = () => html`<section class="section talep" id="servis-kaydi" aria-labelledby="talep-baslik">
  <span id="kayit" class="anchor-alias" aria-hidden="true"></span><span id="servis-talebi" class="anchor-alias" aria-hidden="true"></span>
  <div class="wrap">
    <p class="canli"><span class="live-dot" aria-hidden="true"></span>Çevrim içi, talepler 7/24 alınır</p>
    <h2 id="talep-baslik">7/24 KOMBİ SERVİS TALEBİ</h2>
    <p class="talep__metin">Gece ya da gündüz, size uygun yolu seçin. Talebinizi aldıktan sonra size dönüş yapar, arızayı dinler ve ziyaret zamanını birlikte planlarız.</p>
    <ol class="yollar">
      <li class="k3"><h3>Hemen arayın</h3><p>Arızayı anlatın; güvenle yapabileceğiniz kontrollere birlikte bakalım.</p>${araKart({ loc: 'talep247' })}</li>
      <li class="k3"><h3>WhatsApp’tan yazın</h3><p>Ekrandaki kodun ya da kombinin fotoğrafını gönderin, hazırlıklı gelelim.</p>${yazKart({ msg: 'Merhaba, Kombi 7/24 Ankara. 7/24 kombi servis talebi oluşturmak istiyorum.', loc: 'talep247' })}</li>
      <li class="k3"><h3>Servis kaydı açın</h3><p>Aşağıdaki formu yaklaşık bir dakikada doldurun; talep WhatsApp mesajı olarak hazırlanır.</p><a class="btn btn--ink" href="#servis-formu" data-track="form_cta_click" data-loc="talep247">${icon('form')}<span>Forma geçin</span></a></li>
    </ol>
    <div class="talep__ic">
      <div class="talep__yan">
        <h3>Arama yapmadan servis kaydı</h3>
        <p class="talep__metin">Formu doldurun; talebiniz WhatsApp’ta hazır mesaj olarak açılsın. Mesajı göndermeniz yeterli.</p>
        ${sembolListe(['Yaklaşık bir dakikada doldurulur', 'Hata kodunu ya da fotoğrafı eklerseniz hazırlıklı geliriz', 'Ücret, arıza tespitinden sonra ve işlemden önce bildirilir', 'Bilgileriniz sitemizde saklanmaz'])}
        <span class="talep__gorsel" aria-hidden="true">${img('uc-kayit', '', { sizes: '(min-width: 1000px) 470px, 92vw' })}</span>
      </div>
      ${serviceForm({ id: 'servis-formu', title: 'Servis Kaydı Aç', headingLevel: 3 })}
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------- bölgeler: harita ve ilçe maketleri
const ilceKarti = (d, i) => {
  const n = mahalleSayisi(d.slug);
  return html`<li class="ilce k3" data-ilce="${d.slug}">
      <span class="ilce__maket">${img(`maket-${d.slug}`, `${d.name} maketi: ${MAKET[d.slug]}`, { sizes: '(min-width: 1240px) 290px, (min-width: 1000px) 24vw, (min-width: 640px) 44vw, 80vw' })}</span>
      <h3 class="ilce__ad"><i aria-hidden="true">${i + 1}</i><a href="/bolgeler/${d.path}/">${d.name}<span class="sr-only"> kombi servisi</span></a>${d.slug === 'kecioren' ? html`<b>Merkezimiz</b>` : ''}</h3>
      <p class="ilce__metin">${d.neighborhoods.slice(0, 4).join(', ')}</p>
      <p class="ilce__yol"><a class="btn btn--ember btn--sm" href="/servis-kaydi/?ilce=${encodeURIComponent(d.name)}#servis-formu" data-talep-ilce="${d.name}" data-track="form_cta_click" data-loc="bolge-${d.slug}"><span>Servis kaydı</span></a><span>${n} mahalle${icon('chev-r', 'ico ico--sm')}</span></p>
    </li>`;
};
export const bolgelerAna = () => html`<section class="section bolgeana" id="bolgeler" aria-labelledby="bolgeler-baslik">
  <div class="wrap">
    ${bas('bolgeler-baslik', 'Ankara hizmet bölgeleri', 'Merkezimiz Keçiören Osmangazi’de. Dokuz ilçenin bütün mahallelerinde bakım, onarım, revizyon ve petek temizliği hizmeti veriyoruz.')}
    <div class="bolgeana__ic" data-ilce-sec>
      <div class="bolgeana__harita">${serviceAreaMap({ compact: true })}${mahalleFinder()}</div>
      <ul class="ilceler" data-raf>${orderedDistricts.map(ilceKarti)}</ul>
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------- servisi aramadan önce üç kontrol
export const ucKontrol = () => html`<section class="section kontrol" aria-labelledby="kontrol-baslik">
  <div class="wrap kontrol__ic">
    <figure class="kontrol__alet" data-gorunce>
      <span class="kontrol__kadran">${img('uc-manometre', 'Kombi basınç göstergesi: ibre yeşil alanda, 1 ile 1,5 bar arasında', { sizes: '(min-width: 1000px) 420px, 72vw' })}<span class="kontrol__ibre" aria-hidden="true">${img('uc-ibre', '', { sizes: '(min-width: 1000px) 420px, 72vw' })}</span></span>
      <figcaption>Kombi soğukken ibre <strong>1–1,5 bar</strong> arasında olmalı.</figcaption>
    </figure>
    <div>
      ${bas('kontrol-baslik', 'Servisi aramadan önce üç kontrol', 'Kombinin kapağını açmadan güvenle yapılır; sorunu daha hızlı anlamamızı sağlar.')}
      <ol class="kontrol__liste">
        <li><strong>Basınç göstergesi</strong> 1–2 bar aralığında mı? Çok düşükse kombi güvenlik nedeniyle çalışmayabilir.</li>
        <li><strong>Gaz vanası</strong> açık mı, kombinin <strong>elektriği</strong> geliyor mu?</li>
        <li><strong>Ekrandaki kodu</strong> not edin. Kombiyi en fazla bir kez resetleyin; hata tekrar ediyorsa denemeyi bırakın.</li>
      </ol>
      <aside class="gazuyari" aria-label="Gaz kokusu uyarısı">${icon('alert')}<p><strong>Gaz kokusu alırsanız</strong> kombiyi çalıştırmayın, elektrik anahtarlarına dokunmayın. Gaz vanasını kapatın, ortamı havalandırın ve <strong>187 Doğal Gaz Acil</strong> hattını arayın.</p></aside>
    </div>
  </div>
</section>`;
