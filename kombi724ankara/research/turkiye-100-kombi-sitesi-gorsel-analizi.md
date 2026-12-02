# Türkiye'de 100 kombi servisi sitesinde görsel kullanımı

Hazırlanma tarihi: 2 Aralık 2026 · Toplam site: **101**

- **51 site** daha önce gerçek tarayıcıyla açılıp incelendi (bkz. `turkiye-50-kombi-servisi-analizi.md`).
- **50 site** bu çalışmada yalnızca arama sonuçlarından listelendi.

Bu belge iki soruyu yanıtlar:

1. Türkiye'deki kombi servisi siteleri hangi görselleri, nasıl kullanıyor?
2. Kombi 7/24 Ankara'daki 121 özgün çizim bu bulgulara nasıl karşılık veriyor?

## Yöntem ve sınırlar

- **İncelenen 51 site.** Ana sayfa ve bulunabilen hizmet, blog ve iletişim sayfaları Chromium ile açıldı. Görsel sayısı ve WebP/AVIF oranı otomatik ölçüldü. "Görsel yaklaşımı" notları ekran görüntülerine bakılarak elle yazıldı.
- **Listelenen 50 site.** Daha önce taranmamış 14 ilden seçildi: Erzurum, Diyarbakır, Elazığ, Malatya, Şanlıurfa, Afyonkarahisar, Isparta, Uşak, Zonguldak, Çanakkale, Düzce, Nevşehir, Aksaray, Giresun.
  - Bu siteler **ziyaret edilmedi**. Notlar yalnızca arama sonucundaki başlık, alan adı ve kısa özetten çıkarıldı.
  - Bu nedenle görsel türleri sınıflandırılmadı. Yalnızca alan adı, başlık ve iddia kalıpları sayıldı.
- **Katalog siteleri sayılmadı:** armut.com, firmasec.com, tavsiyemiz.com, hemengeliriz.com, servisjet.com, 81hizmet.com, servisveservis.com, yerelhizmet.com.tr, enyakinyetkiliservis.com, garantiliservis.net.tr. Bunlar işletme sitesi değil, ilan ve rehber platformu.
- **Kopyalama yok.** Hiçbir rakip görseli indirilmedi, kopyalanmadı veya örnek alınarak yeniden çizilmedi. Kombi 7/24 Ankara'daki çizimler sıfırdan, kod ile üretildi (`src/templates/sahne.mjs`, `content/sahneler.mjs`).
- **İddialar doğrulanmadı.** Sitelerin kendi iddiaları ("7/24", "30 dakikada", garanti süreleri) doğrulanmadı. Belgede yalnızca kalıp olarak sayıldılar.

## 1. İncelenen 51 sitede görsel türleri

| Görsel yaklaşımı (ana sayfa ilk ekranı) | Site | Oran |
| --- | ---: | ---: |
| Genel stok veya konsept fotoğrafı (aile, kış, alev, mavi filtre) | 12 | %24 |
| Teknisyen fotoğrafı (stok, kurgusal ya da kaynağı belirsiz) | 9 | %18 |
| Ürün veya kombi fotoğrafı, ürün kolajı | 6 | %12 |
| Kırık ya da yüklenmeyen görseller | 6 | %12 |
| Doku, kolaj, broşür taraması, video veya belirsiz | 6 | %12 |
| Görsel yok | 5 | %10 |
| Özgün iş fotoğrafı veya teknik yakın çekim | 4 | %8 |
| Çizim veya simge kartları | 2 | %4 |
| Banner içinde üretici logoları | 1 | %2 |
| **Toplam** | **51** | |

Ölçülen değerler (ana sayfa):

| Ölçüm | Değer |
| --- | --- |
| Ortanca görsel sayısı | 22 |
| En yüksek görsel sayısı | 141 |
| 40 ve üzeri görsel kullanan site | 17 (%33) |
| En az bir WebP/AVIF görseli olan site | 19 (%37) |
| Görsellerinin yarısından fazlası WebP/AVIF olan site | 9 (%18) |
| Ortanca aktarılan veri / yükleme süresi | 1042 KB / 4,7 sn |

### Kalıplar

