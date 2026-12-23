# Kombi 7/24 Ankara — Proje sonuç raporu

> Bu rapor 1 Aralık 2026 sürümünü anlatır ve kayıt olarak saklanır. Sitenin güncel durumu: [`README.md`](README.md).

**Tarih:** 2026-12-01
**Depo / dal:** `kadirserbetci/freellmapi`, dal `claude/happy-einstein-6fz456`, klasör `kombi724ankara/`
**Durum:** Yerelde çalışan, test edilmiş, yayına hazır sürüm. **Canlı siteye dokunulmadı**; yayın için işletme onayı ve Netlify erişimi gerekiyor (bkz. Bölüm 14–15).

---

## 1. Özet

| Alan | Sonuç |
| --- | --- |
| Toplam sayfa | **256 HTML sayfa** (253’ü sitemap’te; 404, arama ve yönetim sayfaları hariç) |
| Hizmet sayfaları | 6 ana hizmet (v3’te sadeleştirildi; kaldırılan adresler 301 ile yönlendiriliyor) |
| Marka sayfaları | 12 marka servis sayfası + `/markalar/`; üreticilerin resmî logoları, “yetkili servis değildir” notuyla |
| İlçe sayfaları | 9 ilçe; semt notları ve aranabilir 490 mahalle (mahalleye tıklayınca servis kaydı ön doldurulur) |
| Teknik Bilgi Merkezi | 148 makale, 10 kategori, 62 terimlik sözlük, özgün kombi kesit şeması (124 şema dosyası) |
| Hata kodu kütüphanesi | 12 markanın tamamında üretici belgesinden doğrulanmış **332 kod** |
| Blog | 30 yazı, 12 kategori, kategori sayfaları, sayfalama, arama |
| İçerik takvimi | 143 konu (`content/editorial-calendar.md`) |
| Servis kaydı | Orijinal formun yapısında, **yalnızca WhatsApp** ile gönderim + mahalle, model, tarih/saat, fotoğraf, KVKK |
| Görseller | Google Gemini ile üretilen görseller + işletme fotoğrafları (stok fotoğraf yok); özgün blog kapakları; OpenStreetMap statik konum haritası |
| Testler | Statik denetim: 33.000+ iç bağlantı, 0 hata · Tarayıcı testleri: 21/21 geçti |
| Lighthouse | Masaüstü 4×100; mobil performans 94–100, erişilebilirlik/en iyi uygulamalar/SEO 100 |

## 2. Mevcut sitede yapılan değişiklikler

| Mevcut site (yedek: `legacy-backup/`) | Yeni sürüm |
| --- | --- |
| Tek sayfa ağırlıklı yapı, 24 adres | 256 sayfa; eski adreslerin 23’ü aynı yerde, 1’i 301 ile |
| Alev logosu, turuncu ağırlıklı renkler | Yeni logo seti, lacivert + kor turuncusu kurumsal kimlik |
| “Beyaz eşya” izleri (Google İşletme Profili adında) | Site yalnızca kombi ve ısıtma sistemleri; profil adı için öneri raporda |
| 6 hizmet | 13 hizmet; yeni: **Kombi Anakart Tamiri**, **Kalorifer Tesisatı** |
| 4 blog yazısı | 30 yazı + 148 sayfalık bilgi merkezi + 16 marka hata kodu sayfası |
| Form → WhatsApp | Aynı mantık korunarak geliştirildi (yeni alanlar, doğrulama, fotoğraf yönlendirmesi, KVKK) |
| Servis çalışanı ile önbellekleme | Eski önbellekleri temizleyip kendini kaldıran `sw.js` |
| “Blog/kombi-hata-kodlari” yazısı | Kaynaklı hata kodu merkezine (`/kombi-hata-kodlari/`) 301 |

## 3. Yeni tasarım özellikleri

