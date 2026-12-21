// Kurumsal ve yasal sayfaların içerikleri.
// Yasal metinler, işletmeye özel bilgiler (unvan, vergi no, KEP, e-posta, saklama süreleri)
// doğrulanmadığı için taslak niteliğindedir; boş alanlar sayfada "doldurulacak" olarak işaretlenir.

import { site } from '../config.mjs';

const fill = (value, label) =>
  value ? value : `<mark class="todo" title="İşletme tarafından doldurulacak">[${label} — işletme tarafından doldurulacak]</mark>`;

const addressLine = `${site.address.street}, ${site.address.postalCode} ${site.address.district} / ${site.address.city}`;

export const legalIsDraft = !site.legal.controllerTitle;

const draftNotice = legalIsDraft
  ? `<aside class="callout callout--info"><p>Bu metin, işletmeye ait resmi bilgiler (unvan, vergi bilgileri, iletişim adresi) eklendikten ve bir hukuk danışmanı tarafından gözden geçirildikten sonra kesinleşecektir.</p></aside>`
  : '';

const contactBlock = () => `
<ul class="plain-list">
  <li><strong>Veri sorumlusu:</strong> ${fill(site.legal.controllerTitle, 'Ticari unvan / işletme sahibinin adı soyadı')} (“Kombi 7/24 Ankara”)</li>
  <li><strong>Adres:</strong> ${addressLine}</li>
  <li><strong>Telefon:</strong> ${site.phone.display}</li>
  <li><strong>E-posta:</strong> ${fill(site.email, 'E-posta adresi')}</li>
  <li><strong>KEP adresi (varsa):</strong> ${fill(site.legal.kepAddress, 'KEP adresi')}</li>
</ul>`;