- **Stok fotoğraf baskın.** Sitelerin %42'si (21 site) ilk ekranda stok ya da kaynağı belirsiz insan veya konsept fotoğrafı kullanıyor. Aynı teknisyen görselleri farklı şehirlerdeki sitelerde tekrar ediyor.
- **Her dört siteden birinde ilk ekran boş ya da bozuk.** 11 site (%22) ya hiç görsel kullanmıyor ya da görselleri yüklenmiyor.
- **Ağır sayfalar.** Görsellerin çoğu JPEG/PNG. Üç siteden biri ana sayfada 40'tan fazla görsel yüklüyor; ortanca yükleme 4,7 saniye.
- **Özgün görsel az.** Yalnızca 4 site gerçek iş ya da atölye fotoğrafı, 2 site çizim veya simge kartı kullanıyor. Bilgi veren (süreç, parça, arıza mantığı anlatan) görsel neredeyse hiç yok.
- **Logo ve "yetkili" çağrışımı.** Banner'da üretici logosu kullanan site var. Analiz edilen sitelerin %37'sinde "yetkili servis" ifadesi geçiyor.
- **Hata kodu içeriği görselsiz.** Sitelerin %41'i hata kodlarından söz ediyor. Ancak kodun ne anlama geldiğini, kullanıcının ne yapabileceğini ve teknisyenin ne yaptığını gösteren görsel akış yok.

## 2. Listelenen 50 site

Sınıflandırma:

- **Yerel:** tek işletme sitesi.
- **Ağ:** aynı alan adı altında il il sayfa ya da alt alan adı açan çok şehirli yapı.

"Aramada görülen" sütunu yalnızca arama sonucu başlığı ve özetinden alınmıştır, doğrulanmamıştır. Telefon numaraları bilinçli olarak yazılmadı.