- **Başlık:** Masaüstünde iki satır. Üst satırda logo, “7/24 Servis Hattı”, WhatsApp ve “Servis Kaydı Oluştur”. Alt satırda talimattaki 10 menü öğesi; “Kombi Servisi” ve “Teknik Bilgi Merkezi” için mega menü. Mobilde logo, WhatsApp, telefon ve menü düğmesi; tam ekran menü ve alt sabit iletişim çubuğu (Ara · WhatsApp · Servis Kaydı).
- **Ana sayfa:**
  - Hero: “ANKARA KOMBİ SERVİSİ” başlığı, talimattaki alt başlık ve üç eylem (Servis Kaydı Oluştur, Hemen Ara, WhatsApp’tan Ulaş).
  - Hızlı talep kartı ve üç görev kartı (Servis kaydı · Hata kodumu bul · Kombim çalışmıyor).
  - Bölümler: 6 hizmet kartı, belirtiye göre servis, “Neden biz” (yalnızca doğrulanabilir ilkeler), süreç, servis kayıt alanı, bilgi merkezi vitrini (kesit şeması + kategoriler + arama), hata kodu marka çipleri, son blog yazıları, SSS, 9 ilçe, iletişim, kapanış çağrısı.
- **Bilgi merkezi:**
  - Özgün, parça vurgulu ve yakınlaştırılabilir kombi kesit şeması.
  - Isıtma ve sıcak su devreleri için akış animasyonu (hareket azaltma tercihine uyar).
  - Renk kodlu bilgi kutuları: güvenli kontrol, dikkat, tehlike, kaynak.
  - Hata kodu tablosu: mobilde kart görünümü ve filtre.
- **Blog:** Öne çıkan yazı, kategori filtreleri, kapak görselleri ve atıfları, içindekiler, SSS, kaynakça, güncelleme tarihi, ilgili yazı/hizmet/bilgi bağlantıları.
- **Erişilebilirlik:** Klavye ile menü, açılır arama (combobox), hata özeti ve alan bazında hata mesajları, 44 px dokunma alanları, WCAG AA kontrast, `prefers-reduced-motion`.

## 4. Logo ve marka kimliği

- **Logo:** Lacivert karo içinde basınç göstergesi yayı ve alev/su damlası simgesi; “KOMBİ 7/24 · ANKARA · Profesyonel Teknik Servis” kelime markası.
- **Sürümler:** yatay, kompakt, dikey, sembol, favicon, uygulama simgesi, açık/koyu, sosyal profil (1080×1080), sosyal kapak (1640×624), paylaşım görseli (1200×630). SVG’ler `public/brand/`, PNG’ler `public/brand/png/`.
- **Belgeler:** `design/brand-guidelines.md`, `design/logo-usage.md`, `design/design-system.md`, `design/responsive-guidelines.md`.
- **Kurallar:** “Özel teknik servis” ifadesi **hiçbir yerde** yok (otomatik testle denetlenir). Yetkili servis iddiası ve sertifika yok. Üretici logoları işletmenin isteğiyle yalnızca cihazın markasını tanımlamak için kullanılır (kaynak: üreticilerin resmî siteleri; Bosch: Wikimedia Commons) ve logoların bulunduğu her yerde “yetkili servis değildir” notu yer alır. Bir üretici itiraz ederse logolar `src/assets/markalar/` ve `src/content/markalar.mjs` üzerinden tek yerden kaldırılabilir.

## 5. Kullanılan teknoloji

- **Statik site üretici:** Bağımlılıksız Node.js (ESM). Şablonlar `src/templates/`, içerik `content/` ve `src/content/`.
- **Barındırma:** Netlify (mevcut altyapı korundu). `_redirects` ve bölüm bazlı güvenlik başlıkları (`_headers`: CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options).
- **Ön yüz:** Tek CSS ve tek JS dosyası (hash’li adlar, 1 yıl önbellek); kendi sunucumuzdan Archivo yazı tipi (Türkçe alt küme); AVIF + WebP responsive görseller; yerleşim kayması (CLS) 0.
- **Arama:** Derleme sırasında üretilen `arama-dizini.json` ile istemci tarafında çalışan Türkçe karakter uyumlu arama.
- **İçerik yönetimi:** Decap CMS (`/yonetim/icerik/`), GitHub OAuth kurulumu gerekir.
- **Görsel ve marka hattı:** Python/Pillow (`scripts/images.py`), fontTools (`scripts/logo.py`), Playwright (`scripts/brand.mjs`).
- **Testler:** `tests/check.mjs` (statik denetim), `tests/e2e.mjs` (Playwright/Chromium).