export const legalPages = {
  'kvkk-aydinlatma-metni': {
    title: 'KVKK Aydınlatma Metni | Kombi 7/24 Ankara',
    h1: 'Kişisel Verilerin Korunması Aydınlatma Metni',
    description: 'Kombi 7/24 Ankara’ya WhatsApp, servis kayıt formu ve servis ziyareti sırasında verdiğiniz bilgilerin nasıl işlendiği: 6698 sayılı KVKK md. 10 aydınlatma metni.',
    html: () => `
${draftNotice}
<p>Kombi 7/24 Ankara olarak Keçiören’deki dükkânımızdan Ankara’nın 9 ilçesinde kombi arıza, bakım ve petek temizliği hizmeti veriyoruz. İşimiz evinize gelmek olduğu için adınızı, telefonunuzu ve adresinizi bilmemiz gerekiyor. Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) md. 10 ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, bu bilgilerle ne yaptığımızı sade bir dille anlatır.</p>

<h2>1. Veri sorumlusu</h2>
${contactBlock()}

<h2>2. Hangi bilgileriniz, nerede işlenir?</h2>
<div class="table-wrap"><table>
<thead><tr><th scope="col">Nerede</th><th scope="col">Hangi bilgiler</th></tr></thead>
<tbody>
<tr><th scope="row">Servis kayıt ve iletişim formu</th><td>Ad soyad, telefon, ilçe, mahalle, açık adres, kombi markası ve modeli, ekrandaki hata kodu, talep türü, tercih ettiğiniz gün ve saat, açıklamanız. Form bu bilgileri <strong>hiçbir sunucuya göndermez ve saklamaz</strong>; cihazınızda bir WhatsApp mesajına çevirir. Bilgiler ancak siz WhatsApp’ta “Gönder”e bastığınızda bize ulaşır.</td></tr>
<tr><th scope="row">Fiyat teklifi formu</th><td>Talep türü, kombi markası ve modeli, ilçe, mahalle ve notunuz. Form bu bilgileri <strong>hiçbir sunucuya göndermez ve saklamaz</strong>; yalnızca WhatsApp’ta açılan mesajı hazırlar. Mesaj siz gönderdiğinizde bize ulaşır.</td></tr>
<tr><th scope="row">WhatsApp yazışması ve araması</th><td>Telefon numaranız, WhatsApp profil adınız, mesajlarınız, gönderdiğiniz kombi ve arıza fotoğrafları ya da videoları, arama kaydı (görüşme içeriği kaydedilmez).</td></tr>
<tr><th scope="row">Servis ziyareti</th><td>Hizmet adresi, kombinin marka, model ve seri numarası, tespit edilen arıza ve yapılan işlem, gerektiğinde işlem öncesi ve sonrası çekilen cihaz fotoğrafları (yalnızca kombi ve tesisat; evinizin ya da kişilerin görüntüsü değil).</td></tr>
<tr><th scope="row">Fatura ve ödeme</th><td>Fatura için ad soyad veya unvan, adres, istenirse vergi kimlik numarası. Kartla ödemede kart bilgileri bize değil, bankanın POS cihazına iletilir.</td></tr>
<tr><th scope="row">İnternet sitesi</th><td>Siteyi barındıran hizmet sağlayıcının tuttuğu teknik erişim kayıtları (IP adresi, tarayıcı, erişim zamanı). Sitede reklam ya da izleme çerezi yoktur.</td></tr>
</tbody></table></div>
<p>Sizden T.C. kimlik numarası, sağlık bilgisi veya başka bir özel nitelikli kişisel veri istemiyoruz. Açıklama alanına ya da WhatsApp’a bu tür bilgileri yazmamanızı rica ederiz.</p>

<h2>3. Bilgilerinizi ne için kullanıyoruz?</h2>
<ul>
  <li>Servis talebinizi almak, sizi geri aramak ya da yazmak, ekibimizin evinize geliş gününü ve saatini planlamak</li>
  <li>Kombinizdeki arızayı tespit etmek, işlemi yapmak ve ücreti işlemden önce size bildirmek</li>
  <li>Yapılan işlemin kaydını tutmak; aynı arıza tekrar ederse geçmiş işlemi görebilmek</li>
  <li>Fatura düzenlemek ve vergi mevzuatındaki saklama yükümlülüklerini yerine getirmek</li>
  <li>Şikâyet ve taleplerinizi yanıtlamak, olası bir uyuşmazlıkta hakkımızı kullanabilmek</li>
  <li>İnternet sitesinin güvenli çalışmasını sağlamak</li>
</ul>
<p>Bilgilerinizi reklam, kampanya duyurusu veya toplu mesaj göndermek için kullanmayız; satmayız ve kiralamayız.</p>

<h2>4. Hukuki sebepler ve toplama yöntemi</h2>
<p>Bilgileriniz form, WhatsApp, telefon ve servis ziyareti yoluyla, kısmen otomatik (form, WhatsApp) ve kısmen otomatik olmayan yollarla (servis fişi, fatura) toplanır ve KVKK md. 5/2 kapsamında şu sebeplere dayanır:</p>
<ul>
  <li><strong>(c) Sözleşmenin kurulması ve ifası:</strong> servis talebinin alınması, ziyaretin planlanması ve işlemin yapılması</li>
  <li><strong>(ç) Hukuki yükümlülük:</strong> fatura ve muhasebe kayıtları (Vergi Usul Kanunu, Türk Ticaret Kanunu)</li>
  <li><strong>(e) Bir hakkın tesisi, kullanılması veya korunması:</strong> yapılan işlemin ve fotoğrafların uyuşmazlık halinde delil olarak saklanması</li>
  <li><strong>(f) Meşru menfaat:</strong> site güvenliği ve işlem geçmişinin tutulması</li>
</ul>
<p>Servis talebinizin WhatsApp üzerinden yurt dışına aktarılması için ayrıca <strong>açık rızanızı</strong> alırız (bkz. 5. madde).</p>

<h2>5. Bilgileriniz kime aktarılır?</h2>
<ul>
  <li><strong>WhatsApp (Meta Platforms):</strong> İletişim kanalımız WhatsApp olduğu için mesajlarınız ve fotoğraflarınız bu hizmetin sunucuları üzerinden iletilir. Sunucular yurt dışında bulunduğundan bu aktarım KVKK md. 9 kapsamında açık rızanıza dayanır; formdaki onay kutusu bu rızadır. Rıza vermek zorunda değilsiniz: WhatsApp kullanmak istemezseniz dükkânımıza uğrayarak servis kaydı açabilirsiniz. Rızanızı dilediğiniz an geri alabilirsiniz; geri alma, önceki aktarımları etkilemez.</li>
  <li><strong>Barındırma hizmeti sağlayıcısı:</strong> sitenin teknik erişim kayıtları bakımından, KVKK md. 9’daki güvencelerle (sunucuları yurt dışında olabilir)</li>
  <li><strong>Mali müşavir ve ilgili kamu kurumları:</strong> fatura ve vergi kayıtları bakımından, mevzuatın gerektirdiği ölçüde</li>
  <li><strong>Yetkili kamu kurum ve kuruluşları ile yargı mercileri:</strong> yalnızca kanunen istenmesi halinde</li>
</ul>
<p>Bilgileriniz kombi üreticilerine, parça satıcılarına veya başka servislere verilmez.</p>

<h2>6. Ne kadar saklıyoruz?</h2>
<ul>
  <li>WhatsApp yazışmaları ve servis kayıtları: işlemin bitiminden itibaren ${fill(site.legal.retention, 'saklama süresi, ör. 2 yıl')}</li>
  <li>Fatura ve muhasebe kayıtları: Vergi Usul Kanunu ve Türk Ticaret Kanunu’ndaki süre boyunca (genel olarak 10 yıl)</li>
  <li>Sitenin teknik erişim kayıtları: barındırma sağlayıcısının ve 5651 sayılı Kanun’un öngördüğü süre boyunca</li>
</ul>
<p>Süre dolunca bilgileriniz silinir, yok edilir veya anonim hale getirilir.</p>

<h2>7. KVKK md. 11 kapsamındaki haklarınız</h2>
<p>Bilgilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi isteme, hangi amaçla işlendiğini ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında kimlere aktarıldığını bilme, eksik veya yanlışsa düzeltilmesini, KVKK md. 7 çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı kişilere bildirilmesini isteme, yalnızca otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuca itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğradıysanız zararın giderilmesini isteme haklarınız vardır.</p>

<h2>8. Nasıl başvurursunuz?</h2>
<p>Taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak, kimliğinizi gösteren bilgilerle birlikte yazılı olarak dükkân adresimize, ${fill(site.email, 'başvuru e-posta adresi')} adresine${site.legal.kepAddress ? ` veya ${site.legal.kepAddress} KEP adresine` : ''} iletebilirsiniz. Başvurunuzu en geç 30 gün içinde ücretsiz yanıtlarız. Yanıtımızı yeterli bulmazsanız Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },

  'gizlilik-politikasi': {
    title: 'Gizlilik Politikası | Kombi 7/24 Ankara',
    h1: 'Gizlilik Politikası',
    description: 'Kombi 7/24 Ankara sitesinde neyin toplanmadığı, servis kayıt formunun nasıl çalıştığı ve evinize gelen ekibimizin bilgilerinize nasıl davrandığı.',
    html: () => `
${draftNotice}
<p>Bu sayfa, ${site.domain} sitesini kullanırken ve ekibimiz evinize geldiğinde gizliliğinizi nasıl koruduğumuzu kısaca anlatır. Hukuki ayrıntılar <a href="/kvkk-aydinlatma-metni/">KVKK Aydınlatma Metni</a>’nde yer alır.</p>
<h2>Sitede neyi toplamıyoruz?</h2>
<ul>
  <li>Üyelik, giriş veya hesap yok.</li>
  <li>Reklam, yeniden pazarlama ya da izleme çerezi yok; sosyal medya takip kodu yok.</li>
  <li>Servis kayıt formu bilgilerinizi bir sunucuya göndermez ve veritabanında tutmaz. Formu doldurduğunuzda cihazınızda bir WhatsApp mesajı hazırlanır; göndermeyi siz onaylarsınız.</li>
  <li>Seçtiğiniz fotoğraflar siteye yüklenmez, doğrudan WhatsApp sohbetine sizin tarafınızdan eklenir.</li>
</ul>
<h2>Üçüncü taraf içerikler</h2>
<p>Google Haritalar yalnızca “Google Haritalar’ı yükle” düğmesine bastığınızda açılır. Düğmeye basmadan önce gördüğünüz konum haritası OpenStreetMap verisiyle sitenin kendi sunucusundan gelir ve çerez kullanmaz. WhatsApp bağlantıları sizi WhatsApp uygulamasına yönlendirir; orada WhatsApp’ın kendi gizlilik koşulları geçerlidir.</p>
<h2>Evinize geldiğimizde</h2>
<ul>
  <li>Teknisyenimiz yalnızca kombinin ve tesisatın fotoğrafını çeker; evinizin içini, aile bireylerini veya eşyalarınızı fotoğraflamaz.</li>
  <li>Adres ve telefon bilginiz yalnızca servise giden ekiple paylaşılır.</li>
  <li>Size reklam mesajı göndermeyiz; ileride bakım hatırlatması göndermek istersek önce ayrıca izninizi sorarız.</li>
</ul>
<h2>Analitik</h2>
<p>Sitede şu an ziyaretçi ölçümü yapılmıyor. İleride Google Analytics eklenirse yalnızca sayfanın altındaki bilgilendirmede “Kabul et”i seçerseniz çalışır. Ayrıntılar <a href="/cerez-politikasi/">Çerez Politikası</a>’ndadır.</p>
<h2>İletişim</h2>
<p>Gizlilikle ilgili sorularınızı WhatsApp’tan ${site.phone.display} numarasına${site.email ? ` veya ${site.email} adresine` : ''} iletebilirsiniz.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },

  'cerez-politikasi': {
    title: 'Çerez Politikası | Kombi 7/24 Ankara',
    h1: 'Çerez Politikası',
    description: 'Kombi 7/24 Ankara sitesi reklam ve izleme çerezi kullanmaz. Sitede kullanılan depolama, Google Haritalar ve olası analitik hakkında bilgilendirme.',
    html: () => `
<p>Çerezler, bir internet sitesinin tarayıcınıza kaydettiği küçük dosyalardır. Bu politika, KVKK ve Kişisel Verileri Koruma Kurumu’nun Çerez Uygulamaları Hakkında Rehberi esas alınarak hazırlanmıştır.</p>
<h2>Kısaca</h2>
<p><strong>Siteyi açtığınızda cihazınıza hiçbir çerez yazılmaz.</strong> Reklam, pazarlama, yeniden hedefleme veya sosyal medya çerezi kullanmıyoruz. Fontlar, görseller ve kodlar sitenin kendi sunucusundan gelir.</p>
<h2>Sitenin kendi depolaması</h2>
<div class="table-wrap"><table>
<thead><tr><th scope="col">Ad</th><th scope="col">Tür</th><th scope="col">Amaç</th><th scope="col">Süre</th></tr></thead>
<tbody>
<tr><th scope="row">k724-consent</th><td>Zorunlu, yerel depolama</td><td>Analitik tercihinizi (kabul/ret) hatırlamak. Yalnızca site analitik kullanıyorsa ve siz bir seçim yaptıysanız oluşur.</td><td>Siz silene kadar</td></tr>
</tbody></table></div>
<h2 id="ucuncu-taraf">Üçüncü taraf içerik: Google Haritalar</h2>
<p>Konum haritası önce sitenin kendi sunucusundan gelen, çerezsiz bir görsel olarak gösterilir. “Google Haritalar’ı yükle” düğmesine bastığınızda harita Google’dan yüklenir; bu durumda Google, kendi çerezlerini (ör. <code>NID</code>) kullanabilir ve IP adresiniz Google’a iletilir. Bu çerezler Google’ın sorumluluğundadır; ayrıntılar için Google’ın gizlilik politikasına bakabilirsiniz. Düğmeye basmazsanız Google’a bağlanılmaz.</p>
<h2>Analitik çerezler</h2>
<p>Şu an kullanılmıyor. İleride Google Analytics 4 eklenirse analitik çerezler (<code>_ga</code>, <code>_ga_*</code>) yalnızca sayfanın altındaki bilgilendirmede “Kabul et”i seçerseniz yüklenir. “Reddet” derseniz ya da hiçbir şey seçmezseniz yüklenmez; reddetmek sitenin hiçbir işlevini kısıtlamaz.</p>
<h2>Tercihinizi değiştirme</h2>
<p>Tarayıcınızın ayarlarından bu siteye ait verileri silerek tercihinizi sıfırlayabilir, çerezleri tamamen engelleyebilirsiniz. Site çerezsiz de eksiksiz çalışır.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },

  'kullanim-sartlari': {
    title: 'Kullanım Şartları | Kombi 7/24 Ankara',
    h1: 'Kullanım Şartları',
    description: 'Kombi 7/24 Ankara sitesindeki bilgi merkezi, rehber ve blog içeriklerinin niteliği, servis kaydının işleyişi ve içeriklerin kullanımı.',
    html: () => `
${draftNotice}
<p>${site.domain} sitesini kullanırken aşağıdaki şartlar geçerlidir.</p>
<h2>Rehberler bilgi içindir</h2>
<p>Arıza rehberleri ve blog yazıları kombinizde neler olup bittiğini anlamanız için hazırlanmıştır; tamir talimatı değildir. Kombinin içini açmayın, gaz ve elektrik bağlantılarına dokunmayın: bu işler eğitimli teknik personel işidir ve yanlış müdahale gaz kaçağı, yangın veya karbonmonoksit zehirlenmesine yol açabilir. Kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, kombinize baksın.</p>
<p><strong>Gaz kokusu alırsanız</strong> kombiyi ve elektrik düğmelerini kullanmayın, ortamı havalandırın, binayı terk edin ve 187 Doğal Gaz Acil hattını arayın. Yaralanma veya zehirlenme şüphesinde 112’yi arayın.</p>
<h2>Bağımsız servis bildirimi</h2>
<p>${site.independentNotice} Garanti süresi devam eden cihazlarda üreticinin garanti şartlarını kontrol etmenizi öneririz; garanti kapsamındaki bir işlemi biz yaparsak bunun garantiyi etkileyip etkilemeyeceğini işlemden önce size söyleriz.</p>
<h2>Servis kaydı ve ücret</h2>
<p>Siteden açtığınız servis kaydı bir randevu talebidir; ziyaret zamanı sizinle konuşulduktan sonra kesinleşir. Sitede fiyat yayımlamıyoruz. Arıza yerinde tespit edilir ve ücret, işleme başlamadan önce size bildirilir; onay vermezseniz işlem yapılmaz. 6502 sayılı Tüketicinin Korunması Hakkında Kanun’dan doğan haklarınız saklıdır; uyuşmazlıklarda tüketici hakem heyetlerine ve tüketici mahkemelerine başvurabilirsiniz.</p>
<p>Başkasına ait telefon ya da adresle kayıt açılmamalıdır. 7/24 ifadesi talep alımını anlatır; ziyaret saati ekip durumuna göre planlanır.</p>
<h2>İçeriklerin kullanımı</h2>
<p>Sitenin metinleri, çizimleri, fotoğrafları ve tasarımı 5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında korunur. Kişisel kullanım için okuyabilir, yazdırabilir ve bir sayfanın bağlantısını paylaşabilirsiniz. İçeriği kopyalayıp başka bir sitede, sosyal medya hesabında veya basılı materyalde yayımlamak için yazılı iznimizi almanız gerekir. Ayrıntılar: <a href="/yasal-bilgiler/">Künye, telif ve marka bildirimi</a>.</p>
<h2>Değişiklikler</h2>
<p>Bu şartları gerektiğinde güncelleyebiliriz; güncel metin her zaman bu sayfadadır.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },

  'yasal-bilgiler': {
    title: 'Künye, Telif ve Marka Bildirimi | Kombi 7/24 Ankara',
    h1: 'Künye, telif ve marka bildirimi',
    description: 'Kombi 7/24 Ankara işletme bilgileri (6563 sayılı Kanun md. 3), sitedeki içeriklerin telif durumu, marka adları ve logoların kullanımı, içerik kaldırma başvurusu.',
    html: () => `
${draftNotice}
<h2>İşletme bilgileri</h2>
<p>6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun md. 3 uyarınca:</p>
<ul class="plain-list">
  <li><strong>Unvan:</strong> ${fill(site.legal.controllerTitle, 'Ticari unvan / işletme sahibinin adı soyadı')}</li>
  <li><strong>Tanınan ad:</strong> Kombi 7/24 Ankara</li>
  <li><strong>Adres:</strong> ${addressLine}</li>
  <li><strong>Telefon (WhatsApp):</strong> ${site.phone.display}</li>
  <li><strong>E-posta:</strong> ${fill(site.email, 'E-posta adresi')}</li>
  <li><strong>Vergi dairesi ve numarası:</strong> ${fill(site.legal.taxOffice && site.legal.taxNumber ? `${site.legal.taxOffice} / ${site.legal.taxNumber}` : '', 'Vergi dairesi / vergi numarası')}</li>
  <li><strong>MERSİS veya esnaf sicil numarası:</strong> ${fill(site.legal.registryNo, 'MERSİS / esnaf sicil no')}</li>
  <li><strong>Bağlı olduğu meslek odası:</strong> ${fill(site.legal.chamber, 'Oda adı, ör. Ankara ... Esnaf ve Sanatkârlar Odası')}</li>
  <li><strong>KEP adresi:</strong> ${fill(site.legal.kepAddress, 'KEP adresi (varsa)')}</li>
</ul>
<h2>Telif hakkı</h2>
<p>Sitedeki metinler, sahne çizimleri, blog kapakları, model fotoğrafları ve sayfa tasarımı Kombi 7/24 Ankara’ya aittir ya da sahiplerinin izniyle ve lisans koşullarına uygun kullanılır. Lisanslı görsellerin kaynakları ve lisansları <a href="/gorsel-kaynaklari/">Görsel kaynakları</a> sayfasında listelenir. Konum ve bölge haritaları © OpenStreetMap katkıda bulunanlar verisiyle (ODbL) üretilmiştir.</p>
<p>Bir sayfanın bağlantısını paylaşmak serbesttir. İçeriğin tamamını veya bir bölümünü kopyalayıp yayımlamak, 5846 sayılı Fikir ve Sanat Eserleri Kanunu uyarınca yazılı iznimize bağlıdır.</p>
<h2>Marka adları ve logolar</h2>
<p>Sitede geçen kombi marka adları ve logoları (DemirDöküm, Vaillant, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel, Alarko ve diğerleri) sahiplerinin tescilli markalarıdır. Bu adları ve logoları yalnızca hangi marka cihazlara servis verdiğimizi göstermek için kullanıyoruz. ${site.independentNotice}</p>
<h2>İçerik kaldırma ve düzeltme başvurusu</h2>
<p>Sitedeki bir içeriğin size ait bir hakkı ihlal ettiğini veya hatalı olduğunu düşünüyorsanız; ilgili sayfanın adresini, hakkınızı gösteren bilgiyi ve iletişim bilginizi ${site.email ? `${site.email} adresine ya da ` : ''}WhatsApp’tan ${site.phone.display} numarasına iletin. Başvurunuzu inceleyip haklı bulduğumuz içeriği en kısa sürede, en geç 5651 sayılı Kanun’da öngörülen süreler içinde kaldırır veya düzeltiriz.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },
};

export const about = {
  title: 'Hakkımızda | Kombi 7/24 Ankara',
  description:
    'Kombi 7/24 Ankara; Keçiören merkezli, Ankara’nın 9 ilçesinde kombi arıza, bakım ve petek temizliği hizmeti veren profesyonel teknik servis. Çalışma ilkelerimiz.',
  h1: 'Kombi 7/24 Ankara Hakkında',
  lead: 'Keçiören Osmangazi’deki adresimizden Ankara’nın 9 ilçesinde kombi arıza, bakım ve petek temizliği hizmeti veriyoruz. Servis taleplerini 7 gün 24 saat WhatsApp’tan (sesli arama ya da mesaj) ve internet sitemizdeki servis kaydı formundan alıyoruz.',
};
