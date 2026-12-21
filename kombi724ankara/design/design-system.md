# Tasarım sistemi

Tek kaynak: `src/assets/css/` altındaki numaralı parçalar. `src/lib/css.mjs` (`readSiteCss()`) parçaları ad sırasıyla birleştirir; `node src/build.mjs` küçültüp `site.<özet>.css` olarak yayınlar. Paylaşım kartı üreticisi (`scripts/og-kartlari.mjs`) aynı birleşik CSS'i kullanır.

| Dosya | İçerik |
| --- | --- |
| `01-temel.css` | Yazı tipi, `:root` değişkenleri, sıfırlama, tipografi, yardımcılar (`.wrap`, `.sr-only`, `.temsili`) |
| `02-eylem.css` | Düğmeler, iletişim eylem kartları (`.eylem`), bağlantılar, çipler, rozetler, canlı nokta |
| `03-kabuk.css` | Üst bilgi, menü ve mega menüler, site araması, sayfa konumu, alt bilgi, mobil eylem çubuğu, çerez çubuğu |
| `04-bolum.css` | Bölüm ritmi, sayfa kapağı (`.phero`), içerik düzeni, metin (`.prose`), SSS, notlar, yan kart, kapanış bandı, süreç, saha kareleri, haritalar |
| `05-kart.css` | Hizmet, yazı, bilgi merkezi, marka, ilçe, model, iletişim, galeri kartları |
| `06-form.css` | Servis kaydı, iletişim ve teklif formları; mahalle arama ve dizini; hata kodu bölümü; hızlı talep; arıza bulucu |
| `07-ana.css` | Yalnızca ana sayfa: kapak, marka bandı, kombinin ön paneli (manometre ve ekran kodu), sahadan mozaik, bölgeler, rehber, SSS |
| `08-sayfa.css` | Bilgi merkezi, sözlük, soru-cevap, SSS merkezi, semt/ilçe, acil durum, nasıl çalışıyoruz, site haritası |
| `09-hareket.css` | Tek açılış hareketi, azaltılmış hareket, baskı stilleri |

Yeni parça eklenirse adı `NN-ad.css` biçiminde olur (iki rakam, küçük harf). İçerik güvenlik politikası satır içi `style=""` kabul etmez; JavaScript yalnızca `style.setProperty` ile CSS değişkeni yazar (ör. manometre `--bar`).

## 1. Tasarım ilkeleri

1. **Önce eylem:** Her sayfanın ilk ekranında “WhatsApp’tan Ara · Yaz” ve “Servis Kaydı Aç” yan yana görünür; mobilde alt sabit çubukta her zaman erişilebilir. `tel:` bağlantısı yoktur.
2. **Tek cesur unsur:** Ana sayfadaki “Kombinizin ön paneli ne gösteriyor?” bölümü: sürüklenebilir manometre ve ekran kodu girişi. Geri kalan her şey sakin ve düzenli.
3. **Bir ekranda tek turuncu dolgu:** Kor turuncusu (`--ember`) birincil eylem içindir. WhatsApp yeşili (`--wa`) yalnızca WhatsApp düğmelerinde kullanılır.
4. **Doğrulanabilirlik:** Uydurma sayı, puan, yorum, rozet gösterilmez; fiyat yazılmaz. Sayılar yalnızca gerçek sayımlardır (marka, model, mahalle, rehber).
5. **Başlıklar cümle düzeninde:** Büyük harf yalnızca ana sayfa H1 ve “7/24 KOMBİ SERVİS TALEBİ” başlığında. Başlık üstü etiket (eyebrow), tek kelimeyi renklendirme, süs numarası yoktur; numara yalnızca gerçek sırada (süreç adımları, harita lejantı).
6. **Erişilebilirlik:** WCAG 2.2 AA kontrastı, 44×44 px dokunma alanı, görünür odak halkası, klavye ile tam kullanım, `prefers-reduced-motion` desteği; metin en az 17 px, form alanı en az 16 px.

## 2. Değişkenler

### Renk