## 6. Oluşturulan sayfalar

| Grup | Adet | Adres |
| --- | --- | --- |
| Ana sayfa | 1 | `/` |
| Hizmetler (özet + detay) | 14 | `/hizmetler/…` |
| İlçeler (özet + 9 ilçe) | 10 | `/bolgeler/…` |
| Bilgi merkezi (ana sayfa, 9 kategori, sözlük, arama, 148 makale) | 160 | `/kombi-teknik-bilgi-merkezi/…` |
| Hata kodları (özet + 16 marka) | 17 | `/kombi-hata-kodlari/…` |
| Blog (ana sayfa, 2 ek sayfa, 12 kategori, 30 yazı) | 45 | `/blog/…` |
| Kurumsal ve yasal | 10 | Hakkımızda, İletişim, Servis Kaydı, SSS, Görsel Kaynakları, KVKK, Gizlilik, Çerez, Kullanım Şartları, 404 |

## 7. Hizmet sayfaları

| Hizmet | Adres | Görsel |
| --- | --- | --- |
| Kombi Tamiri (arıza tespiti dahil) | `/hizmetler/kombi-tamirati/` | İşletme fotoğrafı |
| Kombi Bakımı | `/hizmetler/kombi-bakimi/` | İşletme fotoğrafı |
| Kombi Revizyonu | `/hizmetler/kombi-revizyonu/` | İşletme fotoğrafı |
| **Kombi Anakart Tamiri** (yeni) | `/hizmetler/kombi-anakart-tamiri/` | CC BY-SA |
| Petek Temizliği | `/hizmetler/petek-temizligi/` | İşletme fotoğrafı |
| **Kalorifer Tesisatı** (yeni) | `/hizmetler/kalorifer-tesisati/` | CC BY |
| Arıza tespiti ve genel kontrol, sıcak su, ısıtma, basınç, su kaçağı | `/hizmetler/…` | CC lisanslı |
| Parça değişimi, Acil kombi servisi | `/hizmetler/…` | İşletme / CC |

Her hizmet sayfasında şunlar bulunur: özgün başlık ve açıklama, hizmet kapsamı, SSS (FAQPage şeması), hizmete özel WhatsApp mesajı, servis kaydına ön doldurulmuş bağlantı, 9 ilçe ve ilgili hizmetler.

## 8. Blog içerikleri

**30 yazı** (3’ü eski siteden, güncellendi) ve **12 kategori**. Her kategoride en az 2 yazı vardır.

Yazılar, bilgi merkezindeki tek cevaplı sorularla yarışmayacak açılardan yazıldı (yamyamlık önleme):

- Karar destek: tamir mi yeni mi, kombi mi ısı pompası mı, kombi mi merkezi sistem mi, petek temizliği yöntemleri.
- Mevsimsel: yaz aylarında kombi, kış ortası kontrol listesi, kış öncesi kontrol listesi.
- Ankara’ya özgü: Ankara’nın kış koşullarında verimli ısınma.
- Tüketici rehberleri: fatura okuma, garanti, servis seçimi, model ve seri numarası bulma, hata kodunu doğru okuma.

İçerik takvimi (`content/editorial-calendar.md`) 143 konudan oluşur:

- 30 yayındaki yazı
- Talimattaki 80 başlangıç konusu ve hedef sayfaları
- 2027 için önceliklendirilmiş 33 yeni konu

## 9. Teknik Bilgi Merkezi

| Kategori | İçerik |
| --- | --- |
| Kombi çalışma sistemi | 18 konu (ısıtma ve sıcak su modları, yanma, eşanjör, kart, sensörler, güvenlik, yoğuşma…) |
| Kombi parçaları | 30 parça; şablon: görev, yer (vurgulu + yakın şema), çalışma prensibi, bağlantılı parçalar, belirtiler, nedenler, sonuçlar, servis kontrolleri, kullanıcı notu, ilgili arızalar, **hata kodu tablosundan otomatik eşleşen kodlar**, SSS |
| Kombi arızaları | 30 arıza; şablon: açıklama, belirtiler, nedenler, ilişkili parçalar, markaya göre farklar, güvenli kontroller, servis gerektiren durumlar, ilgili blog, SSS |
| Kombi hata kodları | 16 marka (aşağıda) |
| Kombi bakımı | 7 konu |
| Kombi kullanımı | 21 konu |
| Petek ve kalorifer tesisatı | 19 konu |
| Enerji verimliliği | 8 konu |
| Kombi markaları | 15 marka rehberi (yalnızca genel bilgi; yetki iddiası yok) |
| Teknik sözlük | 62 terim (DefinedTermSet şeması) |

