# Türkiye genelinde kombi servisi internet siteleri analizi

Hazırlanma tarihi: 1 Aralık 2026 · İncelenen aday: 69 · Analiz edilebilen: **51** · Erişilemeyen/çalışmayan: 18

## Yöntem

- Adaylar 20 şehir için ayrı arama sorgularıyla bulundu (İstanbul, Ankara, İzmir, Bursa, Antalya, Konya, Adana, Gaziantep, Kocaeli, Eskişehir, Mersin, Kayseri, Samsun, Trabzon, Sakarya, Balıkesir, Manisa, Denizli, Aydın, Tekirdağ).
- Her site gerçek bir Chromium tarayıcıyla açıldı (`research/tools/crawl.mjs`). Ana sayfa ile birlikte bulunabildiğinde bir hizmet, bir blog ve bir iletişim sayfası da açıldı; “İncelenen sayfalar” satırı bunları listeler.
- Ölçülen özellikler: title/meta/H1/H2, menü bağlantıları, `tel:` ve WhatsApp bağlantıları, formlar ve alanları, yapılandırılmış veri türleri, görsel sayısı ve WebP kullanımı, kelime sayısı, kullanılan yazı tipi, mobilde yatay taşma ve ekranın altına sabitlenmiş öğeler, yükleme süresi ve aktarılan veri miktarı, sitemap URL sayısı.
- Renk paleti, masaüstü ilk ekran görüntüsündeki baskın renklerden çıkarıldı (yaklaşık değerler).
- Tasarım, logo, görsel yaklaşımı, güçlü/zayıf yönler ve fikirler ekran görüntüleri tek tek incelenerek yazıldı. Bu notlar ilk ekran ve taranan sayfalarla sınırlıdır; sitenin tamamı gezilmemiştir.
- Ekran görüntüleri yalnızca iç inceleme için alındı, depoya eklenmedi. Rakip sitelerden **hiçbir görsel, metin, logo veya kod kopyalanmadı**.
- Yükleme süreleri, bulut ortamındaki tek bir ölçümdür; kullanıcı deneyimini kesin olarak temsil etmez.

## Genel bulgular (analiz edilen siteler üzerinden)

| Özellik | Oran |
| --- | --- |
| Telefon (`tel:`) bağlantısı | %96 |
| WhatsApp bağlantısı | %78 |
| Ana sayfada servis/iletişim formu | %31 |
| Mobilde ekranın altına sabit iletişim öğesi | %59 |
| Blog/rehber bağlantısı | %57 |
| İşletme türünde yapılandırılmış veri (LocalBusiness vb.) | %57 |
| FAQPage yapılandırılmış verisi | %20 |
| Hata kodu içeriğinden söz ediyor | %41 |
| “Yetkili servis” ifadesi geçiyor | %37 |
| WebP/AVIF görsel kullanımı | %37 |
| WordPress altyapısı | %29 |
| Ortanca ana sayfa kelime sayısı | 704 |
| Ortanca aktarılan veri / yükleme süresi | 1042 KB / 4.7 sn |

Öne çıkan gözlemler:

- Sitelerin önemli bir kısmı hâlâ kayan banner (karusel), kırık görseller, birden fazla telefon numarası ve beyaz eşya ile karışık hizmet listeleri kullanıyor. Kurumsal görünen site sayısı az.
- En başarılı siteler ortak üç şey yapıyor: ilk ekranda tek ve net başlık, telefon ile WhatsApp’ı eşit ağırlıkta sunma, hero içinde ya da hemen altında kısa bir talep formu.
- Güven unsurlarında doğrulanamayan rakamlar (“5000+ mutlu müşteri”, “4,9 puan”, “30 dakikada kapıda”) yaygın. Kombi 7/24 Ankara’da bu tür sayılar kullanılmayacak.
- Bazı siteler üretici logolarını banner’da kullanıyor ya da “yetkili” ifadesiyle yanıltıcı izlenim veriyor; bu yaklaşım marka hakkı ve tüketici mevzuatı açısından risklidir.
- Hata kodu, parça ve arıza içerikleri SEO açısından yoğun ilgi gören alanlar; ancak içeriklerin çoğu kaynak göstermeden yazılmış ve model ayrımı yapmıyor.

## Site bazında analiz

### 1. Kayahan Teknikel — Ankara

- **İnternet sitesi:** https://www.ankarakombi.com/
- **İncelenen sayfalar:** https://www.ankarakombi.com/, https://www.ankarakombi.com/kombi-bakim-fiyatlari, https://www.ankarakombi.com/blog, https://www.ankarakombi.com/iletisim
- **Tasarım ve hero:** Koyu lacivert hero, sağda beyaz “sorunu birlikte değerlendirelim” kartı; başlık iki satır, alt başlık “7/24 Acil Servis · Yerinde Tamir”.
- **Renk paleti (yaklaşık):** `#111827`, `#f8f8f9`, `#6c7273`, `#171c28`, `#0d1423` · Yazı tipi: -apple-system, Oswald
- **Logo:** Mavi kare içinde “KT” harf monogramı + iki satır yazı.
- **Görsel yaklaşımı:** Duvar tipi kombi fotoğrafı (sitede yapay zekâ ile üretildiği notu var). (ana sayfada 5 görsel, 4 WebP/AVIF)
- **Menü:** Hizmetler · Arıza Asistanı · Markalar · Fiyatlar · Blog · Araçlar · Hakkımızda · İletişim · Hemen Ara
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Hemen Ara WhatsApp
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi Blog | Bakım, Arıza ve İpuçları | Ankara Kombi Servisi”
- **SEO yaklaşımı:** Title: “Ankara Kombi Servisi | 7/24 Özel Servis | Kayahan”; meta açıklama var; H1: “Ankara Kombi Servisi7/24 Acil Servis · Yerinde Tamir”; şema: Organization, ImageObject, LocalBusiness, HomeAndConstructionBusiness, HVACBusiness, PostalAddress; ana sayfa ≈1605 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 2.6 sn, 440 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Hero içinde etkileşimli arıza tespit asistanı; fiyat sayfası; araçlar (hata kodu sorgulama, doğalgaz hesaplayıcı); güçlü yapılandırılmış veri.
- **Zayıf yönler:** Başlıkta doğrulanamayan puan/müşteri sayısı; çok sayıda ince sayfa.
- **Kombi724Ankara için fikir:** Hero’da “sorununuzu seçin” etkileşimi; hata kodu sorgulama aracı.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 2. Kombicim Ankara — Ankara

- **İnternet sitesi:** https://www.kombicimankara.com/
- **İncelenen sayfalar:** https://www.kombicimankara.com/, https://www.kombicimankara.com/hizmetler, https://www.kombicimankara.com/iletisim
- **Tasarım ve hero:** Açık zemin, büyük siyah-turuncu başlık, sağda cihaz arayüzü maketi (55° göstergesi), altında dört güven sütunu.
- **Renk paleti (yaklaşık):** `#f6f8fc`, `#ffffff`, `#fbfcfe`, `#f8fafd`, `#eef1f6` · Yazı tipi: Inter
- **Logo:** “KOMBİCİM / ANKARA” iki satırlı kelime markası, turuncu çizgi.
- **Görsel yaklaşımı:** Gerçek fotoğraf yerine arayüz illüstrasyonu. (ana sayfada 2 görsel, 2 WebP/AVIF)
- **Menü:** Hizmetler · Hizmet Bölgeleri · Hakkımızda · Sık Sorulanlar · İletişim · WhatsApp · Servis Talebi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Ara WhatsApp Servis
- **Servis kayıt sistemi:** Ana sayfada form (6 alan: name, phone, region, service, message, checkbox)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Ankara Kombi Servisi | Kombicim Ankara”; meta açıklama var; H1: “Kombi sorununda net bilgi,doğru servis planı.”; şema: LocalBusiness, PostalAddress, AdministrativeArea; ana sayfa ≈874 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 3.2 sn, 48 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Temiz tipografi, net iki CTA, “4 adımda süreç”, ilçe seçici, SSS, bağımsızlık bildirimi sayfası.
- **Zayıf yönler:** Fotoğraf yok; ürün/servis hissi zayıf kalıyor.
- **Kombi724Ankara için fikir:** Süreci adım adım anlatma; ilçe seçerek yönlendirme.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 3. Başkent Kombi — Ankara

- **İnternet sitesi:** https://baskentkombi.com.tr/
- **İncelenen sayfalar:** https://baskentkombi.com.tr/, https://baskentkombi.com.tr/bakim, https://baskentkombi.com.tr/bilgilendirme
- **Tasarım ve hero:** Beyaz, ince yazı karakterli büyük başlık; iki stok fotoğraf kolajı; “30+ yıl” rozeti.
- **Renk paleti (yaklaşık):** `#fcfcfd`, `#ffffff`, `#627074`, `#dee2e6`, `#fcfcfc` · Yazı tipi: Nexa
- **Logo:** Mavi alev simgesi + “BAŞKENT KOMBİ SERVİSİ”.
- **Görsel yaklaşımı:** Stok teknisyen fotoğrafları. (ana sayfada 14 görsel, 6 WebP/AVIF)
- **Menü:** Ana Sayfa · Bakım · Bölgeler · Bilgilendirme
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Var — örnek: “Kombi Bakım ve Arıza Bilgileri | Başkent Kombi”
- **SEO yaklaşımı:** Title: “Ankara Kombi Servisi | Arıza, Bakım ve Tamir – Başkent Kombi”; meta açıklama var; H1: “Ankara Kombi Tamir, Bakım ve Servisi”; şema: yapılandırılmış veri yok; ana sayfa ≈460 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.7 sn, 1656 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Semt bazlı çok sayıda bölge sayfası; sade düzen.
- **Zayıf yönler:** CTA zayıf, WhatsApp yok, ince başlık kurumsal güç hissini azaltıyor.
- **Kombi724Ankara için fikir:** Semt sayfalarını ilçe sayfası içinde toplama.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 4. Keçiören Kombi Servisi — Ankara

- **İnternet sitesi:** https://keciorenkombiservisi.com.tr/
- **İncelenen sayfalar:** https://keciorenkombiservisi.com.tr/, https://keciorenkombiservisi.com.tr/list/2/hizmetlerimiz, https://keciorenkombiservisi.com.tr/iletisim.html
- **Tasarım ve hero:** Turuncu üst şerit, gri boş hero (görsel yüklenmiyor), “profesyonel hizmet / uygun fiyat garantisi” rozetleri.
- **Renk paleti (yaklaşık):** `#d5d5d5`, `#ffffff`, `#62281c`, `#c3b6b4`, `#eeeeee` · Yazı tipi: Poppins, Roboto
- **Logo:** Turuncu ev-simge logo.
- **Görsel yaklaşımı:** Yüklenmiyor. (ana sayfada 7 görsel, 0 WebP/AVIF)
- **Menü:** ANA SAYFA · KURUMSAL · Hakkımızda · HİZMETLERİMİZ · Kombi Bakım ve Onarım · Kombi Arıza Servisi · HİZMET BÖLGELERİMİZ · Kuşcağız Kombi Servisi · Uyanış Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: ANA SAYFA KURUMSAL HİZMETLERİMİZ HİZMET , × İletişim Gönder İletişim Bilgileri İle
- **Servis kayıt sistemi:** Ana sayfada form (8 alan: adsoyad, eposta, telefon, konu, nerden, nereye, sirket)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Keçiören Kombi Servisi - Kombi Bakım Onarım - Kombi Tamiri”; meta açıklama var; H1: yok; şema: yapılandırılmış veri yok; ana sayfa ≈340 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 12.2 sn, 1042 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Üst şeritte uyarı/iletişim.
- **Zayıf yönler:** Boş hero.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 5. Empati Teknik — Ankara

