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
    description: 'Kombi 7/24 Ankara servis kaydı, telefon ve WhatsApp iletişimi kapsamında işlenen kişisel veriler hakkında 6698 sayılı KVKK uyarınca aydınlatma metni.',
    html: () => `
${draftNotice}
<p>Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) md. 10 ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, internet sitemiz, servis kayıt formu, telefon ve WhatsApp üzerinden bizimle paylaştığınız kişisel verilerin işlenmesine ilişkin olarak sizi bilgilendirmek amacıyla hazırlanmıştır.</p>

<h2>1. Veri sorumlusu</h2>
${contactBlock()}

<h2>2. İşlenen kişisel veriler</h2>
<ul>
  <li><strong>Kimlik ve iletişim:</strong> ad soyad, telefon numarası</li>
  <li><strong>Hizmet adresi bilgisi:</strong> ilçe, mahalle ve açık adres</li>
  <li><strong>Talep bilgisi:</strong> talep/arıza türü, kombi markası ve modeli, tercih ettiğiniz tarih ve saat aralığı, eklemek istediğiniz açıklama</li>
  <li><strong>Görsel:</strong> kendi tercihinizle WhatsApp sohbetine eklediğiniz kombi veya arıza fotoğrafları</li>
  <li><strong>İşlem güvenliği:</strong> internet sitesini ziyaretinize ait, barındırma hizmeti sağlayıcısının tuttuğu teknik kayıtlar (IP adresi, tarayıcı bilgisi, erişim zamanı)</li>
</ul>
<p><strong>Servis kayıt formu hakkında önemli not:</strong> Formdaki bilgiler sitemizde veya herhangi bir sunucuda <strong>saklanmaz</strong>. Form, girdiğiniz bilgileri cihazınızda bir WhatsApp mesajına dönüştürür; bilgiler ancak siz WhatsApp’ta mesajı göndermeyi onayladığınızda tarafımıza iletilir. Seçtiğiniz fotoğraflar siteye yüklenmez; WhatsApp sohbetine sizin tarafınızdan eklenir.</p>
<p>Formda sağlık bilgisi, kimlik numarası veya özel nitelikli kişisel veri talep edilmez. Açıklama alanına bu tür bilgiler yazmamanızı rica ederiz.</p>

<h2>3. İşleme amaçları</h2>
<ul>
  <li>Servis talebinizin alınması, sizinle iletişime geçilmesi ve servis ziyaretinin planlanması</li>
  <li>Kombi arıza, bakım ve teknik servis hizmetinin yürütülmesi, ücret ve işlem bilgisinin paylaşılması</li>
  <li>Talep ve şikâyetlerinizin takibi</li>
  <li>İnternet sitesinin ve formun güvenliğinin sağlanması, otomatik (spam) gönderimlerin engellenmesi</li>
  <li>Mevzuattan doğan yükümlülüklerin (fatura ve muhasebe kayıtları gibi) yerine getirilmesi</li>
</ul>

<h2>4. Hukuki sebepler ve toplama yöntemi</h2>
<p>Kişisel verileriniz; internet sitemizdeki servis kayıt formu aracılığıyla hazırlanıp WhatsApp üzerinden gönderdiğiniz mesajlar, telefon görüşmeleri ve doğrudan WhatsApp yazışmaları yoluyla, kısmen otomatik yollarla elektronik ortamda toplanır. Verileriniz KVKK md. 5/2 kapsamında;</p>
<ul>
  <li>(c) bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (servis talebinin alınması ve hizmetin verilmesi),</li>
  <li>(ç) veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması,</li>
  <li>(f) temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatlerimiz için zorunlu olması (site ve form güvenliği)</li>
</ul>
<p>hukuki sebeplerine dayanılarak işlenir.</p>

<h2>5. Aktarım</h2>
<p>Kişisel verileriniz yalnızca yukarıdaki amaçlarla sınırlı olarak;</p>
<ul>
  <li>internet sitesinin barındırıldığı hizmet sağlayıcıya (site ziyaretine ait teknik kayıtlar bakımından) KVKK md. 9’da öngörülen güvencelerle,</li>
  <li>talep etmeniz halinde mevzuat gereği yetkili kamu kurum ve kuruluşlarına</li>
</ul>
<p>aktarılabilir. Servis talebiniz WhatsApp üzerinden iletildiği için mesajınız ve eklediğiniz fotoğraflar, WhatsApp hizmet sağlayıcısının (WhatsApp/Meta) altyapısı üzerinden iletilir ve bu sağlayıcının kendi gizlilik koşullarına tabidir. Servis kaydını WhatsApp yerine telefonla da iletebilirsiniz. Kişisel verileriniz pazarlama amacıyla üçüncü kişilerle paylaşılmaz.</p>

<h2>6. Saklama süresi</h2>
<p>WhatsApp üzerinden iletilen servis talepleri ve yazışmalar, talebin sonuçlanmasından itibaren ${fill('', 'saklama süresi, ör. 2 yıl')} süreyle; fatura ve muhasebe kayıtları ilgili mevzuatta öngörülen süre boyunca saklanır. Süre sonunda veriler silinir, yok edilir veya anonim hale getirilir.</p>

<h2>7. KVKK md. 11 kapsamındaki haklarınız</h2>
<p>Kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK md. 7 çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme haklarına sahipsiniz.</p>

<h2>8. Başvuru</h2>
<p>Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak yukarıdaki adrese yazılı olarak veya ${fill(site.email, 'başvuru e-posta adresi')} adresine iletebilirsiniz. Başvurunuz en geç otuz gün içinde ücretsiz olarak sonuçlandırılır.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },

  'gizlilik-politikasi': {
    title: 'Gizlilik Politikası | Kombi 7/24 Ankara',
    h1: 'Gizlilik Politikası',
    description: 'Kombi 7/24 Ankara internet sitesinde hangi bilgilerin toplandığı, nasıl korunduğu ve nasıl kullanıldığı hakkında gizlilik politikası.',
    html: () => `