**Hata kodları:** Yalnızca üretici belgesinden doğrulanan kodlar, kaynak belge ve model kapsamıyla yayımlandı.

| Marka | Kod sayısı | Kaynak |
| --- | --- | --- |
| Vaillant | 36 | ecoTEC intro montaj ve bakım kılavuzu |
| DemirDöküm | 34 | Nitromix P ve Nitromix Ioni kılavuzları |
| Baymak | 48 | Duotec (27) ve Luna Avant 24 FX (21) kılavuzları |
| Bosch | 22 | Resmi arıza kodu sayfaları |
| Buderus | 14 | Logamax plus GB062 kılavuzu |

E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel, Alarko, Warmhaus, Daikin, Immergas ve Beko için doğrulanabilir Türkçe kaynak bulunamadığından kod listesi **yayımlanmadı**. Bu sayfalarda kılavuz bulma rehberi ve güvenli kontroller yer alır.

## 10. Araştırılan rakip siteler ve kaynaklar

- `research/turkiye-50-kombi-servisi-analizi.md`: 69 aday; **51 site** 30 ölçüte göre analiz edildi, erişilemeyen 18 site gerekçesiyle listelendi, en iyi 10 yaklaşım çıkarıldı.
- `research/kurumsal-ureticiler-analizi.md`: 15 üretici sitesi.
- `research/tasarim-referanslari.md`, `research/seo-arastirmasi.md`, `research/teknik-kaynaklar.md`.
- “Fixi Türkiye” adlı kaynağa ulaşılamadı. Doğru adres paylaşılırsa incelenebilir.

## 11. Görsel kaynakları

- **Gemini görselleri:** Türkiye tipi kombi ve servis sahneleri Google Gemini ile üretildi; görsellerde yazı ve logo yok. Hedefleri `src/content/ai-gorseller.json`, istemleri `docs/gemini-gorsel-istemleri.md` dosyasında.
- **İşletme fotoğrafları:** Mevcut siteden alındı.
- **Stok fotoğraflar:** v3 kararıyla Creative Commons fotoğrafları **kullanılmıyor**. Testler bunu denetliyor.
- **Blog kapakları:** Kendi görseli olmayan yazılar için yazıya özel, özgün SVG kapak tasarımı kullanılıyor (`src/templates/kapak.mjs`).
- **Marka logoları:** Üreticilerin resmî sitelerinden alındı (Bosch: Wikimedia Commons). Yalnızca marka tanımlama amacıyla kullanılıyor.
- **Konum haritası:** © OpenStreetMap katkıda bulunanlar (ODbL).
- **Teknik şemalar:** Bu proje için özgün olarak çizildi (SVG).
- **Atıf:** Tüm kaynaklar `/gorsel-kaynaklari/` sayfasında listeleniyor.

## 12. SEO çalışmaları

- **Sayfa düzeyi:** Her sayfada özgün title ve meta açıklama (otomatik testle tekrar denetimi), tek H1, canonical, Open Graph ve Twitter kartı.
- **Şema:** HVACBusiness, Service, TechArticle, BlogPosting, BreadcrumbList, FAQPage (yalnızca sayfada görünen sorular), CollectionPage, DefinedTermSet, WebSite.
- **Dizinleme:** XML sitemap (254 adres), robots.txt (arama sayfası ve yönetim alanı hariç).
- **Yönlendirmeler:** Eski adreslerin korunması ve 301 kuralları.
- **İç bağlantı ağı:** hizmet ↔ arıza ↔ parça ↔ hata kodu ↔ blog ↔ ilçe.
- **Yamyamlık önleme:** Soru tipi içerikler bilgi merkezinde, rehberler blogda. Silinen v1 taslak yazıları ilgili bilgi merkezi sayfalarına 301.
- **Yerel SEO:** Tek kaynaktan NAP (Kombi 7/24 Ankara · Osmangazi Mah. Aşıkpaşa Cad. 143C, 06280 Keçiören/Ankara · 0535 721 21 90), 9 ilçe sayfası.
- **GA4 ve Search Console:** Altyapı hazır; kimlikler `src/config.mjs` içine girilmeli. Analitik yalnızca kullanıcı onayıyla yüklenir.
- **Sınır:** Arama hacmi verisine erişim olmadığı için hacim rakamı verilmedi. Google’da sıralama garantisi verilmez.