- **İnternet sitesi:** https://www.empatiteknik.net/
- **İncelenen sayfalar:** https://www.empatiteknik.net/, https://www.empatiteknik.net/hizmetlerimiz, https://www.empatiteknik.net/blog, https://www.empatiteknik.net/iletisim
- **Tasarım ve hero:** Kırmızı üst şerit, büyük kırmızı “UZMAN KOMBİ SERVİSİ” yazısı, boş gri alan.
- **Renk paleti (yaklaşık):** `#f0f0f0`, `#ffffff`, `#9a3347`, `#e2e0e1`, `#eff0f0` · Yazı tipi: Raleway, Arial
- **Logo:** Görsel yüklenmiyor (kırık).
- **Görsel yaklaşımı:** Kırık görseller. (ana sayfada 7 görsel, 0 WebP/AVIF)
- **Menü:** 0 544 509 27 03 · Anasayfa · Hakkımızda · Hizmetlerimiz · Kombi Bakım · Kombi Servisi · Petek Temizliği · Baca Gazı Analizi · Blog
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Sizlere daha iyi bir deneyim sunabilmek , ANASAYFA HAKKIMIZDA HİZMETLERİMİZ BLOG İ, 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi Blogları | Empati Teknik”
- **SEO yaklaşımı:** Title: “Ankara Kombi Servisi | Uzman Ellerle Kombi Tamiri”; meta açıklama var; H1: “Ankara Kombi Servisi”; şema: Product, AggregateRating, Review, Rating, Person; ana sayfa ≈778 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.6 sn, 115 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Blog ve ilçe sayfaları mevcut.
- **Zayıf yönler:** Kırık görseller, ilk ekranda çerez kutusu, zayıf hiyerarşi.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 6. MŞD Kombi Teknik Servisi — Ankara

- **İnternet sitesi:** https://msdkombiservisi.com/
- **İncelenen sayfalar:** https://msdkombiservisi.com/, https://msdkombiservisi.com/kombi-ariza-tespiti.html, https://msdkombiservisi.com/iletisim.html
- **Tasarım ve hero:** Kırmızı menü, karikatür karakterli kayan banner, video önizleme.
- **Renk paleti (yaklaşık):** `#eeedec`, `#9dc6cf`, `#fdfdfd`, `#742528`, `#7fb6c6` · Yazı tipi: Open Sans, FontAwesome
- **Logo:** Kırmızı “M” simgesi + “MŞD TEKNİK”.
- **Görsel yaklaşımı:** Atölye önce/sonra fotoğrafları (özgün). (ana sayfada 42 görsel, 0 WebP/AVIF)
- **Menü:** Ana Sayfa · Kombi Servisi · Kombi Arıza Tespiti · Kombi Tamir Servisi · Ankara Kombi Servisi · Yetkili Kombi Servisleri · Kombi Tamiri · Kombi Arıza Tamiri · Kombi Elektronik Kart Tamiri
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Ana Sayfa Kombi Servisi Kombi Tamiri Kom, Ana Sayfa Kombi Servisi Kombi Tamiri Kom, 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Ankara Kombi Servisi ve Bakım MŞD Teknik Servis Hizmetleri”; meta açıklama var; H1: yok; şema: yapılandırılmış veri yok; ana sayfa ≈518 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.5 sn, 2527 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Atölye bakım hizmetini önce/sonra ile anlatma; hata kodu içerikleri.
- **Zayıf yönler:** Eski görünümlü slider, karikatür, çok telefon numarası.
- **Kombi724Ankara için fikir:** Önce/sonra fotoğraf anlatımı (petek temizliği için).
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 7. Teknik Adam Bakım & Tamir — Ankara

- **İnternet sitesi:** https://www.kombibakimtamir.com/
- **İncelenen sayfalar:** https://www.kombibakimtamir.com/, https://www.kombibakimtamir.com/services/kombi-tamiri
- **Tasarım ve hero:** Koyu buzlu cam efektli arka plan, ortalanmış başlık, üç renkli hap buton (mavi/yeşil/mor).
- **Renk paleti (yaklaşık):** `#49525b`, `#2b333a`, `#d9e6df`, `#21272c`, `#111312` · Yazı tipi: ui-sans-serif
- **Logo:** Yuvarlak rozet içinde karakter + el yazısı logo.
- **Görsel yaklaşımı:** Soyut kış dokusu. (ana sayfada 1 görsel, 0 WebP/AVIF)
- **Menü:** Hizmetler · Kombi Tamiri · Kart Tamiri · Periyodik Bakım · Şofben Tamiri · Petek Temizliği · Kombi Arıza Kodları · Hakkımızda · İletişim
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Ankara Kombi & Şofben Servisi | Kart Tamiri”; meta açıklama var; H1: “Ankara Kombi Bakım & Tamir Teknik Servisi”; şema: HomeAndConstructionBusiness, PostalAddress, GeoCoordinates, OpeningHoursSpecification, City, OfferCatalog; ana sayfa ≈626 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.6 sn, 1083 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** “Akıllı fiyat hesaplama” aracı; güncel fiyat tablosu; ilçe sayfaları.
- **Zayıf yönler:** Üç farklı renkli buton tutarsız; logo kurumsal değil.
- **Kombi724Ankara için fikir:** Fiyatın neye göre belirlendiğini açıklama (rakam uydurmadan).
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 8. Aks Kombi Servisi — Ankara

- **İnternet sitesi:** https://petektemizlemeankara.org/
- **İncelenen sayfalar:** https://petektemizlemeankara.org/, https://petektemizlemeankara.org/mamak-petek-temizleme/
- **Tasarım ve hero:** Blog düzeninde broşür görseli, monospace metin.
- **Renk paleti (yaklaşık):** `#ffffff`, `#ccc4c3`, `#a55b5e`, `#e7eae4`, `#f8f7f7` · Yazı tipi: Fira Code, Heebo
- **Logo:** Broşür içinde.
- **Görsel yaklaşımı:** Basılı broşür taraması. (ana sayfada 5 görsel, 2 WebP/AVIF)
- **Menü:** Petek Temizliği Ankara · Mamak Petek Temizleme · Keçiören Petek Temizleme
- **İletişim:** telefon bağlantısı Yok, WhatsApp Yok, mobilde sabit alt öğe: Yatay
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Petek Temizliği Ankara - Aks Kombi Servisi”; meta açıklama var; H1: yok; şema: WebPage, ReadAction, ImageObject, BreadcrumbList, ListItem, WebSite; ana sayfa ≈704 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.6 sn, 414 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Petek temizliği odaklı uzun içerik.
- **Zayıf yönler:** Kurumsal görünüm yok; telefon bağlantısı yok.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 1
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 9. İkizler Kombi Servisi — Ankara

- **İnternet sitesi:** https://ikizlerkombiservisi.com/
- **İncelenen sayfalar:** https://ikizlerkombiservisi.com/, https://ikizlerkombiservisi.com/index.php/petek-temizleme/, https://ikizlerkombiservisi.com/index.php/iletisim/
- **Tasarım ve hero:** CSS yüklenmiyor; düz HTML liste.
- **Renk paleti (yaklaşık):** `#f5f5f5`, `#ffffff`, `#ececeb`, `#9da1a7`, `#f6f6f5` · Yazı tipi: Lato, Montserrat
- **Logo:** Kırık.
- **Görsel yaklaşımı:** Kırık. (ana sayfada 16 görsel, 0 WebP/AVIF)
- **Menü:** Kurumsal · Misyonumuz · Vizyonumuz · Hakkımızda · Hizmetler · Petek Temizleme · Kombi Bakımı · Şofben Bakım · Arıza Tespit, Bakım, Onarım
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Ankara - Kombi Servisi - 7 / 24 HİZMET”; meta açıklama var; H1: “”; şema: BreadcrumbList, ListItem, Organization, ContactPoint, WebPage, WebSite; ana sayfa ≈380 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 2.9 sn, 33 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** —
- **Zayıf yönler:** Site bozuk görünüyor.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 1
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 10. İrem Teknik — İstanbul

- **İnternet sitesi:** https://iremteknikkombiservisi.com.tr/
- **İncelenen sayfalar:** https://iremteknikkombiservisi.com.tr/, https://iremteknikkombiservisi.com.tr/istanbul-kombi-tamiri/, https://iremteknikkombiservisi.com.tr/iletisim/
- **Tasarım ve hero:** Koyu yeşil hero, büyük beyaz kalın başlık, sağda İstanbul silueti önünde markalı montlu teknisyen; altta dört güven maddesi.
- **Renk paleti (yaklaşık):** `#f2f4ec`, `#142923`, `#88877e`, `#2e3a33`, `#111e1d` · Yazı tipi: system-ui, Arial
- **Logo:** Yeşil kare simge + yazı.
- **Görsel yaklaşımı:** Kurgusal (büyük olasılıkla üretilmiş) teknisyen fotoğrafı. (ana sayfada 39 görsel, 37 WebP/AVIF)
- **Menü:** Anasayfa · Hizmetlerimiz · İstanbul Kombi Tamiri · İstanbul Kombi Bakımı · İstanbul Kombi Montajı · İstanbul Petek Temizleme · Revizyonlu İkinci El Kombi · Hizmet Bölgelerimiz · Arnavutköy Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Bizi Arayın WhatsApp
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “İstanbul Kombi Servisi | Kombici ve Kombi Tamiri • Garantili”; meta açıklama var; H1: “İstanbul kombi servisi”; şema: HVACBusiness, Organization, ImageObject, PostalAddress, GeoCoordinates, OpeningHoursSpecification; ana sayfa ≈1566 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 3.3 sn, 72 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Güçlü tipografi, renk tutarlılığı, açık CTA’lar.
- **Zayıf yönler:** Görsel gerçek dışı hissettiriyor.
- **Kombi724Ankara için fikir:** Tek renk sisteme sadık, cesur başlık.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 11. Aktan Servis — İstanbul

- **İnternet sitesi:** https://www.kombiservisiaktan.com.tr/
- **İncelenen sayfalar:** https://www.kombiservisiaktan.com.tr/, https://www.kombiservisiaktan.com.tr/kombi-tamiri, https://www.kombiservisiaktan.com.tr/kombi-rehberi, https://www.kombiservisiaktan.com.tr/iletisim
- **Tasarım ve hero:** Koyu hero, ortalanmış “İstanbul Kombi Servisi”, kırmızı telefon + yeşil WhatsApp, güven maddeleri.
- **Renk paleti (yaklaşık):** `#1a222b`, `#ffffff`, `#21272f`, `#1c242c`, `#67585b` · Yazı tipi: Geist
- **Logo:** Küçük metin logosu.
- **Görsel yaklaşımı:** Görsel yok. (ana sayfada 0 görsel, 0 WebP/AVIF)
- **Menü:** Anasayfa · Kombi Tamiri · Kombi Bakımı · Kombi Montajı · Petek Temizleme · Kalorifer Sistemi · Doğalgaz Tesisatı · Arıza Tespiti · Arnavutköy Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi Kullanım Rehberi”
- **SEO yaklaşımı:** Title: “İstanbul Kombi Servisi | Tamir, Bakım ve Montaj”; meta açıklama var; H1: “İstanbul Kombi Servisi”; şema: Organization, ImageObject, PostalAddress, City, ContactPoint, WebSite; ana sayfa ≈1259 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 2.0 sn, 291 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Net CTA’lar, “telefonla ön değerlendirme” vurgusu.
- **Zayıf yönler:** Görselsizlik; kurumsal kimlik zayıf.
- **Kombi724Ankara için fikir:** Telefonla ön değerlendirme sürecini anlatma.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 12. Kombi Servisi (info.tr) — İstanbul

