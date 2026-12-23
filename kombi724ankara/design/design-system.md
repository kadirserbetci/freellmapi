# Tasarım sistemi

Renk, yazı ve ölçü değişkenleri `src/assets/css/site.css` (`:root`) dosyasındadır. Renkler, yazı tipi ve bileşen stilleri orijinal siteden gelir; bu sürüm onları 3D ile geliştirir.

## 1. İlkeler

1. **Zemin beyazdır.** Porselen (`--porcelain`) yalnız kart içinde, lacivert yalnız ana ekranda, sayfanın içine oturan yuvarlak köşeli panolarda, üst şeritte ve alt bilgide kullanılır.
2. **Önce eylem.** Servis kaydı, telefon ve WhatsApp her sayfanın başında ve sonunda vardır; telefonda alt çubuk hep ekrandadır.
3. **Cesaret tek yerde.** Gerçek geometrili 3D kombi. Çevresindeki her şey sakin durur.
4. **Yalnız doğru bilgi.** Uydurma puan, yorum, sayı, sertifika, yetki ya da fiyat yazılmaz.
5. **Herkes kullanabilir.** WCAG 2.2 AA kontrastı, en az 44 px dokunma alanı, görünür odak, tam klavye kullanımı, “hareketi azalt” desteği. 3D’nin anlattığı her şey yazıyla da vardır.

## 2. Değişkenler

### Renk

| Değişken | Değer | Kullanım |
| --- | --- | --- |
| `--ink`, `--ink-2`, `--ink-3` | `#0b2545`, `#13315c`, `#1f4472` | Başlıklar, lacivert panolar, üst şerit |
| `--gece` | `#071a31` | Alt bilgi |
| `--ember` | `#e03400` | Servis kaydı düğmesi, simge, vurgu (beyaz yazı 4,5:1) |
| `--ember-strong` | `#bd2e0a` | Üzerine gelince; beyaz zeminde küçük vurgu metni (5,9:1) |
| `--ember-on-dark` | `#ff7a45` | Lacivert zeminde vurgu metni (5,9:1) |
| `--wa` | `#0e7a3e` | Yalnız WhatsApp (beyaz yazı 5,4:1) |
| `--porcelain`, `--mist` | `#f3f6f9`, `#e6ecf2` | Kart içi yüzey |
| `--line`, `--alan-cizgi` | `#d5dde7`, `#7c8ba1` | Kart kenarı; form alanı kenarı (3,5:1) |
| `--text`, `--muted`, `--steel` | `#13223a`, `#4d5b70`, `#5a6b85` | Metin |

**Eylem renkleri sabittir:** servis kaydı turuncu, WhatsApp yeşil, telefon lacivert (lacivert zeminde beyaz). Telefondaki alt çubukta ARA turuncu, WHATSAPP yeşildir.

### Yazı

**Archivo** (değişken genişlik, kendi sunucumuzdan). Başlık ve düğmeler geniş ve büyük harflidir; metin normal genişliktedir.

| Değişken | Değer | Kullanım |
| --- | --- | --- |
| `--fs-hero` | `clamp(2.3rem, 1.15rem + 4.3vw, 4.5rem)` | Ana sayfa H1 |
| `--fs-h1` | `clamp(2rem, 1.45rem + 2.2vw, 3.1rem)` | İç sayfa H1 |
| `--fs-ed` | `clamp(1.6rem, 1.2rem + 1.75vw, 2.6rem)` | Ana sayfa bölüm başlığı |
| `--fs-h2`, `--fs-h3` | `clamp(1.6rem, 1.3rem + 1.2vw, 2.25rem)`, `1.2rem` | İç sayfa bölüm ve kart başlığı |
| `--fs-body`, `--fs-small`, `--fs-xs` | 17, 15, 13 px | Metin |

Büyük harfe çevirme CSS ile yapılır (`lang="tr"` sayesinde i → İ doğru çıkar). Metin satırı en çok 68 karakterdir.

### Ölçü

Kap `--wrap` 1200 px; lacivert panolar 40 px daha geniştir. Bölüm arası `--bosluk`: `clamp(48px, 7.4vw, 104px)`. Köşeler: alan 10, kart 14, büyük pano 20–26 px. Gölgeler lacivert tonludur (`--shadow-1`, `--shadow-2`, `--govde-golge`).

## 3. Stil dosyaları