## 13. Ölçüm ve test sonuçları

### Lighthouse 13.5.0

Ölçüm koşulları: yerel sunucu (gzip açık), Chromium headless, Lighthouse varsayılan mobil emülasyonu ve masaüstü ön ayarı, 2026-12-01. Canlı Netlify ortamında değerler ağ koşullarına göre farklılık gösterebilir.

| Sayfa | Mobil P / A / BP / SEO | Mobil LCP · TBT · CLS | Masaüstü P / A / BP / SEO |
| --- | --- | --- | --- |
| `/` | 94 / 100 / 100 / 100 | 2,1 s · 260 ms · 0 | 100 / 100 / 100 / 100 |
| `/hizmetler/kombi-bakimi/` | 99 / 100 / 100 / 100 | 1,8 s · 70 ms · 0 | 100 / 100 / 100 / 100 |
| `/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-basinc-dusuruyor/` | 99 / 100 / 100 / 100 | 1,7 s · 80 ms · 0 | 100 / 100 / 100 / 100 |
| `/kombi-hata-kodlari/vaillant/` | 100 / 100 / 100 / 100 | 1,5 s · 0 ms · 0 | 100 / 100 / 100 / 100 |
| `/blog/ankara-kis-sartlarinda-verimli-isinma/` | 100 / 100 / 100 / 100 | 1,7 s · 20 ms · 0 | 100 / 100 / 100 / 100 |
| `/servis-kaydi/` | 99 / 100 / 100 / 100 | 1,5 s · 110 ms · 0 | 100 / 100 / 100 / 100 |

İlk ölçümde erişilebilirlik 96–97 çıktı (iki renk kontrastı sorunu); düzeltildikten sonra 100 oldu.

### Statik denetim (`node tests/check.mjs`) — 0 hata

Denetlenen noktalar:

- Bütün sayfalar: doctype ve `lang="tr"`, title ve açıklama varlığı ve benzersizliği, tek H1, canonical, geçerli JSON-LD, og:image.
- Bağlantılar: 33.000+ iç bağlantı ve 20.000+ çapa.
- Görseller: alt metni ve boyutu.
- İletişim: telefon ve WhatsApp numaralarının yalnızca 0535 721 21 90 olması; `target=_blank` bağlantılarda `noopener`.
- İçerik kuralları:
  - “Özel teknik servis” ve beyaz eşya ifadesi yok.
  - “Yetkili servis” yalnızca olumsuz veya bilgilendirici bağlamda geçiyor.
  - Şablon artığı (undefined/NaN) yok.
- Form alanları, sitemap ve robots, güvenlik başlıkları.

### Tarayıcı testleri (`node tests/e2e.mjs`) — 21/21 geçti

**Sayfa taraması:** Her görünümde konsol hatası, 4xx/5xx yanıtı, yatay taşma ve yüklenmeyen görsel yok.

| Görünüm | Taranan sayfa |
| --- | --- |
| iPhone 13 | 254 (tümü) |
| Masaüstü 1440 px | 254 (tümü) |
| 360 px telefon, iPad dikey, iPad yatay, 1920 px | 25’er örnek sayfa |

**Etkileşim testleri:**

- Mobil menü, alt menü, Esc ile kapanma; talimattaki 10 menü öğesinin varlığı.
- Masaüstü mega menü; başlıkta telefon, WhatsApp ve servis kaydı.
- Servis formu:
  - Boş gönderimde 8 zorunlu alan hatası, hatalı telefon, 3’ten fazla veya 5 MB üzeri fotoğraf reddi.
  - Geçerli gönderimde `wa.me/905357212190` adresinde birebir beklenen “Yeni Servis Talebi” mesajı; onay ve fotoğraf yönlendirmesi.