${draftNotice}
<p>Bu politika, ${site.domain} internet sitesini ziyaret ettiğinizde ve servis talebi oluşturduğunuzda bilgilerinizin nasıl ele alındığını açıklar. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi için <a href="/kvkk-aydinlatma-metni/">KVKK Aydınlatma Metni</a>’ni inceleyebilirsiniz.</p>
<h2>Topladığımız bilgiler</h2>
<p>Siteyi yalnızca ziyaret ettiğinizde sizden kişisel bilgi istenmez. Servis kayıt formu; ad soyad, telefon, ilçe, mahalle, adres, kombi bilgisi, talep türü ve isteğe bağlı tarih, saat ve açıklama alanlarından oluşur. <strong>Form bu bilgileri sitemizde saklamaz ve hiçbir sunucuya göndermez;</strong> girdiğiniz bilgiler cihazınızda bir WhatsApp mesajına dönüştürülür ve yalnızca siz WhatsApp’ta mesajı gönderdiğinizde bize ulaşır.</p>
<h2>Bilgileri nasıl koruyoruz?</h2>
<ul>
  <li>Site yalnızca şifreli bağlantı (HTTPS) üzerinden yayınlanır.</li>
  <li>Form verileri sitede veya bir veritabanında tutulmaz; seçtiğiniz fotoğraflar siteye yüklenmez.</li>
  <li>WhatsApp üzerinden gelen talepler yalnızca servis talebini değerlendiren kişiler tarafından görüntülenir.</li>
  <li>Sitede reklam veya üçüncü taraf izleme kodu bulunmaz.</li>