- **İnternet sitesi:** https://kombiservisi.info.tr/
- **İncelenen sayfalar:** https://kombiservisi.info.tr/, https://kombiservisi.info.tr/kombi-bakim/, https://kombiservisi.info.tr/kombi-rehberi/, https://kombiservisi.info.tr/iletisim/
- **Tasarım ve hero:** Koyu hero, teknisyen fotoğrafı, turuncu telefon + yeşil WhatsApp, altında büyük rakamlı güven şeridi (39 ilçe, 7/24, 10+ yıl, aynı gün).
- **Renk paleti (yaklaşık):** `#ffffff`, `#584d4c`, `#0d1626`, `#f8f9fd`, `#36353d` · Yazı tipi: system-ui, Arial
- **Logo:** Turuncu rozet + yazı.
- **Görsel yaklaşımı:** Profesyonel stok teknisyen fotoğrafı. (ana sayfada 1 görsel, 1 WebP/AVIF)
- **Menü:** Ana Sayfa · Hizmetler · Kombi Bakımı · Kombi Arıza Tespiti · Markalar · Baymak Kombi Servisi · Bosch Kombi Servisi · Buderus Kombi Servisi · Daikin Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Hemen Ara WhatsApp
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi Rehberi - 0530 281 26 09”
- **SEO yaklaşımı:** Title: “İstanbul Kombi Servisi - İstanbul Geneli Kombi Servisi”; meta açıklama var; H1: “İstanbul Kombi Servisi”; şema: Organization, ImageObject, City, ContactPoint, WebSite, HomeAndConstructionBusiness; ana sayfa ≈1013 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.6 sn, 74 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Rakamla özetlenmiş hizmet kapsamı; güçlü kontrast.
- **Zayıf yönler:** Doğrulanamayan “10+ yıl”.
- **Kombi724Ankara için fikir:** Doğrulanabilir rakamlarla güven şeridi (9 ilçe, 7/24 talep).
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 13. Usta Tamirci — İstanbul

- **İnternet sitesi:** https://ustatamirci.com/
- **İncelenen sayfalar:** https://ustatamirci.com/, https://ustatamirci.com/hizmetlerimiz/kombi-tamir-hizmeti/, https://ustatamirci.com/blog/, https://ustatamirci.com/iletisim/
- **Tasarım ve hero:** Beyaz, sol metin sağ fotoğraf; kırmızı/yeşil butonlar; altta çoklu telefon hattı şeridi.
- **Renk paleti (yaklaşık):** `#ffffff`, `#1a2021`, `#f6f7f8`, `#fafbfc`, `#fdfcfd` · Yazı tipi: Poppins, Outfit
- **Logo:** Kırık görsel.
- **Görsel yaklaşımı:** Ölçüm cihazıyla çalışan teknisyen stok fotoğrafı. (ana sayfada 45 görsel, 12 WebP/AVIF)
- **Menü:** Ana Sayfa · Kombi Servisi ▾ · Kombi Tamir Hizmeti · Kombi Bakım Hizmeti · Yoğuşmalı Kombi Servisi · Petek Temizleme Servisi ▾ · Eyüpsultan Petek Temizliği · Gaziosmanpaşa Petek Temizliği · Bayrampaşa Petek Temizliği
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: 📞 0555 984 03 14 15 Dk Kapınızda Usta ?
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Arıza & Bakım Rehberi (Blog) – Usta Tamirci”
- **SEO yaklaşımı:** Title: “Usta Tamirci – İstanbul Kombi ve Klima Servisi”; meta açıklama var; H1: “İstanbul Avrupa Yakası Kombi, Petek ve Klima Teknik Servisi”; şema: HVACBusiness, PostalAddress, GeoCoordinates, OpeningHoursSpecification, AggregateRating; ana sayfa ≈847 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 5.8 sn, 739 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** “1 yıl parça garantisi” gibi net vaatler.
- **Zayıf yönler:** Çok sayıda telefon numarası kafa karıştırıyor; klima+kombi karışık.
- **Kombi724Ankara için fikir:** Tek telefon numarası netliği.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 14. Kombi Servis İstanbul — İstanbul

- **İnternet sitesi:** https://www.kombiservisistanbul.com/
- **İncelenen sayfalar:** https://www.kombiservisistanbul.com/, https://www.kombiservisistanbul.com/hizmetler/, https://www.kombiservisistanbul.com/blog/, https://www.kombiservisistanbul.com/iletisim/
- **Tasarım ve hero:** Mavi hero, büyük kırmızı telefon butonu, yeşil WhatsApp butonu, hizmet hapları, Google puan rozeti.
- **Renk paleti (yaklaşık):** `#4b62a1`, `#4e4984`, `#e1e1e8`, `#577199`, `#4b62a0` · Yazı tipi: system-ui
- **Logo:** Logo + “BAĞIMSIZ TEKNİK SERVİS” etiketi.
- **Görsel yaklaşımı:** Fotoğraf yok. (ana sayfada 3 görsel, 1 WebP/AVIF)
- **Menü:** Kombi · Tüm Hizmetler · Kombi Tamiri · Kombi Bakımı · Petek Temizliği · Brülör Temizliği · Kombi Montajı · Boyler Tamiri · Hidrofor Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı var
- **SEO yaklaşımı:** Title: “Kombi Servisi İstanbul | 39 İlçe Aynı Gün, 1 Yıl İşlem Garantisi”; meta açıklama var; H1: “İstanbul Kombi Servisi”; şema: WebSite, WebPage, ImageObject, SpeakableSpecification, HVACBusiness, ContactPoint; ana sayfa ≈2614 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 2.5 sn, 71 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Dönüşüm odaklı; fiyat aralıkları ve kampanya paketleri açık.
- **Zayıf yönler:** Görsel zayıf, yoğun metin.
- **Kombi724Ankara için fikir:** Hizmet hapları ile hızlı yönlendirme.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 15. Kombi Servisi 24 — İstanbul

- **İnternet sitesi:** https://www.kombiservisi24.com/
- **İncelenen sayfalar:** https://www.kombiservisi24.com/, https://www.kombiservisi24.com/periyodik-kombi-bakimi/, https://www.kombiservisi24.com/iletisim/
- **Tasarım ve hero:** Açık zemin, sol başlık, sağda tablet tutan teknisyen fotoğrafı ve yüzen rozetler; alt kayan hizmet şeridi.
- **Renk paleti (yaklaşık):** `#f8fafd`, `#fefeff`, `#d5d3d5`, `#eeecee`, `#978a86` · Yazı tipi: Montserrat, system-ui
- **Logo:** “24” rozetli logo.
- **Görsel yaklaşımı:** Stok teknisyen fotoğrafı. (ana sayfada 77 görsel, 0 WebP/AVIF)
- **Menü:** 7/24 Hemen Ara 0534 746 79 41 · Kurumsal · Ana Sayfa · Hizmetlerimiz · Periyodik Kombi Bakımı · Garantili Kombi Tamiri · İstanbul Petek Temizleme · Servis Bölgeleri · Markalar
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: ₺ Hızlı Teklif Al Hızlı WhatsApp 7/24 He
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “İstanbul Kombi Servisi | 7/24 Tamir, Bakım ve Arıza Desteği”; meta açıklama var; H1: “İstanbul Kombi Servisi 7/24 Teknik Destek”; şema: WebPage, ReadAction, ImageObject, BreadcrumbList, ListItem, WebSite; ana sayfa ≈1453 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 7.8 sn, 668 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Yüzen güven rozetleri, akıcı düzen.
- **Zayıf yönler:** “%100 güvenli sertifikalı” gibi doğrulanamayan iddialar.
- **Kombi724Ankara için fikir:** Fotoğraf üzerinde küçük bilgi kartları.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 16. Hemen Servis — İstanbul

- **İnternet sitesi:** https://hemenservis.com.tr/
- **İncelenen sayfalar:** https://hemenservis.com.tr/
- **Tasarım ve hero:** CSS yüklenmiyor, beyaz eşya ağırlıklı.
- **Renk paleti (yaklaşık):** `#ffffff`, `#afaff8` · Yazı tipi: Times New Roman, Arial
- **Logo:** —
- **Görsel yaklaşımı:** — (ana sayfada 141 görsel, 1 WebP/AVIF)
- **Menü:** HEMENSERVİS · Anasayfa · Klima Servisi 0850 380 0008 · Kombi Servisi 0850 380 0008 · Ocak Servisi 0850 380 0008 · Fırın Servisi 0850 380 0008 · Süpürge Servisi 0850 380 0008 · Arçelik · Beko
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Hemen Servis - Teknik Çözümler ve Bakım Merkezi”; meta açıklama var; H1: “YETKİLİ SERVİS Çağrı Merkezi En Yaygın Servis Ağı”; şema: Organization, ImageObject, ContactPoint, WebSite, WebPage, BreadcrumbList; ana sayfa ≈2014 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 12.5 sn, 8416 KB; mobilde yatay taşma: 6118 px
- **Güçlü yönler:** —
- **Zayıf yönler:** Bozuk görünüm; kapsam dışı hizmetler.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 1
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 17. Öz Kombi — İstanbul

- **İnternet sitesi:** https://www.ozkombi.com/
- **İncelenen sayfalar:** https://www.ozkombi.com/, https://www.ozkombi.com/hizmetlerimiz, https://www.ozkombi.com/ozkombi-servisi-blog, https://www.ozkombi.com/istanbul-kombi-servisi-iletisim
- **Tasarım ve hero:** Yeşil boş hero, turuncu servis talep formu bandı.
- **Renk paleti (yaklaşık):** `#6e8272`, `#e69345` · Yazı tipi: Montserrat, Arial
- **Logo:** Kırık görsel.
- **Görsel yaklaşımı:** Görsel yüklenmiyor. (ana sayfada 13 görsel, 0 WebP/AVIF)
- **Menü:** ANASAYFA · KURUMSAL · HİZMETLERİMİZ · KOMBİ SERVİSİ · KOMBİ BAKIMI · PETEK TEMİZLİĞİ · BLOG · İLETİŞİM · SERVİS TALEBİ
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: ANASAYFA KURUMSAL HİZMETLERİMİZ BLOG İLE, 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Öz Kombi Servisi Blog”
- **SEO yaklaşımı:** Title: “Öz Kombi Servisi - İstanbul Kombi Servisi - Kombi Bakım”; meta açıklama var; H1: “İstanbul Kombi Servisi”; şema: yapılandırılmış veri yok; ana sayfa ≈678 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.5 sn, 136 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Ana sayfada servis talep formu.
- **Zayıf yönler:** Boş hero, zayıf görsel.
- **Kombi724Ankara için fikir:** Formu hero’ya yakın konumlandırma.
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 18. Servisbak — Türkiye geneli

- **İnternet sitesi:** https://www.servisbak.com/
- **İncelenen sayfalar:** https://www.servisbak.com/, https://www.servisbak.com/blog/, https://www.servisbak.com/iletisim
- **Tasarım ve hero:** Açık gri zemin, beyaz eşya odaklı başlık, sağda fotoğraf, büyük telefon kutusu.
- **Renk paleti (yaklaşık):** `#f7f6f2`, `#ffffff`, `#e0e1de`, `#899387`, `#f2f7f4` · Yazı tipi: Inter
- **Logo:** Yeşil yazı logosu.
- **Görsel yaklaşımı:** Profesyonel fotoğraf. (ana sayfada 4 görsel, 0 WebP/AVIF)
- **Menü:** Beyaz eşya servisi → · Arçelik · Beko · Grundig · Altus · Vestel · Bosch · Siemens · Electrolux
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Servisbak Blog - Türkiye'nin Servis Merkezi”
- **SEO yaklaşımı:** Title: “Beyaz Eşya Servisi ve Tamiri - Servisbak”; meta açıklama var; H1: “Beyaz Eşya Servisi ve Tamiri”; şema: Organization, PostalAddress, ContactPoint, OfferCatalog, Offer, Service; ana sayfa ≈961 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.4 sn, 379 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Temiz kartlar, “önceden bilgilendirme” vurgusu.
- **Zayıf yönler:** Kombi odaklı değil.
- **Kombi724Ankara için fikir:** “Yerinde servis / önceden bilgilendirme” üçlüsü.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 19. İzmir Kombi Servisi (gen.tr) — İzmir