| Dosya | İçerik | Yüklendiği yer |
| --- | --- | --- |
| `site.css` | Değişkenler, temel öğeler, düğmeler, ortak bileşenler | Bütün sayfalar (tek pakette) |
| `kabuk.css` | Üst menü, telefon menüsü, alt çubuk, alt bilgi | ″ |
| `form.css` | Servis formu ve adımları | ″ |
| `uc.css` | 3D panolar, işaret noktaları, sayfa geçişi | ″ |
| `bolumler.css` | Hizmet kartları, marka ızgarası, hata kodu ekranı, süreç, SSS, kapanış panosu | ″ |
| `ic.css` | İç sayfa üst bölümleri ve düzenleri | ″ |
| `sistem.css` | “Isı Nasıl Üretilir, Nasıl Dağıtılır?” bölümü | Ana sayfa ve bu bölümü gösteren bilgi merkezi sayfaları (`page({ extraCss: ['sistem'] })`) |
| `ana.css` | Ana ekran ve ana sayfaya özel bölümler | Yalnız ana sayfa |
| `kb.css` | Teknik Bilgi Merkezi: 3D parça haritası, su yolu görselleri, konu kartları, makale düzeni | `/kombi-teknik-bilgi-merkezi/` altındaki bütün sayfalar (`layout.mjs` kendiliğinden ekler) |

Sınırlar (gzip): ortak paket 34 KB, ana sayfa eki 16 KB, bilgi merkezi eki 6 KB. `tests/check.mjs` denetler; yalnız bir ek dosyada tanımlı sınıf o dosyayı yüklemeyen bir sayfada kullanılırsa da uyarır (kuralı ortak dosyalara taşıyın). Artan kuralları `node scripts/css-temizle.mjs` bulur.

CSP satır içi stil ve betiğe izin vermez: şablonda `style="…"` yazılmaz.

## 4. Bileşenler

| Bileşen | Kaynak | Not |
| --- | --- | --- |
| Düğme | `.btn` + `--ember`, `--ink`, `--wa`, `--outline` | Bağlantı ve düğmelerin sonuna ok işareti konmaz |
| Eylem kartı | `araKart`, `yazKart`, `formKart`, `gonderKart` (`components.mjs`) | Simge, eylem, kısa açıklama |
| İç sayfa üst bölümü | `pageHero()` (`ic.mjs`) | `boy: buyuk` hizmet, marka, bölge; `sade` okuma sayfaları |
| Kapanış panosu | `finalCta()` (`ic.mjs`) | Bütün sayfalarda aynı: üç yol ve gece ışığında servis aracı |
| Hizmet kartı | `hizmetKart()` (`ic.mjs`) | 3D çizim, kısa açıklama |
| 3D pano | `anatomiBolumu()`, `sistemBolumu()` (`uc-boyut.mjs`) | Bkz. `design/uc-boyut.md` |
| Servis formu | `serviceForm()` (`components.mjs`) + `adimlar.js` | Dört adım; adım betiği yüklenmezse tek uzun form olarak çalışır |
| Parça listesi | `parcaListesi()` (`kb.mjs`) | Küçük 3D görsel ve ad; arıza, parça ve çalışma prensibi sayfalarında |
| Marka seçici | `modelHubPage()` (`modeller.mjs`) | Modeller sayfasında önce marka, sonra model |
| Süreç | `processSteps()` | Dört 3D çizim, bağlayan çizgi kaydırdıkça uzar |
| Hata kodu ekranı | `hataKoduBolumu()` (`markalar.mjs`) | Kod ve marka servis kaydına taşınır; teşhis yazılmaz |
| Üç kontrol | `selfCheck()` | 3D manometre |
| SSS | `faqList()` | `<details>`; aynı sorular FAQPage şemasına girer |
| Alt çubuk | `actionBar()` | ARA ve WHATSAPP; 1100 px altında |

## 5. Hareket

- Hareket bir şeyi anlatır: kapağın açılması, parçanın öne gelmesi, suyun yolu, adımın değişmesi, aracın gelmesi.
- Kaydırma ele geçirilmez, uzun sabitlenmiş bölüm yoktur, içerik animasyonu beklemez.
- Süre 150–600 ms (`--ease-out`). Sürekli dönen animasyon yalnız ana ekrandadır ve `transform`/`opacity` kullanır.
- `prefers-reduced-motion: reduce` açıksa hepsi durur.

## 6. Görseller

- `img()` / `picture()`: AVIF + WebP, `srcset`, `width` ve `height` (yerleşim kaymaz); ilk ekran dışındakiler `loading="lazy"`.
- Gerçek saha fotoğrafları (`saha-*`) yalnız “Sahadan gerçek kareler” bölümlerindedir. Yapay zekâ görselleri “Temsilî görsel” notu taşır. Tam liste: `/gorsel-kaynaklari/`.
- Alt metin görselde ne olduğunu anlatır; süs görsellerinde boş bırakılır.