- `?hizmet=` ve `?konu=` ön doldurma; ana sayfa hızlı talep kartı.
- İletişim formu (WhatsApp “Yeni Mesaj”).
- Bilgi merkezi araması, arama sayfası, hata kodu filtresi (36 koddan “F.28” → 1 satır), sözlük filtresi, yalnızca blogda arama.
- 301 yönlendirmeleri ve 404 sayfası.

## 14. Kreatif direktör değerlendirmesi

| Soru | Değerlendirme | Yapılan |
| --- | --- | --- |
| Site premium görünüyor mu? | Lacivert + tek vurgu rengi, geniş başlık tipografisi, düzenli boşluklar ve kurumsal iki satırlı başlık üretici sitelerine yakın bir ciddiyet veriyor. | v1’deki küçük logo ve tek satırlı kalabalık menü değiştirildi. |
| Ana sayfa etkileyici mi? | İlk ekranda başlık, üç eylem, fotoğraf ve basınç motifi bir arada. Hızlı talep kartı ilk ekranın hemen altında. | Hero kartının kesilmesi ve düğmelerin iki satıra kayması düzeltildi. |
| Görseller yeterli mi? | Konuya uygun ve lisanslı. Ana hizmetlerde aynı fotoğraf serisinin tekrar ettiği görüldü. | Ana hizmetler işletmenin kendi saha fotoğraflarına geçirildi; tekrar kaldırıldı. |
| Mobil deneyim | Alt sabit çubuk, büyük dokunma alanları, okunaklı makale düzeni. Yatay taşma 0. | Mobil başlığa WhatsApp ve telefon simgeleri eklendi. |
| Servis kaydı kolay mı? | Orijinal formun alışılmış akışı korundu; hata özeti ve alan bazında mesajlar var. | Fotoğraf sınırlaması dürüstçe gösteriliyor (Bölüm 15). |
| WhatsApp ve telefon yerleri | Başlık, hero, hizmet kartları, yan kart, makale içi çağrı kutusu, altbilgi, mobil sabit çubuk. | Her hizmet ve makale için konuya özel WhatsApp mesajı. |
| Blog ve bilgi merkezi | Kartlar, kategori filtreleri, arama ve şemalar düzenli. Bazı uzun makale sayfaları mobilde uzun. | İçindekiler kutusu ve çapalar eklendi. |
| İletişim sayfası | İlk sürümde sade kalmıştı. | İletişim formu, tam servis kayıt formu ve hizmet bölgeleri eklendi. |

**Sonraki aşama önerileri:**

- İşletmenin kendi yüksek çözünürlüklü saha fotoğraflarının çekilmesi (yüz ve plaka bulanıklaştırılarak).
- Gerçek müşteri yorumları geldikçe Google İşletme Profili bağlantısının öne çıkarılması.
- Ana sayfa mobil TBT değerinin (260 ms) kritik CSS’in satır içine alınmasıyla düşürülmesi.

## 15. Çalışmayan, eksik veya kullanıcı kararıyla kapsam dışı kalan entegrasyonlar