- **İnternet sitesi:** https://www.izmirkombiservisi.gen.tr/
- **İncelenen sayfalar:** https://www.izmirkombiservisi.gen.tr/, https://www.izmirkombiservisi.gen.tr/kombi-tamiri
- **Tasarım ve hero:** Koyu lacivert hero, arama kutusu (“servis, arıza, bakım veya ilçe ara”), hero altında yatay servis kayıt formu.
- **Renk paleti (yaklaşık):** `#ffffff`, `#0d264b`, `#6d7b89`, `#213654`, `#44546c` · Yazı tipi: Inter
- **Logo:** Ok simgeli iki satır logo.
- **Görsel yaklaşımı:** Koyu ton kombi fotoğrafı. (ana sayfada 64 görsel, 62 WebP/AVIF)
- **Menü:** 0850 308 96 63 · Hakkımızda · Çerez Politikası · Sıkça Sorulan Sorular · İZMİR Kombi Servisi · WhatsApp · Kombi Tamiri · Kombi Bakımı · Kombi Arıza Tespiti
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: İZMİR Kombi Servisi Kapat 0850 308 96 63, 0850 308 96 63
- **Servis kayıt sistemi:** Ana sayfada form (5 alan: ad, soyad, telefon, ilce, sikayet)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “İzmir Kombi Servisi | 0 ( 850 ) 308 96 63 | İzmir Kombi Tamircisi”; meta açıklama var; H1: “İzmir Kombi Servisi”; şema: Organization, QuantitativeValue, PostalAddress, ContactPoint, OpeningHoursSpecification, ServiceChannel; ana sayfa ≈3635 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.0 sn, 1116 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Hero’da arama + satır içi form: çok kısa dönüşüm yolu.
- **Zayıf yönler:** Arama sonuçları sınırlı.
- **Kombi724Ankara için fikir:** Hero altında tek satırlık hızlı servis kaydı.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 20. Ege Merkez Servis — İzmir

- **İnternet sitesi:** https://egemerkezservis.com/
- **İncelenen sayfalar:** https://egemerkezservis.com/, https://egemerkezservis.com/blog, https://egemerkezservis.com/iletisim
- **Tasarım ve hero:** Mor-lacivert degrade hero, turuncu-yeşil butonlar, sağda “Acil servis” kartı, rakamlı istatistikler.
- **Renk paleti (yaklaşık):** `#2d1350`, `#1f1a4a`, `#f0f5f6`, `#331251`, `#fdfbfb` · Yazı tipi: Inter
- **Logo:** Küçük logo.
- **Görsel yaklaşımı:** Simge kartları. (ana sayfada 10 görsel, 7 WebP/AVIF)
- **Menü:** +90 541 808 42 59 · WhatsApp Hattı · AnaSayfa · Servisler · Kombi Servisi · Klima Servisi · Beyaz Eşya Servisi · Buzdolabı Servisi · Çamaşır Makinesi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , × AnaSayfa Servisler Kombi Servisi Klima
- **Servis kayıt sistemi:** Ana sayfada form (5 alan: text, tel, select-one, text, textarea)
- **Blog yapısı:** Var — örnek: “Ege Merkez Servis – Blog | Kombi, Klima, Beyaz Eşya Rehberleri”
- **SEO yaklaşımı:** Title: “Ege Merkez Servis | İzmir Kombi Klima ve Beyaz Eşya Servisi”; meta açıklama var; H1: “İzmir Teknik Servis 7/24 Hızlı Çözüm”; şema: yapılandırılmış veri yok; ana sayfa ≈864 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.5 sn, 401 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Kart tabanlı hızlı seçim.
- **Zayıf yönler:** Doğrulanamayan “5000+ mutlu müşteri”; beyaz eşya karışık.
- **Kombi724Ankara için fikir:** Hizmet seçim kartı (acil/kombi/petek).
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 21. Bursa Kombi — Bursa

- **İnternet sitesi:** https://www.bursakombiservisi.com.tr/
- **İncelenen sayfalar:** https://www.bursakombiservisi.com.tr/, https://www.bursakombiservisi.com.tr/hizmetlerimiz/kombi-bakim-ve-onarim-1, https://www.bursakombiservisi.com.tr/blog, https://www.bursakombiservisi.com.tr/iletisim
- **Tasarım ve hero:** Beyaz, sağda kask takmış teknisyen fotoğrafı yeşil çerçevede.
- **Renk paleti (yaklaşık):** `#ffffff`, `#dfdedf`, `#5e8764`, `#5f3931`, `#abbea3` · Yazı tipi: Outfit, Roboto
- **Logo:** Yeşil yazı logo.
- **Görsel yaklaşımı:** Stok fotoğraf. (ana sayfada 77 görsel, 0 WebP/AVIF)
- **Menü:** 0543 669 16 16 · info@bursakombiservisi.com.tr · Anasayfa · Kurumsal · Hakkımızda · Hizmetlerimiz · Kombi Bakım Ve Onarım · Kombi Kurulum ve Montaj · Klima Bakım Ve Onarım
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Bursa Kombi Servisi - Blog”
- **SEO yaklaşımı:** Title: “Bursa Kombi Servisi - Anasayfa”; meta açıklama var; H1: “Kombi Arızalarınızı Hızlıca Çözmek İçin Buradayız”; şema: yapılandırılmış veri yok; ana sayfa ≈1008 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.4 sn, 8420 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Üst bilgide çalışma saatleri, telefon, WhatsApp, e-posta.
- **Zayıf yönler:** CTA’lar küçük.
- **Kombi724Ankara için fikir:** Üst şeritte çalışma saati ve iletişim.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 22. DGN Teknik Servis — Bursa

- **İnternet sitesi:** https://kombiklimabursa.com/
- **İncelenen sayfalar:** https://kombiklimabursa.com/, https://kombiklimabursa.com/hizmetler/, https://kombiklimabursa.com/blog/, https://kombiklimabursa.com/iletisim/
- **Tasarım ve hero:** Kırmızı banner, kombi-klima-şofben başlıkları.
- **Renk paleti (yaklaşık):** `#ffffff`, `#bb2c32`, `#e0dddd`, `#81807b`, `#cd7a7b` · Yazı tipi: Montserrat, Impact
- **Logo:** DGN yazı logosu.
- **Görsel yaklaşımı:** Kolaj. (ana sayfada 30 görsel, 2 WebP/AVIF)
- **Menü:** ANA SAYFA · HAKKIMIZDA · HİZMETLER · BLOG · GALERİ · İLETİŞİM · call
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada form (4 alan: us_form_1_text_1, us_form_1_email_1, us_form_1_text_2, us_form_1_textarea_1)
- **Blog yapısı:** Var — örnek: “BLOG – DGN Teknik Servis”
- **SEO yaklaşımı:** Title: “DGN Teknik Servis – Bursa Kombi Klima Servisi”; meta açıklama yok; H1: “Bursa Kombi Servisi”; şema: yapılandırılmış veri yok; ana sayfa ≈2017 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 7.4 sn, 2325 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Marka sayfaları.
- **Zayıf yönler:** Kalabalık, eski banner dili.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 23. Bursa Kombi Servisim — Bursa

- **İnternet sitesi:** https://bursakombiservisim.com/
- **İncelenen sayfalar:** https://bursakombiservisim.com/, https://bursakombiservisim.com/hizmetlerimiz/, https://bursakombiservisim.com/blog/, https://bursakombiservisim.com/iletisim/
- **Tasarım ve hero:** Turkuaz zemin, sol başlık, sağda teknisyen fotoğrafı.
- **Renk paleti (yaklaşık):** `#ffffff`, `#10a0a0`, `#f8f8f8`, `#c1ccce`, `#406063` · Yazı tipi: Poppins, Roboto
- **Logo:** Logo + iletişim bloğu.
- **Görsel yaklaşımı:** Stok fotoğraf. (ana sayfada 39 görsel, 36 WebP/AVIF)
- **Menü:** Servis Tel: 0224 255 25 15 · Anasayfa · Servis Bölgelerimiz · Hizmetlerimiz · Hakkımızda · Blog · iletişim · MENU
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Var — örnek: “Blog - 7/24 Yerinde Servis”
- **SEO yaklaşımı:** Title: “Bursa Kombi Servisi | 7/24 Hızlı Servis - 0224 255 25 15”; meta açıklama var; H1: “Bursa Kombi Servisi”; şema: BreadcrumbList, ListItem, Organization, QuantitativeValue, ImageObject, WebPage; ana sayfa ≈1647 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 13.6 sn, 387 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Üst barda adres/e-posta/telefon.
- **Zayıf yönler:** CTA tek ve küçük.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 24. Antalya Kombi Servisi — Antalya

- **İnternet sitesi:** https://antalyakombiservisi.com.tr/
- **İncelenen sayfalar:** https://antalyakombiservisi.com.tr/, https://antalyakombiservisi.com.tr/%f0%9f%9b%a0%ef%b8%8f-antalya-kombi-teknik-servis-hizmetlerimiz/, https://antalyakombiservisi.com.tr/%e2%9d%93-sikca-sorulan-sorular-kombi-ve-bakim-rehberi/, https://antalyakombiservisi.com.tr/%f0%9f%93%9e-iletisim-antalya-kombi-teknik-servis/
- **Tasarım ve hero:** Marka logoları dizili banner, tulumlu teknisyen.
- **Renk paleti (yaklaşık):** `#fefeff`, `#d7dde7`, `#e8e9f1`, `#2e314f`, `#867370` · Yazı tipi: Lato
- **Logo:** Mavi yazı logo.
- **Görsel yaklaşımı:** Banner içinde marka logoları. (ana sayfada 47 görsel, 4 WebP/AVIF)
- **Menü:** —
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “❓ Sıkça Sorulan Sorular: Kombi ve Bakım Rehberi - Antalya Kombi Servis”
- **SEO yaklaşımı:** Title: “Kombi Servis - Antalya Kombi Servis, Bakım, Tamir & Temizlik | 0850 888 63 38”; meta açıklama var; H1: yok; şema: ProfessionalService, Organization, ImageObject, WebSite, SearchAction, WebPage; ana sayfa ≈517 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 3.8 sn, 2733 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Telefon görünür.
- **Zayıf yönler:** Üretici logolarının kullanımı yanıltıcı ve marka hakkı riski taşıyor.
- **Kombi724Ankara için fikir:** Kaçınılacak: marka logolarını banner’da kullanmak.
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 25. Uslu Teknik Servis — Antalya

- **İnternet sitesi:** https://www.usluteknikser.com.tr/
- **İncelenen sayfalar:** https://www.usluteknikser.com.tr/, https://www.usluteknikser.com.tr/kombi-klima-servis-hizmetleri/, https://www.usluteknikser.com.tr/blog/, https://www.usluteknikser.com.tr/kombi-klima-iletisim/
- **Tasarım ve hero:** Aile fotoğrafları, kombi ve klima başlıkları.
- **Renk paleti (yaklaşık):** `#ffffff`, `#554947`, `#b5babd`, `#9f8d8b`, `#323235` · Yazı tipi: Poppins, Roboto
- **Logo:** Rozet logo.
- **Görsel yaklaşımı:** Sıcaklık hissi veren aile fotoğrafları. (ana sayfada 47 görsel, 0 WebP/AVIF)
- **Menü:** ANASAYFA · KURUMSAL · HİZMETLERİMİZ · HİZMET BÖLGELERİ · GALERİ · Blog · SSS · İLETİŞİM
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , Şimdi Ara!
- **Servis kayıt sistemi:** Ana sayfada form (4 alan: your-name, your-tel, typeofserviceneeded, message)
- **Blog yapısı:** Var — örnek: “Blog – Uslu Teknik Servis – Antalya Kombi Servisi – Antalya Klima Serv”
- **SEO yaklaşımı:** Title: “Uslu Teknik Servis – Antalya Kombi Servisi – Antalya Klima Servisi – İklimlendir”; meta açıklama yok; H1: yok; şema: yapılandırılmış veri yok; ana sayfa ≈525 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 9.1 sn, 2079 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Duygusal sıcaklık anlatımı.
- **Zayıf yönler:** Klima ile kombi karışık.
- **Kombi724Ankara için fikir:** Ev sıcaklığı temalı yaşam tarzı fotoğrafı.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 26. Kombi Servis Antalya — Antalya