| # | İl | Site | Tür | Aramada görülen |
| ---: | --- | --- | --- | --- |
| 1 | Erzurum | erzurummerkezkombiservisi.com | Yerel | 7/24 acil, "1–2 saatte adreste" iddiası |
| 2 | Erzurum | erzurumkombitamiri.com | Yerel | Petek temizliği sayfası |
| 3 | Erzurum | erzurumteknikservisi.com | Yerel | Kombi + beyaz eşya, basınçlı su ile petek temizliği |
| 4 | Erzurum | erzurumkombibakimi.com | Yerel | Sitede bakım ve petek temizliği fiyatı yazılı |
| 5 | Erzurum | kombiservisi.vip | Yerel | Erdoğanlar Kombi Teknik Servis |
| 6 | Erzurum | erzurumkombiservisi.tr | Yerel | 3K Kombi Servisi |
| 7 | Erzurum | erzurumuzmantesisat.com | Yerel | Tesisat, gider açma, kameralı kaçak tespiti |
| 8 | Diyarbakır | diyarbakirkombi.com | Yerel | "Uzman Kombi Hastanesi", kart tamiri, petek |
| 9 | Diyarbakır | diyarbakirkombiservisleri.com | Yerel | — |
| 10 | Diyarbakır | diyarbakirkombiservisim.com | Yerel | Kombi + klima |
| 11 | Diyarbakır | diyarbakirkombiservis.com | Yerel | — |
| 12 | Diyarbakır | kayapinarkombiservis.com | Yerel | Başlıkta "Yetkili Kombi Servis" |
| 13 | Diyarbakır | diyarbakirkombici.com | Yerel | Başlıkta telefon numarası |
| 14 | Diyarbakır | diyarbakirkombiservis.com.tr | Yerel | Marka adlı sayfa; yetkili olmadığını belirtiyor |
| 15 | Diyarbakır | diyarbakirservisnoktasi.com.tr | Yerel | — |
| 16 | Elazığ | elazigkombiservisi.net.tr | Yerel | "Özel servis", yetkili olmadığını belirtiyor |
| 17 | Malatya | malatyakombiservisi-tr.com | Yerel | Adres paylaşıyor |
| 18 | Malatya | malatyateknikservis.com | Yerel | Kombi sayfası çok hizmetli sitede |
| 19 | Malatya | malatyaservisi.com | Yerel | Başlıkta telefon numarası |
| 20 | Malatya | kombiservisi-malatya.com | Yerel | Başlıkta telefon numarası |
| 21 | Malatya | teknikservismalatya.com | Yerel | Başlıkta telefon numarası |
| 22 | Şanlıurfa | sanliurfakombiservis.com.tr | Yerel | Merkez ve ilçeler |
| 23 | Şanlıurfa | urfakombiservisi.com | Yerel | Başlıkta telefon numarası |
| 24 | Şanlıurfa | sanliurfakombitamirservisi.com.tr | Yerel | — |
| 25 | Şanlıurfa | cinarkombiklima.com | Yerel | Kombi + klima |
| 26 | Şanlıurfa | urfamteknik.com | Yerel | — |
| 27 | Afyonkarahisar | sultangazikombici.com.tr | Yerel | Başlıkta telefon numarası |
| 28 | Afyonkarahisar | afyonkombiservisi.com | Yerel | Adres ve e-posta paylaşıyor |
| 29 | Afyonkarahisar | kombiservisiafyon.com | Yerel | — |
| 30 | Afyonkarahisar | enginteknikservis.com | Yerel | — |
| 31 | Isparta | ispartaservis.com.tr | Yerel | Çok hizmetli, 444'lü hat |
| 32 | Uşak | alfakombi.com | Yerel | Aynı gün servis iddiası |
| 33 | Zonguldak | noktateknikservis.com | Yerel | 24 saat iddiası |
| 34 | Zonguldak | egekombiservisi.com | Yerel | Bakım, petek, montaj |
| 35 | Çanakkale | canakkalekombiservisi.com | Yerel | Başlıkta telefon numarası |
| 36 | Çanakkale | bolgeservisi.net | Yerel | Kombi + klima, başlıkta telefon |
| 37 | Çanakkale | vipteknik.org | Yerel | Kombi + klima + beyaz eşya, uzun anahtar kelime başlığı |
| 38 | Çanakkale | canakkalekombiservis.com | Yerel | — |
| 39 | Çanakkale | atlaskombiservisi.com | Yerel | Mobil servis aracı |
| 40 | Çanakkale | canakkaleyetkiliservis.com | Yerel | Alan adında "yetkili", çok hizmetli |
| 41 | Çanakkale (çok il) | kilicservis.com | Yerel | Marka adlı mahalle sayfaları |
| 42 | Düzce | duzcekombiservisi.com | Yerel | Düzce ve çevresi |
| 43 | Çok il | kombi-klimaservisi.com | Ağ | İl alt alan adları (Sur, Şanlıurfa, Kahramanmaraş, Afyon, Uşak, Çanakkale, Nevşehir) |
| 44 | Çok il | kombitamircisi.info.tr | Ağ | İl alt alan adları (Malatya, Giresun); yetkili olmadığını belirtiyor |
| 45 | Çok il | genelmerkezservistalep.com.tr | Ağ | İl sayfaları (Diyarbakır, Uşak) |
| 46 | Çok il | netteservis.com.tr | Ağ | İl sayfaları (Şanlıurfa, Zonguldak, Çanakkale, Nevşehir) |
| 47 | Çok il | bakimonarim.com.tr | Ağ | İl alt alan adı (Erzurum) |
| 48 | Çok il | kombibakimipetektemizleme.com | Ağ | İl alt alan adı (Nevşehir) |
| 49 | Çok il | demirdokumservisii.com | Ağ | Alan adında marka; yetkili olmadığını belirtiyor |
| 50 | Çok il | yetkilirandevuservisi.com.tr | Ağ | Alan adında "yetkili"; marka + il sayfaları (Nevşehir, Aksaray) |

### Listelenen 50 sitede kalıplar