| Değişken | Değer | Kullanım | Kontrast |
| --- | --- | --- | --- |
| `--navy` | `#0B2545` | Başlık, koyu bant | Beyazla 15,4:1 |
| `--navy-2` / `--navy-3` | `#13315C` / `#1F4472` | Koyu bant kartı, bağlantı, üzerine gelme | |
| `--ink` | `#06162C` | Ön panel ve alt bilgi zemini | |
| `--ember` | `#E03400` | Birincil eylem zemini, simge | Beyaz yazı 4,5:1 |
| `--ember-strong` | `#BD2E0A` | Üzerine gelme, beyaz zeminde küçük vurgu metni | Beyazla 5,9:1 |
| `--ember-soft` | `#FDEBE3` | Simge kutusu, rozet zemini | |
| `--ember-on-navy` | `#FF7A45` | Lacivert üstünde vurgu | Lacivertle 5,9:1 |
| `--wa` / `--wa-strong` / `--wa-soft` | `#0E7A3E` / `#0A6332` / `#E5F3EA` | Yalnızca WhatsApp | Beyaz yazı 5,4:1 |
| `--paper` / `--porcelain` / `--mist` | `#FFF` / `#F2F5F8` / `#E5EBF1` | Zeminler (porselen: kombi gövdesinin soğuk beyazı) | |
| `--line` / `--line-strong` | `#D6DEE8` / `#B4C2D2` | Kenarlık, ayraç | |
| `--text` / `--muted` / `--steel` | `#13223A` / `#4B596E` / `#5A6B85` | Metin | Beyazla 15,9 / 7,1 / 5,4:1 |
| `--muted-on-navy` | `#C3CFE0` | Lacivert üstünde ikincil metin | |
| `--ok`, `--cold`, `--warn`, `--danger` (+ `-soft`) | | Durum: güvenli kontrol, bilgi, uyarı, tehlike | |

### Tipografi

Tek aile: **Archivo** (değişken; genişlik 100–125, kalınlık 400–800; Türkçe alt kümeler sitede barındırılır). Kişilik, genişlik ekseninden gelir.

| Değişken | Değer | Kullanım |
| --- | --- | --- |
| `--fs-hero` | `clamp(2.75rem, 1.2rem + 6vw, 6.25rem)` | Ana sayfa kapağı (`.kapak__baslik`, %112–125 genişlik, büyük harf) |
| `--fs-h1` | `clamp(2.125rem, 1.45rem + 2.6vw, 3.5rem)` | Alt sayfa H1 |
| `--fs-h2` | `clamp(1.75rem, 1.3rem + 1.6vw, 2.625rem)` | Bölüm başlığı |
| `--fs-h3` | `clamp(1.1875rem, 1.1rem + .35vw, 1.375rem)` | Kart başlığı |
| `--fs-body` / `--fs-s` / `--fs-xs` | 17 / 15 / 13 px | Metin |
| `--wide` / `--wider` | `112%` / `122%` | Başlık ve rakam genişliği |

Metin satır uzunluğu en fazla `68ch`.

### Ölçü ve yüzey

- Kap: `--wrap: 1200px`; kenar boşluğu en az 20 px (çentikli ekranlarda güvenli alan).
- Bölüm dikey boşluğu `--space` (`clamp(64px, …, 120px)`), sıkı bölüm `--space-s`. Art arda iki beyaz bölüm arasındaki boşluk tek kat olur.
- Köşe: `--radius-xs` 6, `--radius-s` 10 (alan, rozet), `--radius` 14 (kart), `--radius-l` 22 px (büyük panel, görsel).
- Gölge: `--shadow-1` (kart üzerine gelince), `--shadow-2` (açılır menü). Koyu bantta gölge yok.
- Üst bilgi `--header-h` 64 px (1100 px üstü 76), menü satırı `--nav-h` 48, mobil eylem çubuğu `--bar-h` 64 px.

## 3. Bileşenler