- **İnternet sitesi:** https://www.kombiservisantalya.com/
- **İncelenen sayfalar:** https://www.kombiservisantalya.com/, https://www.kombiservisantalya.com/menus/2/hizmetlerimiz.html, https://www.kombiservisantalya.com/blog/4/kombi-alirken-dikkat-edilmesi-gereken-bazi-onemli-noktalar-nelerdir.html, https://www.kombiservisantalya.com/iletisim.html
- **Tasarım ve hero:** Mavi başlık, üstte “bu site bağımsız servistir, garanti için yetkili servise başvurun” bilgi şeridi, karusel, “3 adımda servis”, mobilde altta sabit arama/WhatsApp çubuğu.
- **Renk paleti (yaklaşık):** `#b6b1b4`, `#ffffff`, `#75737d`, `#353438`, `#869bb5` · Yazı tipi: Poppins, Open Sans
- **Logo:** Teknisyen simgeli logo.
- **Görsel yaklaşımı:** Teknik yakın çekimler. (ana sayfada 16 görsel, 0 WebP/AVIF)
- **Menü:** Anasayfa · Kurumsal · Hizmetlerimiz · Antalya Kombi Servisi · Viessmann Kombi Servisi · Baymak Kombi Servisi · Bosch Kombi Servisi · E.C.A. Kombi Servisi · Protherm Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: ANASAYFA KURUMSAL HİZMETLERİMİZ SERVİS A, Telefonla Servis Oluştur, Telefonla Servis Çağır WhatsApp ile Serv
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi alırken dikkat edilmesi gereken bazı önemli noktalar nelerdir?”
- **SEO yaklaşımı:** Title: “Antalya Kombi Servisi – Özel Teknik Servis | Aynı Gün Destek”; meta açıklama var; H1: yok; şema: HVACBusiness, ImageObject, PostalAddress, City, OfferCatalog, Offer; ana sayfa ≈447 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 5.6 sn, 1679 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Şeffaf bildirim; sabit mobil iletişim çubuğu; adım adım süreç.
- **Zayıf yönler:** Karusel.
- **Kombi724Ankara için fikir:** Mobil sabit çubuk + adım adım süreç.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 27. OrjinalServis — Konya

- **İnternet sitesi:** https://orjinalservis.com.tr/
- **İncelenen sayfalar:** https://orjinalservis.com.tr/
- **Tasarım ve hero:** Koyu hero, marka adları silik arka plan, iki büyük CTA (arama/WhatsApp), rakamlı güven şeridi.
- **Renk paleti (yaklaşık):** `#3d414e`, `#111625`, `#fbfcfd`, `#242835`, `#2b3745` · Yazı tipi: Inter, Arial
- **Logo:** Kırmızı simge + yazı.
- **Görsel yaklaşımı:** Silik yazı dokusu. (ana sayfada 5 görsel, 4 WebP/AVIF)
- **Menü:** OrjinalServis · Hizmetlerimiz · Neden Biz? · Servis Bölgeleri · Hemen Ara
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Konya Kombi Servisi | Orjinal Servis - Bakım, Arıza ve Tamir”; meta açıklama var; H1: “Konya'nın En Güvenilir Kombi Servisi”; şema: HVACBusiness, PostalAddress, GeoCoordinates, OpeningHoursSpecification, AggregateRating; ana sayfa ≈396 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 2.1 sn, 168 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Belirgin çift CTA.
- **Zayıf yönler:** Arka planda marka adları.
- **Kombi724Ankara için fikir:** Telefon ve WhatsApp’ı eşit ağırlıkta sunma.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 28. Konya Kombi Servisi (net.tr) — Konya

- **İnternet sitesi:** https://konyakombiservis.net.tr/
- **İncelenen sayfalar:** https://konyakombiservis.net.tr/, https://konyakombiservis.net.tr/blog-konya-kombi-bakimi.html, https://konyakombiservis.net.tr/konya-kombi-servisi-iletisim.html
- **Tasarım ve hero:** Siyah-kırmızı, büyük kalın başlık, sağda daire içinde teknisyen fotoğrafı.
- **Renk paleti (yaklaşık):** `#000000`, `#070606`, `#020202`, `#eeefed`, `#7a3c2e` · Yazı tipi: Roboto, Poppins
- **Logo:** Kırmızı alev logo.
- **Görsel yaklaşımı:** Stok teknisyen. (ana sayfada 59 görsel, 0 WebP/AVIF)
- **Menü:** 0 (555) 145 35 31 · Türkçe · Anasayfa · Hakkımızda · Hizmetler · Kombi Tamiri · Kombi Bakımı · Kombi Montajı · Kombi Satışı
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , 
- **Servis kayıt sistemi:** Ana sayfada form (2 alan: email, privacyPolicy)
- **Blog yapısı:** Var — örnek: “Kombi Bakımı Neden Önemlidir? | Konya Kombi Servisi Blog”
- **SEO yaklaşımı:** Title: “Konya Kombi Servisi | Kombi Bakımı, Tamiri, Montajı ve Satışı | Anasayfa”; meta açıklama var; H1: “Konya’nın Güvenilir Kombi Uzmanı!”; şema: yapılandırılmış veri yok; ana sayfa ≈767 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.3 sn, 6068 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Güçlü kontrast.
- **Zayıf yönler:** Agresif renk.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 29. Konya Kombi Servisi (com.tr) — Konya

- **İnternet sitesi:** https://www.konyakombiservisi.com.tr/
- **İncelenen sayfalar:** https://www.konyakombiservisi.com.tr/, https://www.konyakombiservisi.com.tr/pg_19_kombi-bakimi, https://www.konyakombiservisi.com.tr/mdl_iletisim
- **Tasarım ve hero:** Turuncu üst bar, mavi tonlu hero, tek turuncu CTA.
- **Renk paleti (yaklaşık):** `#56638f`, `#0e2b67`, `#07194c`, `#d5c5c4`, `#324072` · Yazı tipi: Rubik, Rajdhani
- **Logo:** Konya yazı logosu.
- **Görsel yaklaşımı:** Mavi filtreli stok. (ana sayfada 41 görsel, 0 WebP/AVIF)
- **Menü:** 0.505.777 1632 · info@konyakombi.com.tr · Ana Sayfa · Hizmetler · Kombi Servisi · Kombi Bakımı · Kombi Tamiri · Kombi Montajı · Petek Temizleme
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , , , 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Konya Kombi Servisi | SATILIK SiTE ☎️ 0.505.777 1632”; meta açıklama var; H1: yok; şema: yapılandırılmış veri yok; ana sayfa ≈471 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.3 sn, 1697 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Sade.
- **Zayıf yönler:** WhatsApp ön planda değil.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 30. Özteknik Kombi — Konya

- **İnternet sitesi:** https://www.ozteknikkombi.com.tr/
- **İncelenen sayfalar:** https://www.ozteknikkombi.com.tr/, https://www.ozteknikkombi.com.tr/konya-petek-ve-tesisat-temizligi/, https://www.ozteknikkombi.com.tr/blog/, https://www.ozteknikkombi.com.tr/iletisim/
- **Tasarım ve hero:** Açık zemin, nane yeşili vurgular, kartta kombi iç aksamı fotoğrafı, dört güven sütunu.
- **Renk paleti (yaklaşık):** `#ffffff`, `#1c3347`, `#89a39d`, `#e6e9e8`, `#fdfdfc` · Yazı tipi: Lato, sans-serif
- **Logo:** Yeşil yazı logo.
- **Görsel yaklaşımı:** İç aksam fotoğrafı. (ana sayfada 23 görsel, 4 WebP/AVIF)
- **Menü:** ANASAYFA · HAKKIMIZDA · İLETİŞİM · DUYURULAR · HİZMETLER · Tüm Hizmetler · Isı Pompası Servisi · Şofben Servisi · Petek ve Tesisat Temizliği
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi Rehberi ve Duyurular - Özteknik Kombi Servisi | Konya Kombi Serv”
- **SEO yaklaşımı:** Title: “Konya Kombi Servisi | Özteknik Teknik Servis”; meta açıklama var; H1: “Konya Kombi Servisi”; şema: Place, GeoCoordinates, PostalAddress, HVACBusiness, Organization, WebSite; ana sayfa ≈843 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.9 sn, 934 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Ferah, okunaklı; marka sayfaları.
- **Zayıf yönler:** Renk kurumsal güç hissinde zayıf.
- **Kombi724Ankara için fikir:** İç aksam fotoğrafı ile teknik yeterlilik vurgusu.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 31. Konya ATS Kombi — Konya

- **İnternet sitesi:** https://konyaatskombibakim.com/
- **İncelenen sayfalar:** https://konyaatskombibakim.com/, https://konyaatskombibakim.com/index.html
- **Tasarım ve hero:** Örgü kumaşla sarılmış ev görseli, “Kombiniz kışa hazır mı?” başlığı.
- **Renk paleti (yaklaşık):** `#1535a5`, `#c8b5bc`, `#6670af`, `#674f7c`, `#2d439f` · Yazı tipi: Plus Jakarta Sans, Rajdhani
- **Logo:** ATS TEKNİK yazı logo.
- **Görsel yaklaşımı:** Mevsimsel konsept fotoğraf. (ana sayfada 63 görsel, 0 WebP/AVIF)
- **Menü:** +90 (507) 797 68 82 · Anasayfa · Hakkımızda · Hizmetlerimiz · Müşteri Yorumları · Whatsapp
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: A T S YÜKLENİYOR, , Anasayfa Hakkımızda Hizmetlerimiz Müşter, 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Konya ATS Kombi Bakım ve Tamir Teknik Servisi”; meta açıklama var; H1: “Şofbeniniz mi Bozuldu? Aynı Gün Servis Hizmetiyle Sorunsuz K”; şema: yapılandırılmış veri yok; ana sayfa ≈451 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.1 sn, 1877 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Mevsimsel kanca, sıcak duygu.
- **Zayıf yönler:** Hizmet netliği daha az.
- **Kombi724Ankara için fikir:** Mevsimsel kampanya/kış hazırlığı bandı.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 32. DT Teknik — Adana

- **İnternet sitesi:** https://www.dtteknik.com.tr/
- **İncelenen sayfalar:** https://www.dtteknik.com.tr/
- **Tasarım ve hero:** Beyaz, sol başlık, sağda hero içinde “Şimdi servis talebi oluştur” formu (cihaz tipi, arıza, ad, telefon), rakamlar, marka şeridi.
- **Renk paleti (yaklaşık):** `#ffffff`, `#f5f8fa`, `#f2f4f6`, `#f8f9fb`, `#fcfdfd` · Yazı tipi: Nunito, Barlow
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Fotoğraf yok. (ana sayfada 0 görsel, 0 WebP/AVIF)
- **Menü:** D.T TEKNİK · Anasayfa · Hizmetlerimiz · Klima Servisi · Kombi Servisi · Beyaz Eşya Servisi · İletişim · Hemen Servisi Ara
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: HEMEN ARA WHATSAPP
- **Servis kayıt sistemi:** Ana sayfada form (4 alan: cihazTipi, arizaDurumu, adSoyad, telefon)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “D.T Teknik Klima Kombi Beyaz Eşya Servisi - Klima Kombi Beyaz Eşya Servisi”; meta açıklama var; H1: “Klima, Kombi ve Beyaz Eşya Tamiri”; şema: CollectionPage, BreadcrumbList, ListItem, WebSite, SearchAction, EntryPoint; ana sayfa ≈407 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.8 sn, 311 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Hero içi kısa form çok etkili.
- **Zayıf yönler:** Doğrulanamayan puan/müşteri sayıları; beyaz eşya karışık.
- **Kombi724Ankara için fikir:** Hero içinde 3–4 alanlı hızlı talep formu.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 33. Adana Kombi Servis — Adana