- **Alan adında il adı.** 42 yerel sitenin 31'i (%74) alan adında il ya da ilçe adı kullanıyor (ör. "diyarbakirkombiservisi"). Aynı ilde aynı isme çok yakın beş altı site var (Diyarbakır'da 8).
- **Çok şehirli ağlar.** 8 ağ sitesi, aynı şablonu il il çoğaltıyor; sayfalar arasında yalnızca il adı değişiyor. Bu, Google'ın "doorway" (yönlendirme sayfası) olarak gördüğü yapıya yakın.
- **Başlıkta telefon numarası.** 11 sitede (%22) arama sonucu başlığı telefon numarası içeriyor.
- **"Yetkili" ve marka adı.** 4 sitede alan adında ya da başlıkta "yetkili" veya üretici adı geçiyor. En az 5 site ise yetkili servis olmadığını açıkça yazıyor.
- **Çok hizmetli siteler.** Kombi; klima, beyaz eşya ve tesisatla aynı sitede. Bu, uzmanlık algısını zayıflatıyor.
- **Fiyat yayımlayan site.** 1 sitede bakım ve petek temizliği fiyatı yazılı. Kombi 7/24 Ankara fiyat yayımlamaz: "Ücret cihaz görüldükten sonra, işlemden önce bildirilir."

## 3. Boşluklar: rakiplerde olmayan, kullanıcının ihtiyaç duyduğu görseller

1. **Ne yapılacağını gösteren görsel.** Basınç nasıl okunur, kombi nasıl resetlenir, petek havası nasıl alınır gibi konularda adım adım çizim yok. Rakipler bu konularda yalnızca metin ya da stok fotoğraf kullanıyor.
2. **Arızayı anlamaya yardım eden görsel.** "Sıcak su gelmiyor", "kombi su akıtıyor" gibi arıza sayfalarında belirtiyi ve olası parçayı gösteren görsel yok.
3. **Hata kodunu dört adımda açıklayan akış.** Akış şu adımlardan oluşur:
   - Kod ne anlama geliyor?
   - Olası nedenler neler?
   - Kullanıcı güvenle ne yapabilir?
   - Teknisyen ne yapar?

   Rakiplerde bu akışı gösteren bir görsel bulunmadı.
4. **İlçeye özgü görsel.** İlçe ve il sayfaları aynı fotoğrafı tekrar ediyor. Bölgeyi ayırt eden bir görsel yok.
5. **Hizmetin kapsamını anlatan infografik.** Bakımda ne yapılır, petek temizliği nasıl yapılır gibi soruları görselle yanıtlayan site bulunmadı.
6. **Hafif ve her zaman yüklenen görsel.** İncelenen sitelerin %12'sinde görseller kırık. Ana sayfaların üçte birinde ise 40'tan fazla görsel var.

## 4. Bulgulardan 121 özgün çizime

Kombi 7/24 Ankara'daki 121 çizim yedi gruptadır (`content/sahneler.mjs`):

| Grup | Çizim | Nerede |
| --- | ---: | --- |
| A. Bilgi merkezi | 58 | Bakım 5, kullanım 20, petek 15, enerji 6, marka 12 |
| B. Arıza | 30 | Her arıza sayfası |
| C. İlçe | 9 | İlçe sayfaları ve ana sayfa ilçe kartları |
| D. Hizmet | 6 | Hizmet sayfası infografikleri |
| E. Ana sayfa | 10 | Yönlendirme kartları (6) ve servis süreci adımları (4) |
| F. Hata kodu akışı | 4 | 332 hata kodu sayfasının hepsi |
| G. Kurumsal | 4 | 404, servis kaydı, iletişim, hakkımızda |
| **Toplam** | **121** | |