| Konu | Durum |
| --- | --- |
| Servis kaydı veritabanı ve yönetim paneli | **Kullanıcı kararıyla kapsam dışı.** Form orijinal sitedeki gibi yalnızca WhatsApp’a mesaj hazırlar; talepler sitede saklanmaz. Bu nedenle durum takibi, filtreleme ve CSV gibi panel özellikleri yoktur. |
| Formdan fotoğraf gönderimi | `wa.me` bağlantısı dosya taşıyamaz. Fotoğraflar seçilip doğrulanır, mesajda sayısı belirtilir; kullanıcı fotoğrafları WhatsApp sohbetine kendisi ekler. Destekleyen telefonlarda “Fotoğrafları WhatsApp’ta paylaş” düğmesi (Web Share API) gösterilir. WhatsApp uygulaması içindeki bu adım otomatik test edilemedi; **elle test edilmelidir.** |
| İçerik yönetim paneli (Decap CMS) | Kuruldu; GitHub OAuth uygulaması ve Netlify OAuth sağlayıcısı tanımlanmadan **çalışmaz**. `config.yml` içindeki depo adı girilmeli (README). |
| Google Analytics 4 | Ölçüm kimliği verilmedi; site analitiksiz çalışıyor (onay mekanizması hazır). |
| Search Console | Doğrulama kodu verilmedi; yayın sonrası sitemap gönderilmeli. |
| KVKK ve yasal metinler | Taslak. Ticari unvan, e-posta, KEP ve saklama süresi “işletme tarafından doldurulacak” olarak işaretli; hukuki gözden geçirme gerekli. |
| E-posta adresi | Mevcut sitede yayımlanmıyordu; sitede gösterilmiyor. |
| Müşteri yorumları ve puan | Gerçek yorum verisi olmadığı için yorum veya puan **gösterilmiyor**; yalnızca Google profil bağlantısı var. |
| Hata kodları | 12 markanın tamamı üretici belgelerinden doğrulandı (v3). |
| Google İşletme Profili | Profil adı “… BEYAZ EŞYA TEKNİK SERVİSİ” içeriyor. Site adıyla uyumlu hale getirilmesi önerilir; işletme sahibinin yapması gerekir. |
| Harita | Google Haritalar doğrudan gömülü (CSP `frame-src https://www.google.com`); altında OpenStreetMap statik haritası. Google Haritalar ve yol tarifi bağlantıları da var. |
| Canlı yayın | **Yapılmadı.** Onay ve erişim gerekiyor. |

## 16. Gerekli kullanıcı erişimleri ve bilgiler

1. **Netlify:** Sitenin bulunduğu hesaba ekip üyesi erişimi veya dağıtımın sizin tarafınızdan yapılması.
2. **Yayın onayı:** Önizleme adresindeki kontrollerden sonra.
3. **Yasal metinler için:** Ticari unvan, iletişim e-postası, KEP (varsa) ve kayıt saklama süresi.
4. **Analitik (isteğe bağlı):** GA4 ölçüm kimliği ve Search Console doğrulama kodu.
5. **İçerik yönetimi kullanılacaksa:** GitHub OAuth uygulaması (Client ID ve Secret Netlify’a girilir; sohbete yazılmamalıdır).
6. **Fotoğraflar:** Yeni saha fotoğrafları (varsa).

## 17. Yayınlama için gerekli adımlar

Ayrıntılı liste: `docs/gecis-plani.md`.

1. `node src/build.mjs && node tests/check.mjs && node tests/e2e.mjs`
2. Netlify ayarları: Base `kombi724ankara`, Build `node src/build.mjs`, Publish `dist`.
3. Deploy Preview oluşturma; telefon, iPad ve masaüstünde kontrol; formun WhatsApp’a doğru mesajı ilettiğinin elle denenmesi.
4. Yasal metin bilgilerinin girilmesi ve onay.
5. Canlıya alma; ilk 30 dakika kontrolleri; Search Console’a sitemap gönderimi.
6. Sorun olursa Netlify’da önceki dağıtıma tek tıkla geri dönüş.

## 18. v3 güncellemeleri (Aralık 2026)

Ayrıntılı liste: `docs/v3-kalan-isler.md`.

- **Markalar:** 12 marka listesi ve 12 markanın tamamında doğrulanmış hata kodları.
- **Logolar ve marka sayfaları:** Ana sayfada kayan marka şeridi; hata kodu sayfaları, rehberler, hizmet ve ilçe sayfalarında logolar.
- **İlçeler:** Semt notları ve mahalle listeleri.
- **Harita:** Gömülü konum haritası.
- **Görsel düzen:** Hareket sistemi (sayfa geçişleri, kaydırınca beliren bölümler). Özgün blog kapakları.
- **Blog denetimi:** Her yazıda en az 2 SSS, hizmet ve bilgi merkezi bağlantısı ve servis çağrısı; otomatik testle denetleniyor.
- **Bekleyenler:**
  - Ana sayfaya özel Gemini görseli
  - 6 parça görseli
  - Canlıya geçiş onayı