- **İnternet sitesi:** https://adanakombiservis.com/
- **İncelenen sayfalar:** https://adanakombiservis.com/, https://adanakombiservis.com/adana-kombi-tamircisi.html, https://adanakombiservis.com/iletisim.html
- **Tasarım ve hero:** Lacivert hero, kayan görsel, üç renkli CTA, altta iletişim kartı.
- **Renk paleti (yaklaşık):** `#0f265c`, `#061435`, `#0a1b41`, `#08173a`, `#584d5a` · Yazı tipi: Poppins, Arial
- **Logo:** Rozetli altın yazı.
- **Görsel yaklaşımı:** Teknisyen fotoğrafı. (ana sayfada 33 görsel, 0 WebP/AVIF)
- **Menü:** Ana Sayfa · Adana Kombi Servisi · Adana Kombi Tamircisi · Adana Kombi Bakımı · Adana Petek Temizleme · Adana Klima Servisi · Adana Klima Tamircisi · Adana Klima Bakımı · Adana Klima Temizleme
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , WhatsApp Tıkla Ara
- **Servis kayıt sistemi:** Ana sayfada form (7 alan: ad, tel, ilce, adres, hizmet, zaman, mesaj)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Adana Kombi Servis | ☎️ 0533 164 10 01 ☎️ Arayın”; meta açıklama var; H1: “Adana Kombi Servis”; şema: LocalBusiness, PostalAddress, City, AdministrativeArea, ContactPoint, FAQPage; ana sayfa ≈2463 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.6 sn, 1056 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Belirgin iletişim kartı.
- **Zayıf yönler:** Çok renkli butonlar; beyaz eşya karışık metin.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 34. Gaziantep Kombi Servisi — Gaziantep

- **İnternet sitesi:** https://gaziantepkombiservisi.com.tr/
- **İncelenen sayfalar:** https://gaziantepkombiservisi.com.tr/, https://gaziantepkombiservisi.com.tr/gaziantep-kombi-bakimi.html
- **Tasarım ve hero:** Koyu gri zemin, büyük kombi fotoğrafı, turuncu CTA.
- **Renk paleti (yaklaşık):** `#4f5f69`, `#ffffff`, `#747777`, `#263d4f`, `#11273a` · Yazı tipi: Poppins, Arimo
- **Logo:** Küçük logo.
- **Görsel yaklaşımı:** Ürün fotoğrafı. (ana sayfada 41 görsel, 0 WebP/AVIF)
- **Menü:** 0532 390 3059 · Gaziantep Kombi Servisi · Hakkımızda · Sıkça Sorulan Sorular · Bölgelerimiz · Hizmetlerimiz · Gaziantep Kombi Bakımı · Gaziantep Kombi Tamiri · Gaziantep Kombi Montajı
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , 
- **Servis kayıt sistemi:** Ana sayfada form (2 alan: E-MAİL, _mc4wp_honeypot)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Anasayfa - Gaziantep Kombi Servisi”; meta açıklama var; H1: “”; şema: Organization, Article, WebPage, ImageObject; ana sayfa ≈1160 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 10.2 sn, 2977 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Ürün odaklı görsel.
- **Zayıf yönler:** Tek CTA.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 35. Tomar Teknik — Gaziantep

- **İnternet sitesi:** https://www.tomarkombiservisi.com.tr/
- **İncelenen sayfalar:** https://www.tomarkombiservisi.com.tr/, https://www.tomarkombiservisi.com.tr/hizmetlerimiz, https://www.tomarkombiservisi.com.tr/blog, https://www.tomarkombiservisi.com.tr/iletisim
- **Tasarım ve hero:** Bulanık geçişli karusel, sağda teknisyen fotoğrafı.
- **Renk paleti (yaklaşık):** `#ffffff`, `#f4d7d8`, `#fcf8f9`, `#eaedf1`, `#fde8e7` · Yazı tipi: Outfit, Lato
- **Logo:** TT logo.
- **Görsel yaklaşımı:** Stok. (ana sayfada 56 görsel, 0 WebP/AVIF)
- **Menü:** Anasayfa · Hakkımızda · Hizmetlerimiz · Kombi Bakım · Kombi Tamir · Kombi Montaj · Petek Temizliği · Kombi Yedek Parça · Acil Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , 
- **Servis kayıt sistemi:** Ana sayfada form (3 alan: name, email, phone_number)
- **Blog yapısı:** Var — örnek: “Deneme Blog - Tomar Teknik - Gaziantep Kombi Servisi”
- **SEO yaklaşımı:** Title: “Gaziantep Kombi Servisi | 30 Dk'da Acil Tamir | Tomar Teknik”; meta açıklama var; H1: yok; şema: Organization, Article, WebPage, ImageObject; ana sayfa ≈738 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 5.4 sn, 3791 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Yedek parça/mağaza bağlantısı.
- **Zayıf yönler:** Görsel geçiş bozuk.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 36. İzmit Kombi Servisim — Kocaeli

- **İnternet sitesi:** https://izmitkombiservisim.com/
- **İncelenen sayfalar:** https://izmitkombiservisim.com/
- **Tasarım ve hero:** Mavi düz hero, sarı CTA, kırık hizmet görselleri.
- **Renk paleti (yaklaşık):** `#0052ac`, `#f9f9f9`, `#ffffff`, `#004795`, `#004ca0` · Yazı tipi: Segoe UI
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Kırık. (ana sayfada 73 görsel, 0 WebP/AVIF)
- **Menü:** 0531 938 30 22 · Ana Sayfa · Hizmetlerimiz · Hakkımızda · Ürünlerimiz · İletişim
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada form (4 alan: bot-field, AdSoyad, Telefon, Mesaj)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “İzmit Kombi Servisim - Profesyonel Kombi Bakım ve Tamir Hizmetleri”; meta açıklama var; H1: “İZMİT KOMBİ SERVİSİM”; şema: HVACBusiness, PostalAddress, OpeningHoursSpecification; ana sayfa ≈391 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.8 sn, 13 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** —
- **Zayıf yönler:** Kırık görseller.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 37. İzmit Kombici — Kocaeli

- **İnternet sitesi:** https://www.izmitkombici.com/
- **İncelenen sayfalar:** https://www.izmitkombici.com/, https://www.izmitkombici.com/izmit-beyaz-esya-tamircisi/, https://www.izmitkombici.com/iletisim/
- **Tasarım ve hero:** Eski kutu düzeni, büyük WhatsApp görseli.
- **Renk paleti (yaklaşık):** `#b2b5b2`, `#fdfcf7`, `#132930`, `#c3c0bd`, `#d9d4d1` · Yazı tipi: system-ui
- **Logo:** Çerçeveli logo.
- **Görsel yaklaşımı:** Stok. (ana sayfada 18 görsel, 0 WebP/AVIF)
- **Menü:** İzmit Kombici · 0544 508 22 11 · İzmit Beyaz Eşya Tamircisi · İletişim · İzmit Kombi Tamiri · Servis bölgeleri ve randevu · Servis öncesi hazırlık · Sık sorulan sorular · WhatsApp
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “İzmit Kombi Tamiri ve Beyaz Eşya Servisi - İzmit Kombici”; meta açıklama var; H1: “İzmit Kombi Tamiri ve Beyaz Eşya Servisi”; şema: Place, GeoCoordinates, PostalAddress, LocalBusiness, Organization, ImageObject; ana sayfa ≈2985 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 3.1 sn, 1759 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** WhatsApp çok görünür.
- **Zayıf yönler:** Eski tasarım, beyaz eşya karışık.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 38. Kayseri Kombi Servis — Kayseri

- **İnternet sitesi:** https://kayserikombiservis.com.tr/
- **İncelenen sayfalar:** https://kayserikombiservis.com.tr/, https://kayserikombiservis.com.tr/hizmetlerimiz/, https://kayserikombiservis.com.tr/bilgilendirme/, https://kayserikombiservis.com.tr/iletisim/
- **Tasarım ve hero:** Gri zemin, ortalanmış vurgulu metin kutuları.
- **Renk paleti (yaklaşık):** `#ffffff`, `#2c3753`, `#f8f8f8`, `#787e91`, `#939398` · Yazı tipi: Sora, Manrope
- **Logo:** Kırık.
- **Görsel yaklaşımı:** Yok. (ana sayfada 9 görsel, 1 WebP/AVIF)
- **Menü:** Ana Sayfa · Hakkımızda · Hizmetlerimiz · Kayseri Kombi Tamiri · Kayseri Kombi Bakımı · Kayseri Kombi Anakart Tamiri · Kayseri Kombi Yedek Parça · Kombi Markaları · Kayseri Vailant Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Hemen Ara
- **Servis kayıt sistemi:** Ana sayfada form (3 alan: form_fields[name], form_fields[email], form_fields[message])
- **Blog yapısı:** Var — örnek: “Bilgilendirme - Kayseri Kombi Servisi | Profesyonel Kombi Bakım & Tami”
- **SEO yaklaşımı:** Title: “Kayseri Kombi Servisi-0542 698 90 90”; meta açıklama var; H1: “Kayseri Profesyonel Kombi Servisi”; şema: Organization, ImageObject, WebSite, SearchAction, WebPage, Person; ana sayfa ≈191 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.2 sn, 257 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** —
- **Zayıf yönler:** Zayıf görsel tasarım.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 39. Aysu Teknik — Kayseri

- **İnternet sitesi:** https://aysuteknik.com.tr/
- **İncelenen sayfalar:** https://aysuteknik.com.tr/, https://aysuteknik.com.tr/kayseri-kombi-tamiri, https://aysuteknik.com.tr/blog, https://aysuteknik.com.tr/iletisim
- **Tasarım ve hero:** Üstte dört renkli eylem çubuğu (kombi servisi, kombi tamiri, hemen ara, WhatsApp), kayan hero, “numaranızı bırakın sizi arayalım”.
- **Renk paleti (yaklaşık):** `#eaeeee`, `#ffffff`, `#42566d`, `#4c657f`, `#7b94a8` · Yazı tipi: Open Sans, FontAwesome
- **Logo:** Mavi alev yazı logo.
- **Görsel yaklaşımı:** Ürün yakın çekim. (ana sayfada 11 görsel, 0 WebP/AVIF)
- **Menü:** Menü · ANASAYFA · KURUMSAL · HİZMETLERİMİZ · Kayseri Kombi Servisi · Kayseri Kombi Tamiri · Kayseri Kombi Bakımı · Kayseri Kombi Yedek Parça · Kombi Tesisat Temizleme
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Blog 0 352 222 44 20”
- **SEO yaklaşımı:** Title: “Kayseri Kombi Servisi - Aysu Teknik 0 352 222 44 20”; meta açıklama var; H1: “KOMBİ SERVİSİ”; şema: yapılandırılmış veri yok; ana sayfa ≈675 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 9.1 sn, 949 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Geri arama talebi alanı.
- **Zayıf yönler:** Kayan hero, renk karmaşası.
- **Kombi724Ankara için fikir:** “Sizi arayalım” kısa geri arama seçeneği.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 40. Tekkom Kombi — Kayseri