| Bulgu (rakip sitelerde) | Kombi 7/24 Ankara'daki karşılığı | Çizimler |
| --- | --- | --- |
| Stok teknisyen ve konsept fotoğrafı baskın (%42); aynı görseller farklı sitelerde tekrar ediyor | Kişi yüzü yerine işin kendisini anlatan, sıfırdan çizilmiş sahneler. Hiçbiri başka bir sitede yok. | Tümü; özellikle D (6) ve E süreç (4) |
| Kullanıcıya yol gösteren görsel yok | Kullanım rehberlerinde adım adım çizimler: açma/kapatma, kış/yaz modu, basınç okuma, ekran sembolleri, oda termostatı, donma önlemi vb. | A kullanım (20), A bakım (5) |
| Petek temizliği yalnızca metin veya önce/sonra fotoğrafıyla anlatılıyor | Petek çalışma mantığı, hava alma, üstten/alttan soğuma, vanalar, termostatik vana, sirkülasyon pompası ve tesisat suyunu gösteren çizimler | A petek (15) |
| Enerji tasarrufu konusu görselsiz | Doğalgaz tüketimi, termostat, oda bazlı kontrol, kapasite seçimi, dış hava ve ısı kayıpları çizimleri | A enerji (6) |
| Banner'da üretici logosu, alan adında "yetkili" veya marka adı | Marka sahnelerinde logo ve gerçek model yok; genel bir kombi ve doğrulanmış örnek kod var. Alt yazı: "marka logosu ve gerçek model içermez". Bağımsızlık bildirimi her marka sayfasında. | A marka (12) |
| Arıza sayfalarında belirti ve parça görseli yok | Her arıza için belirtiyi ve ilgili parçayı gösteren sahne. Parça diyagramı olan sayfalarda ikisi birlikte. | B (30) |
| Hata kodu içeriği %41 sitede var ama görselsiz ve kaynaksız | Dört adımlı akış: kod → olası nedenler → sizin yapabilecekleriniz → teknisyenin yaptıkları. Kodlar yalnızca doğrulanmış kaynaklardan alındı (ör. Vaillant F.28). | F (4), E "hata kodları" kartı |
| İl ve ilçe sayfaları şablon kopyası; ağ siteleri il adını değiştirerek çoğaltıyor | Her ilçeye ayrı çizim ve ilçeye özgü içerik. İnce veya kopya sayfa yok. | C (9) |
| Ana sayfada karusel, kırık ya da boş ilk ekran (%22) | Sabit kapak ve altında altı yönlendirme kartı; her kartın kendi çizimi var | E rota (6) |
| Hizmetin kapsamı belirsiz, fiyat odaklı | Hizmet adımlarını gösteren infografikler. Fiyat yok; ücret cihaz görüldükten sonra, işlemden önce bildirilir. | D (6) |
| 404, form ve iletişim sayfaları özensiz | Bu sayfalarda da özgün çizim: kayıp sayfa, servis kaydı, iletişim, hakkımızda | G (4) |
| Ağır sayfalar: ortanca 22 görsel, 1042 KB, 4,7 sn; WebP oranı düşük | Çizimler SVG: ortalama yaklaşık 5,5 KB, en büyüğü yaklaşık 11 KB, üst sınır 25 KB (testle denetleniyor). Kapak dışındaki çizimler geç yükleniyor (`loading="lazy"`), düzen kayması yok (CLS 0). | Tümü |
| %12 sitede kırık görsel | Her çizim derlemede üretiliyor; `tests/check.mjs` her dosyanın var olduğunu, `<title>` içerdiğini ve hedef sayfada kullanıldığını denetliyor | Tümü |

### Ölçülen sonuç

Lighthouse, mobil profil, yerel derleme üzerinde ölçüldü. Sıra: performans / erişilebilirlik / en iyi uygulamalar / SEO.

| Sayfa | Puanlar |
| --- | --- |
| Ana sayfa | 95 / 100 / 100 / 100 |
| Kombi nasıl açılır (kullanım rehberi) | 100 / 100 / 100 / 100 |
| Vaillant F.28 (hata kodu) | 100 / 100 / 100 / 100 |

## 5. Sonraki adımlar için öneriler

- **Gerçek iş fotoğrafları.** İşletme sahibinin kendi çektiği atölye ve sahada çalışma fotoğrafları eklenebilir (müşteri izniyle, yüz ve adres bulanık). İncelenen sitelerde özgün iş fotoğrafı kullanan 4 site, güven açısından en güçlü izlenimi bırakıyordu. Çizimler bu fotoğrafların yerini değil, bilgi veren görsel boşluğunu doldurur.
- **Mahalle sayfaları.** Mahalle sayfalarına geçilirse, her mahalle için ayrı çizim yerine ilçe çizimi ve gerçek mahalle verisi (OpenStreetMap) kullanılmalıdır. Aksi hâlde ağ sitelerindeki şablon çoğaltma hatasına düşülür.
- **Yeni çizimler.** Yeni hata kodu veya arıza konusu eklendiğinde, çizim yalnızca doğrulanmış bir kaynağa dayanan içerik için hazırlanmalıdır.