</ul>
<h2>Analitik</h2>
<p>Sitenin nasıl kullanıldığını anlamak için ileride Google Analytics kullanılabilir. Bu durumda analitik çerezleri yalnızca onay vermeniz halinde çalışır ve form içeriği gibi kişisel bilgiler analitik araçlarına gönderilmez. Ayrıntılar için <a href="/cerez-politikasi/">Çerez Politikası</a>’na bakabilirsiniz.</p>
<h2>Dış bağlantılar</h2>
<p>Sitede Google Haritalar ve WhatsApp gibi dış hizmetlere bağlantılar bulunur. Bu bağlantılara tıkladığınızda ilgili hizmetin kendi gizlilik koşulları geçerli olur.</p>
<h2>İletişim</h2>
<p>Gizlilikle ilgili sorularınız için ${site.phone.display} numarasından veya ${fill(site.email, 'e-posta adresi')} adresinden bize ulaşabilirsiniz.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },

  'cerez-politikasi': {
    title: 'Çerez Politikası | Kombi 7/24 Ankara',
    h1: 'Çerez Politikası',
    description: 'Kombi 7/24 Ankara internet sitesinde kullanılan çerezler ve tarayıcı depolaması hakkında bilgilendirme.',
    html: () => `
<p>Çerezler, ziyaret ettiğiniz internet sitesinin tarayıcınıza kaydettiği küçük metin dosyalarıdır.</p>
<h2>Bu sitede kullanılan çerezler</h2>
<p>Sitemiz varsayılan olarak <strong>reklam, pazarlama veya izleme çerezi kullanmaz</strong>. Sitenin çalışması için gerekli olan sınırlı tarayıcı depolaması dışında cihazınıza bilgi kaydedilmez:</p>
<div class="table-wrap"><table>
<thead><tr><th scope="col">Ad</th><th scope="col">Tür</th><th scope="col">Amaç</th><th scope="col">Süre</th></tr></thead>
<tbody>
<tr><th scope="row">k724-consent</th><td>Zorunlu (yerel depolama)</td><td>Analitik çerez tercihinizin hatırlanması (yalnızca analitik etkinse)</td><td>12 ay</td></tr>
<tr><th scope="row">k724-last</th><td>Zorunlu (oturum depolaması)</td><td>Aynı servis talebinin yanlışlıkla iki kez gönderilmesinin önlenmesi</td><td>Tarayıcı oturumu</td></tr>
</tbody></table></div>
<h2>Analitik çerezler</h2>
<p>Site ileride Google Analytics 4 ile ölçümlenirse, analitik çerezler (<code>_ga</code>, <code>_ga_*</code>) yalnızca sayfanın altında çıkan bilgilendirmede “Kabul et” seçeneğini işaretlemeniz halinde çalışır. Onay vermezseniz analitik kod yüklenmez. Tercihinizi tarayıcınızın site verilerini temizleyerek değiştirebilirsiniz.</p>
<h2>Çerezleri yönetme</h2>
<p>Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz. Zorunlu depolamayı engellemek sitenin temel işlevlerini etkilemez.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },

  'kullanim-sartlari': {
    title: 'Kullanım Şartları | Kombi 7/24 Ankara',
    h1: 'Kullanım Şartları',
    description: 'Kombi 7/24 Ankara internet sitesinin kullanımına ilişkin şartlar ve bilgilendirme içeriklerinin niteliği.',
    html: () => `
${draftNotice}
<p>${site.domain} internet sitesini kullanarak aşağıdaki şartları kabul etmiş sayılırsınız.</p>
<h2>Bilgilendirme içerikleri</h2>
<p>Sitedeki rehber ve blog yazıları genel bilgilendirme amaçlıdır. Kombinizle ilgili kesin teşhis yalnızca yerinde yapılan teknik kontrolle konulabilir. Gaz, elektrik ve cihazın iç aksamına yönelik işlemler yetkin teknik personel tarafından yapılmalıdır. Gaz kokusu gibi acil durumlarda 187 Doğal Gaz Acil hattını arayın.</p>
<h2>Bağımsız servis bildirimi</h2>
<p>Kombi 7/24 Ankara profesyonel bir kombi teknik servisidir ve kombi üreticilerinin yetkili servisi değildir. Sitede geçen kombi marka adları yalnızca hizmet verilen cihazları belirtmek amacıyla kullanılmıştır; bu markaların yetkili servisi olduğumuz anlamına gelmez. Marka adları ilgili sahiplerine aittir.</p>
<h2>Servis talepleri</h2>
<p>Site üzerinden oluşturulan servis kaydı bir randevu talebidir; servis zamanı ve ücret bilgisi sizinle iletişime geçildikten sonra netleşir. Yanlış veya başkasına ait iletişim bilgisiyle talep oluşturulmamalıdır.</p>
<h2>Fikri mülkiyet</h2>
<p>Sitedeki metinler, fotoğraflar ve görseller Kombi 7/24 Ankara’ya aittir; izin alınmadan kopyalanamaz.</p>
<h2>Değişiklikler</h2>
<p>Bu şartlar gerektiğinde güncellenebilir. Güncel metin her zaman bu sayfada yayınlanır.</p>
<p class="muted">Son güncelleme: ${site.legal.lastUpdated}</p>`,
  },
};

export const about = {
  title: 'Hakkımızda | Kombi 7/24 Ankara',
  description:
    'Kombi 7/24 Ankara; Keçiören merkezli, Ankara’nın 9 ilçesinde kombi arıza, bakım ve petek temizliği hizmeti veren profesyonel teknik servis. Çalışma ilkelerimiz.',
  h1: 'Kombi 7/24 Ankara Hakkında',
  lead: 'Keçiören Osmangazi’deki adresimizden Ankara’nın 9 ilçesinde kombi arıza, bakım ve petek temizliği hizmeti veriyoruz. Servis taleplerini 7 gün 24 saat telefon, WhatsApp ve internet sitemiz üzerinden alıyoruz.',
};