- **İnternet sitesi:** https://www.kombiserviskayseri.com/
- **İncelenen sayfalar:** https://www.kombiserviskayseri.com/, https://www.kombiserviskayseri.com/hizmetlerimiz/, https://www.kombiserviskayseri.com/blog/, https://www.kombiserviskayseri.com/iletisim/
- **Tasarım ve hero:** Tam ekran teknisyen fotoğrafı, büyük kalın beyaz başlık, WhatsApp sohbet balonu.
- **Renk paleti (yaklaşık):** `#90997f`, `#41403b`, `#221f21`, `#957156`, `#c6c4b7` · Yazı tipi: Rubik, Roboto
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Büyük, güçlü teknisyen fotoğrafı. (ana sayfada 47 görsel, 42 WebP/AVIF)
- **Menü:** Anasayfa · Hakkımızda · Hizmetlerimiz · Kombi Arıza ve Tamiri · Petek Temizliği · Kombi Bakımı · Termodinamik Şofben Servisi · Kombi Yedek Parça · Melikgazi Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Var — örnek: “Kombi Arıza Kodları ve Bakım Rehberi | Tekkom Teknik Blog”
- **SEO yaklaşımı:** Title: “Kayseri Kombi Servisi ☎ 0552 439 89 18 | 7/24 Aynı Gün Tamir - Tekkom”; meta açıklama var; H1: “KAYSERİ'NİN 7/24 KOMBİ SERVİSİ”; şema: WebPage, ReadAction, BreadcrumbList, ListItem, WebSite, SearchAction; ana sayfa ≈615 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.7 sn, 2007 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Etkileyici tam genişlik fotoğraf.
- **Zayıf yönler:** Sohbet balonu içeriği kapatıyor.
- **Kombi724Ankara için fikir:** Tam genişlik fotoğraflı hero + okunur kontrast.
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 41. Eskişehir Kombi Servis — Eskişehir

- **İnternet sitesi:** https://www.eskisehirkombiservis.com/
- **İncelenen sayfalar:** https://www.eskisehirkombiservis.com/, https://www.eskisehirkombiservis.com/kombi-bakimi.html, https://www.eskisehirkombiservis.com/iletisim.html
- **Tasarım ve hero:** Beyaz eşya marka logolu banner.
- **Renk paleti (yaklaşık):** `#ffffff`, `#3a393c`, `#fefefe`, `#c6c1c3`, `#f3f3f4` · Yazı tipi: Arial
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Ürün kolajı. (ana sayfada 24 görsel, 0 WebP/AVIF)
- **Menü:** —
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Eskişehir Kombi Servisi | Güçlü Teknik Kombi Servis”; meta açıklama var; H1: “Tüm Kombi Marka ve Modelleri Teknik Servisi”; şema: yapılandırılmış veri yok; ana sayfa ≈466 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.1 sn, 999 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** —
- **Zayıf yönler:** Beyaz eşya ve marka logoları.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 42. Es Kombi — Eskişehir

- **İnternet sitesi:** https://eskombi.com/
- **İncelenen sayfalar:** https://eskombi.com/, https://eskombi.com/eskisehir/hizmetler, https://eskombi.com/eskisehir/blog, https://eskombi.com/eskisehir/iletisim
- **Tasarım ve hero:** CSS yüklenmiyor; alttaki mavi gaz alevi fotoğrafı görünüyor.
- **Renk paleti (yaklaşık):** `#ffffff`, `#010207`, `#d0d1e3`, `#194994`, `#7a92c2` · Yazı tipi: Inter, Arial
- **Logo:** —
- **Görsel yaklaşımı:** Gaz alevi fotoğrafı. (ana sayfada 35 görsel, 3 WebP/AVIF)
- **Menü:** Anasayfa · Hakkımızda · Hizmetler · Eskişehir · Odunpazarı · Tepebaşı · Tepebaşı Alınca · Tepebaşı Aşağı Söğütönü · Tepebaşı Aşağıkartal
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi Blogu: Bakım, Arıza ve Tasarruf Rehberleri | Eskombi”
- **SEO yaklaşımı:** Title: “Eskişehir Kombi Servisi | Eskombi”; meta açıklama var; H1: “Eskişehir’in Güvenilir Kombi Servisi”; şema: LocalBusiness, PostalAddress; ana sayfa ≈1154 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 5.8 sn, 3333 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** —
- **Zayıf yönler:** Bozuk görünüm.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 1
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 43. Samtes Kombi — Samsun

- **İnternet sitesi:** https://samteskombi.com.tr/
- **İncelenen sayfalar:** https://samteskombi.com.tr/
- **Tasarım ve hero:** Samsun drone videolu hero, ortalanmış başlık.
- **Renk paleti (yaklaşık):** `#3a3a3a`, `#323232`, `#282524`, `#3d2d2e`, `#2b2e2e` · Yazı tipi: Open Sans, Roboto
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Şehir videosu. (ana sayfada 9 görsel, 0 WebP/AVIF)
- **Menü:** SAMSUN SAMTES KOMBİ · Ana Sayfa · Kurumsal · Çözüm · Uygulama · Hizmetler · Hemen Ara !
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada form (3 alan: register_names, register_email, register_ticket)
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Samsun Samtes Kombi, 0535 837 96 01, Aradığınız Çözüm Bizde, Samsun Kombi, Samsu”; meta açıklama var; H1: “Samsun Samtes Kombi”; şema: yapılandırılmış veri yok; ana sayfa ≈505 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.0 sn, 1933 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Yerellik vurgusu.
- **Zayıf yönler:** Ağır video, CTA zayıf.
- **Kombi724Ankara için fikir:** İlçe sayfalarında yerel şehir fotoğrafı (lisanslı).
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 44. Limit Kombi — Samsun

- **İnternet sitesi:** https://limitkombiservisi.com/
- **İncelenen sayfalar:** https://limitkombiservisi.com/, https://limitkombiservisi.com/hizmetlerimiz, https://limitkombiservisi.com/blog, https://limitkombiservisi.com/iletisim
- **Tasarım ve hero:** Beyaz, büyük ürün fotoğrafı + büyüteç, kırmızı CTA.
- **Renk paleti (yaklaşık):** `#f2f2f2`, `#ffffff`, `#d2ccc7`, `#f9f9f8`, `#5b413f` · Yazı tipi: Barlow
- **Logo:** Kırmızı alev logo.
- **Görsel yaklaşımı:** Temiz ürün fotoğrafı. (ana sayfada 68 görsel, 0 WebP/AVIF)
- **Menü:** info@limitkombiservisi.com · +90 545 919 47 40 · +90 535 305 40 27 · Anasayfa · Hizmetlerimiz · Kombi Bakımı · Kombi Yedek Parça Değişimi · Petek Tesisat Temizliği · Acil Kombi Servisi
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: , ANASAYFA HİZMETLERİMİZ HAKKIMIZDA BLOG İ, , , "Limit Kombi Servisi olarak Samsun'da ko, 
- **Servis kayıt sistemi:** Ana sayfada form (4 alan: text, email, text, Mesajınız)
- **Blog yapısı:** Var — örnek: “Gizlilik Politikası | Limit Kombi Tamir ve Bakım Servisi”
- **SEO yaklaşımı:** Title: “Limit Kombi Tamir ve Bakım Servisi | Samsun Kombi Servisi”; meta açıklama var; H1: yok; şema: yapılandırılmış veri yok; ana sayfa ≈831 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.7 sn, 5710 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Sade, ürün odaklı, ferah.
- **Zayıf yönler:** WhatsApp ikinci planda.
- **Kombi724Ankara için fikir:** Beyaz zemin + net ürün fotoğrafı.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 45. Trabzon Kombi Servisi — Trabzon

- **İnternet sitesi:** https://www.trabzonkombiservisi.com/
- **İncelenen sayfalar:** https://www.trabzonkombiservisi.com/, https://www.trabzonkombiservisi.com/hizmetler.html
- **Tasarım ve hero:** Mavi-turuncu degrade hero, iki CTA, rakam satırı.
- **Renk paleti (yaklaşık):** `#ffffff`, `#be654c`, `#8a6465`, `#626274`, `#32557a` · Yazı tipi: Poppins
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Görsel yok. (ana sayfada 0 görsel, 0 WebP/AVIF)
- **Menü:** Trabzon Kombi Servisi · Ana Sayfa · Hizmetlerimiz · Tüm Hizmetler · Hizmet Bölgeleri · Ortahisar · Akçaabat · Yomra · Arsin
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Trabzon Kombi Servisi | 7/24 Profesyonel Kombi Bakım, Tamir ve Montaj Hizmeti”; meta açıklama var; H1: “Trabzon'un En Güvenilir Kombi Servisi”; şema: LocalBusiness, PostalAddress, GeoCoordinates, OpeningHoursSpecification, AggregateRating, OfferCatalog; ana sayfa ≈423 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 3.5 sn, 19 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Net CTA’lar.
- **Zayıf yönler:** Degrade ve görselsizlik.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 46. Sakarya Kombi Servis — Sakarya

- **İnternet sitesi:** https://sakaryakombiservis.net/
- **İncelenen sayfalar:** https://sakaryakombiservis.net/, https://sakaryakombiservis.net/kombi-bakimi/, https://sakaryakombiservis.net/blog/, https://sakaryakombiservis.net/iletisim/
- **Tasarım ve hero:** Teknisyen fotoğrafı üzerine kırmızı katman, sağda “Servis kaydı oluşturun” formu.
- **Renk paleti (yaklaşık):** `#ffffff`, `#5b3f5c`, `#b66570`, `#6d5e79`, `#2c325a` · Yazı tipi: Roboto
- **Logo:** Mavi yazı logo.
- **Görsel yaklaşımı:** Teknisyen fotoğrafı. (ana sayfada 22 görsel, 0 WebP/AVIF)
- **Menü:** Anasayfa · Kurumsal · Hakkımızda · Ekibimiz · Hizmetlerimiz · Kombi Servisi · Kombi Bakımı · Kombi Arıza · Petek Temizleme
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada form (4 alan: Ad, konu, Telefon, Mesaj)
- **Blog yapısı:** Var — örnek: “Blog - Sakarya Kombi Servisi - 0530 850 82 12”
- **SEO yaklaşımı:** Title: “Sakarya Adapazarı Kombi Servisi Arıza ve Bakım - 0530 850 82 12”; meta açıklama var; H1: “Anasayfa”; şema: BreadcrumbList, ListItem, Organization, ImageObject, WebPage, WebSite; ana sayfa ≈359 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 7.6 sn, 1207 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Hero içinde form.
- **Zayıf yönler:** Kırmızı katman fotoğrafı bastırıyor.
- **Kombi724Ankara için fikir:** Hero yanında form kartı.
- **Genel izlenim (1–5):** 4
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 47. Manisa Kombi — Manisa

- **İnternet sitesi:** https://www.manisakombi.com.tr/
- **İncelenen sayfalar:** https://www.manisakombi.com.tr/, https://www.manisakombi.com.tr/kombi-bakim-hakkimizda.html, https://www.manisakombi.com.tr/iletisim.html
- **Tasarım ve hero:** Koyu fotoğraflı hero, kırmızı vurgulu başlık, kırmızı CTA.
- **Renk paleti (yaklaşık):** `#313132`, `#ffffff`, `#261e1b`, `#091125`, `#f6f7f7` · Yazı tipi: Raleway, Trebuchet MS
- **Logo:** Kırmızı-lacivert yazı logo.
- **Görsel yaklaşımı:** Koyu tonlu fotoğraf. (ana sayfada 7 görsel, 0 WebP/AVIF)
- **Menü:** Ana Sayfa · Hakkımızda · Bakım Hizmetlerimiz · Satış Hizmetlerimiz · Galeri · İletişim
- **İletişim:** telefon bağlantısı Yok, WhatsApp Yok, mobilde sabit alt öğe: , 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Bağlantı bulunamadı
- **SEO yaklaşımı:** Title: “Manisa Kombi Servisi - Manisa Kombi Bakım, Manisa Petek Bakım, Manisa Kombi Arız”; meta açıklama var; H1: “Manisa Kombi Bakımları”; şema: yapılandırılmış veri yok; ana sayfa ≈351 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 5.0 sn, 1524 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Net başlık, tek CTA.
- **Zayıf yönler:** WhatsApp görünmüyor.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 48. Hakan Teknik — Denizli