| Bileşen | Sınıf / işlev | Not |
| --- | --- | --- |
| Üst bilgi ve menü | `header()` | Logo, site araması, WhatsApp hattı (`.hline`), “Servis Kaydı Aç”; masaüstünde mega menüler, mobilde tam ekran panel. |
| Eylem kartları | `ikili()`, `formKart()`, `eylemSeti()`, `ctaTrio()` | WhatsApp (ara · yaz) + servis kaydı; numara görünür, dokununca wa.me açılır. |
| Düğme | `.btn` + `--ember`, `--navy`, `--wa`, `--outline`, `--light`; `--sm`, `--block` | Ekranda tek turuncu dolgu. |
| Ana sayfa kapağı | `.kapak` | Büyük harf H1, işletme sahibinin seçtiği vaat metni, iki eylem, temsilî fotoğraf, konum kartı, ilçe şeridi. |
| Marka bandı | `.markaband` | 12 marka logosu + “Tüm marka ve modellere hizmet veriyoruz”; logo, markanın model listesine gider. |
| Kombinin ön paneli | `onPanel()` (`src/templates/onpanel.mjs`) | Manometre (SVG + aralık kaydırıcısı, `--bar`), basınç aralıkları, ekran kodu formu (`.kodcta__form`), gaz kokusu uyarısı. |
| Hata kodu bölümü | `hataKoduBolumu()` | Marka ve markalar sayfalarında; kod + marka → servis kaydı. Kod sayfası yoktur. |
| Süreç | `processSteps()` | Numaralı 4 adım; telefonda numara solda. |
| Hizmet kartı | `.feature` | Temsilî fotoğraf, başlık, “Neler yapılır” listesi, iki bağlantı. |
| Bilgi kartı | `.kcard`, `.catcard` | Bilgi merkezi konu ve kategorileri. |
| İlçe kartı, harita | `districtGrid()`, `serviceAreaMap()` | Harita sınır verisi OpenStreetMap; numaralı lejant. |
| Mahalle arama ve dizini | `mahalleFinder()`, `mahalleDizini()` | Seçilen mahalle servis kaydı formuna yazılır. |
| Notlar | `.note--guvenli` (yeşil: kullanıcı yapabilir), `.note--tehlike` (kırmızı: yapmayın), `.note--bilgi` (mavi) | Bilgi merkezi, acil durum ve hizmet sayfalarında tutarlı. |
| İçindekiler | `.toc` | Uzun yazılarda başlıklardan otomatik. |
| SSS | `faqList()` | `<details>`; aynı sorular FAQPage şemasına girer. |
| Form | `serviceForm()` | Satır içi doğrulama, fotoğraf (en fazla 3 × 5 MB), KVKK onayı, “WhatsApp ile Gönder”. |
| Yazı kartı | `.post-card`, `.feat-post` | Kapak, kategori, başlık, özet, okuma süresi. |
| Sayfalama | `.pager` | Önceki/sonraki ve sayfa numaraları. |
| Yan kart | `sideCard()` | İçerik sayfalarında yapışkan servis talebi kartı. |
| Kapanış bandı | `finalCta()` | Lacivert bant, WhatsApp + servis kaydı. |
| Mobil eylem çubuğu | `actionBar()` | WhatsApp ara · yaz + Servis Kaydı Aç; güvenli alan boşluklu. |
| Yönetim paneli | `/yonetim/` | Ayrı, sade arayüz: liste, filtre, durum rozeti, ayrıntı çekmecesi. |

### Kurumsal sayfalar

- `/nasil-calisiyoruz/`: dört adım, ücretin nasıl belirlendiği, servis öncesi hazırlık, çalışma ilkeleri, SSS.
- `/acil-durum/`: gaz kokusu, karbon monoksit, su kaçağı, yanık kokusu. 187 ve 112 düz metindir, bağlantı değildir.
- `/site-haritasi/`: bütün bölümler; bölgeler ve semtler tam genişlikte.

### Durum rozetleri (yönetim paneli)

| Durum | Renk |
| --- | --- |
| Yeni | Turuncu |
| İletişime geçildi | Mavi |
| Randevu verildi | Lacivert |
| Tamamlandı | Yeşil |
| İptal | Gri |

## 4. Hareket

- Tek açılış hareketi: ana sayfa kapağı yüklenirken bir kez (`[data-giris]`, 0,55 sn).
- Kullanıcıya yanıt veren hareketler: bağlantılı kart 2 px kalkar, fotoğraf çerçevesinde %3 büyür, menü ve SSS açılır, manometre ibresi döner.
- Kaydırmaya bağlı görünme, sayaç, eğme (tilt), 3B sahne, otomatik kayan bant yoktur.
- `prefers-reduced-motion: reduce` durumunda bütün geçişler kapanır.

## 5. Görseller

- `img()` yardımcısı: AVIF + WebP `srcset`, `width/height` (yerleşim kayması yok), ilk ekran dışındakiler `loading="lazy"`.
- Yapay zekâ görselleri (`ai-*`, `foto-*`) her zaman “Temsilî görsel” notuyla gösterilir; yazı, logo veya marka içermez.
- Gerçek saha fotoğrafları (`saha-*`) yalnızca “Sahadan gerçek kareler” bölümlerinde ve `/sahadan-kareler/` sayfasında kullanılır.
- Alt metin, görselde ne olduğunu anlatır; anahtar kelime doldurulmaz. Tam kaynak listesi `/gorsel-kaynaklari/`.