- **İnternet sitesi:** https://www.hakanteknik.com/
- **İncelenen sayfalar:** https://www.hakanteknik.com/, https://www.hakanteknik.com/denizli-petek-temizleme.asp, https://www.hakanteknik.com/bilgi_kombi_ariza_kodlari.asp, https://www.hakanteknik.com/iletisim.asp
- **Tasarım ve hero:** Fotoğraf karuseli, yeşil telefon ve WhatsApp randevu butonları.
- **Renk paleti (yaklaşık):** `#3c1f1c`, `#eeede3`, `#866c68`, `#050505`, `#fcfdfb` · Yazı tipi: Inter Tight
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Gerçek iş fotoğrafları. (ana sayfada 14 görsel, 0 WebP/AVIF)
- **Menü:** Ana Sayfa · Hizmetler · Petek Temizleme · Kombi Bakım & Servis · Tesisat Bakım & Servis · Beyaz Eşya Teknik Servis · Hakkımızda · Bilgi Bankası · Kombi Arıza Kodları
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Kombi Arıza Kodları”
- **SEO yaklaşımı:** Title: “Hakan Teknik | Denizli Kombi Bakım Tamir Servisi | Denizli Petek Temizleme”; meta açıklama var; H1: “KOMBİ TAMİRİKOMBİ BAKIM SERVİSİ”; şema: yapılandırılmış veri yok; ana sayfa ≈472 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 4.9 sn, 1834 KB; mobilde yatay taşma: 16 px
- **Güçlü yönler:** Gerçek iş fotoğrafları.
- **Zayıf yönler:** Karusel ağır, hiyerarşi zayıf.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 49. 3K Teknik Servis — Mersin

- **İnternet sitesi:** https://mersinkombiservis.com.tr/
- **İncelenen sayfalar:** https://mersinkombiservis.com.tr/, https://mersinkombiservis.com.tr/hizmetler, https://mersinkombiservis.com.tr/bilgi-bankasi, https://mersinkombiservis.com.tr/randevu
- **Tasarım ve hero:** Üstte “hemen servis talebi oluştur” bandı, karusel, randevu bağlantısı.
- **Renk paleti (yaklaşık):** `#ffffff`, `#38342e`, `#8b9b99`, `#746c5e`, `#c6c4be` · Yazı tipi: Poppins, Montserrat
- **Logo:** 3K logo.
- **Görsel yaklaşımı:** Stok. (ana sayfada 33 görsel, 0 WebP/AVIF)
- **Menü:** 0552 390 56 71 · Kurumsal · Hakkimizda · Misyonumuz · Vizyonumuz · Kalite Politikamız · Gizlilik politikası · HİZMETLER · Kombi Satış Hizmeti
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: yok
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Var — örnek: “Blog Title”
- **SEO yaklaşımı:** Title: “3K Teknik Servis”; meta açıklama var; H1: yok; şema: yapılandırılmış veri yok; ana sayfa ≈1054 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.2 sn, 11941 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** Randevu al bağlantısı.
- **Zayıf yönler:** Karışık klima/kombi.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 50. Tekirdağ Kombi — Tekirdağ

- **İnternet sitesi:** https://tekirdagkombi.com.tr/
- **İncelenen sayfalar:** https://tekirdagkombi.com.tr/, https://tekirdagkombi.com.tr/kategori/hizmetlerimiz/, https://tekirdagkombi.com.tr/kategori/blog/, https://tekirdagkombi.com.tr/iletisim/
- **Tasarım ve hero:** Mavi karusel, alt üç özellik kartı.
- **Renk paleti (yaklaşık):** `#fcfcfc`, `#39608f`, `#1f4473`, `#0d3160`, `#071633` · Yazı tipi: allotrope, Arial
- **Logo:** Yazı logo.
- **Görsel yaklaşımı:** Stok. (ana sayfada 105 görsel, 0 WebP/AVIF)
- **Menü:** Süleymanpaşa/TEKİRDAĞ · info@tekirdagkombi.com.tr · 0 531 884 17 37 · Anasayfa · Hizmetlerimiz · Tekirdağ Kombi Servisi · Tekirdağ Kombi Bakımı · Tekirdağ Petek Temizliği · Ürün Gruplarımız
- **İletişim:** telefon bağlantısı Var, WhatsApp Var, mobilde sabit alt öğe: Anasayfa Hizmetlerimiz Ürün Gruplarımız , 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok; WhatsApp ile talep
- **Blog yapısı:** Var — örnek: “Blog - Tekirdağ Kombi Servisi - Bakım - Arıza”
- **SEO yaklaşımı:** Title: “Tekirdağ Kombi Servisi - Bakım - Arıza - Tekirdağ kombi servisi olarak tüm cihaz”; meta açıklama var; H1: “Tekirdağ Kombi Servisi - Bakım - Arıza”; şema: Person, ImageObject, WebSite, SearchAction, CollectionPage; ana sayfa ≈619 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 6.4 sn, 798 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** İletişim bilgileri üstte.
- **Zayıf yönler:** Karusel, eski düzen.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 3
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

### 51. Aydın Kombi Servisi — Aydın

- **İnternet sitesi:** https://www.aydinkombiservisi.com/
- **İncelenen sayfalar:** https://www.aydinkombiservisi.com/, https://www.aydinkombiservisi.com/kopyas%C4%B1-ayd%C4%B1n-petek-temizli%C4%9Fi, https://www.aydinkombiservisi.com/blog, https://www.aydinkombiservisi.com/online-randevu-1
- **Tasarım ve hero:** Kırık görseller, ortalanmış başlık.
- **Renk paleti (yaklaşık):** `#ffffff`, `#e9e7e8`, `#b5b3b3`, `#f7f6f7` · Yazı tipi: Arial, arial
- **Logo:** Kırık.
- **Görsel yaklaşımı:** Kırık. (ana sayfada 8 görsel, 0 WebP/AVIF)
- **Menü:** Ana Sayfa · Faydalı Bilgiler · Hakkımızda · Hizmetler · Aydın Yerden Isıtma Temizliği · Aydın Petek Temizliği · Aydın Kombi Servisi · Aydın Kombi Bakımı · Online Randevu
- **İletişim:** telefon bağlantısı Var, WhatsApp Yok, mobilde sabit alt öğe: , 
- **Servis kayıt sistemi:** Ana sayfada servis formu yok
- **Blog yapısı:** Var — örnek: “Faydalı Bilgiler | Gündem Teknik Kombi Klima Servisi AYDIN”
- **SEO yaklaşımı:** Title: “Aydın Kombi Bakımı - Aydın Petek Temizliği - Aydın Arıza Tespiti & Çözümü”; meta açıklama var; H1: “Aydın Kombi Servisi Gündem Teknik olarak her marka ve model ”; şema: LocalBusiness, PostalAddress, WebSite; ana sayfa ≈571 kelime; sitemap: ? URL
- **Performans (tek ölçüm):** 1.0 sn, 388 KB; mobilde yatay taşma: 0 px
- **Güçlü yönler:** —
- **Zayıf yönler:** Bozuk görseller.
- **Kombi724Ankara için fikir:** —
- **Genel izlenim (1–5):** 2
- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.

## Erişilemeyen veya analiz edilemeyen siteler

Bu siteler iki ayrı denemede açılamadı ya da içerik göstermedi; incelenmiş gibi raporlanmadı.

| Firma | Şehir | Adres | Durum |
| --- | --- | --- | --- |
| Evrensel Kombi Servisi | İstanbul | https://www.evrenselkombiservisi.com/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://www.) |
| Erciyes Petek | İstanbul | https://erciyespetek.com/ | Barındırma hesabı askıya alınmış (503 DEPLOYMENT_PAUSED) |
| Kombine Teknik Servis | İstanbul | https://kombineteknikservis.com/ | 403 Forbidden (otomatik erişim engelli) |
| Kombi Teknik Servisi | Türkiye geneli | https://www.kombiteknikservisi.com/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://www.) |
| İzmir Kombi Bakım Servis | İzmir | https://izmirkombibakimservis.com.tr/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://izmi) |
| İzmir Kombi Servisi (org) | İzmir | https://izmirkombiservisi.org/ | Sayfa boş döndü / üst sunucu hatası |
| İzmir Kombi Bakımı | İzmir | https://www.izmirkombibakimi.com/ | Sayfa boş döndü |
| Antalya Kombi | Antalya | https://www.antalyakombi.com.tr/ | Sayfada “SATILIK SİTE” yazıyor; faaliyette değil |
| Antalya Kombi Servisçim | Antalya | https://antalyakombiserviscim.com.tr/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://anta) |
| Adana Kombi Servisi | Adana | https://www.adanakombiservisi.com.tr/ | 403 Forbidden (otomatik erişim engelli) |
| Gaziantep Kombici Servisi | Gaziantep | https://www.gaziantepkombiciservisi.com/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://www.) |
| Uzman Kombi Servisi | Kocaeli | https://www.uzmankombiservisi.com.tr/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://www.) |
| İzmit Kombi Tamir ve Bakımı | Kocaeli | https://www.izmitkombiservisi.com/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://www.) |
| Arda Kombi Servisi | Samsun | https://www.ardakombiservisi.com/ | Sayfa boş döndü |
| Expert Servis | Sakarya | https://expertservis.com.tr/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://expe) |
| Denizli Kombi Servis | Denizli | https://www.denizlikombiservis.com/ | 403 Forbidden (otomatik erişim engelli) |
| Merkez Mersin Servis | Mersin | https://merkezmersinservis.com/ | Üst sunucu hatası (upstream request failed) |
| Öz-Bal Teknik | Balıkesir | https://www.balikesirozteknik.com/ | Bağlantı kurulamadı (page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://www.) |

**Sonuç:** Hedeflenen 50 sitenin 51 tanesi analiz edilebildi.

## En başarılı 10 tasarım yaklaşımı

Ayrıntılı açıklama ve Kombi724Ankara’ya uyarlanışı için bkz. `research/tasarim-referanslari.md`.

1. Hero’da tek, güçlü başlık + telefon ve WhatsApp’ın eşit ağırlıkta sunulması (Kombi Servisi info.tr, OrjinalServis, Aktan).
2. Hero içinde ya da hemen altında 3–4 alanlı hızlı servis talep formu (DT Teknik, Sakarya Kombi Servis, İzmir Kombi Servisi gen.tr).
3. “Sorununuzu seçin” etkileşimi ile belirtiye göre yönlendirme (Kayahan Teknikel).
4. Hizmet sürecinin numaralı adımlarla anlatılması (Kombicim Ankara, Kombi Servis Antalya).
5. Mobilde ekranın altına sabitlenmiş Ara / WhatsApp / Servis çubuğu (Kombi Servis Antalya ve sitelerin %57’si).
6. Beyaz zemin + tek kurumsal renk + net ürün/iş fotoğrafı (Limit Kombi, Özteknik; üretici sitelerinden Bosch ve Vaillant).
7. Doğrulanabilir bilgilerle kısa güven şeridi (Kombi Servisi info.tr’nin rakam satırı; biz yalnızca doğrulanabilir rakamları kullanacağız).
8. Şeffaf bağımsızlık/marka bildirimi (Kombicim Ankara, Kombi Servis Antalya).
9. Hata kodu ve araç sayfaları ile bilgi merkezi (Kayahan Teknikel; üreticilerden Bosch’un kod bazlı sayfaları).
10. Mevsimsel kanca: “Kombiniz kışa hazır mı?” (Konya ATS Kombi).

