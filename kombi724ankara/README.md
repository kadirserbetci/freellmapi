# Kombi 7/24 Ankara internet sitesi

kombi724ankara.com'un kaynak kodu: bağımlılıksız Node.js (18+) ile üretilen statik site. `npm install` gerekmez.

- **441 sayfa:** ana sayfa, 6 hizmet, 12 marka, 9 ilçe ve 59 semt, 269 içerikli Kombi Teknik Bilgi Merkezi, 40 blog yazısı, model listesi, fiyat teklifi, servis kaydı ve kurumsal sayfalar.
- **3D:** ana ekranda canlı kombi, parçalarına ayrılan kombi modeli, çalışan ısıtma sistemi ve tek tek modellenmiş parçalar. WebGL olmayan cihazda aynı görünümün hazır çizimi kalır. Ayrıntı: [`design/uc-boyut.md`](design/uc-boyut.md).
- **Servis formu** yalnız WhatsApp mesajı hazırlar; hiçbir veri sunucuya gönderilmez ve saklanmaz.
- **Adresler korunur.** Canlı sitedeki sayfaların hepsi aynı adrestedir; eski adresler `dist/_redirects` ile yönlenir.

## Klasörler

```
src/config.mjs        İşletme bilgileri: telefon, adres, saatler, GA4 / Search Console kimlikleri, KVKK bilgileri
src/content/          Hizmetler, ilçeler, semtler, markalar, belirtiler, SSS, 3D parça metinleri (uc-parcalar.mjs)
src/templates/        Sayfa şablonları (aşağıdaki tablo)
src/assets/           CSS, JS, yazı tipi (Archivo), görseller (AVIF/WebP), 3D model (3d/kombi.bin)
src/js/3d/            Canlı 3D'nin kaynağı; scripts/3d/paketle.mjs ile src/assets/js/uc.js olur
content/              Bilgi merkezi ve model içerikleri, blog yazıları (blog/*.md), seo.json
design/               Tasarım sistemi, 3D rehberi, marka kılavuzu, logo ve duyarlı tasarım kuralları
scripts/              Görsel ve logo üretimi, yerel sunucu; 3d/ altında Blender betikleri
tests/                check.mjs (statik denetim) ve e2e.mjs (tarayıcı testleri)
dist/                 Yayına hazır site (Netlify'ın yayın klasörü)
```

| Şablon | Sayfa |
| --- | --- |
| `anasayfa.mjs`, `anaekran.mjs`, `anabolum.mjs` | Ana sayfa |
| `layout.mjs`, `components.mjs`, `ic.mjs` | Sayfa kabuğu, ortak bileşenler, iç sayfa üst bölümleri ve kapanış panosu |
| `pages.mjs`, `hesaplayici.mjs` | Hizmet, bölge, iletişim, servis kaydı, fiyat teklifi, SSS, kurumsal ve yasal sayfalar |
| `markalar.mjs`, `modeller.mjs`, `semt.mjs` | Marka, model ve semt sayfaları |
| `kb.mjs`, `yerler.mjs`, `sihirbaz.mjs` | Bilgi merkezi, 3D parça haritaları, arıza bulucu |
| `blog.mjs`, `yazi-gorseli.mjs` | Blog ve yazıların 3D görselleri |
| `uc-boyut.mjs` | Canlı 3D bölümleri: parçalar ve ısıtma sistemi |

## Komutlar

```bash
node src/build.mjs                          # dist/ klasörünü üretir
node scripts/serve.mjs 8888                 # canlıdakine benzer yerel sunucu (yönlendirme, CSP, gzip): http://localhost:8888
node tests/check.mjs                        # bağlantılar, SEO, şema, iletişim numaraları, içerik kuralları, dosya boyutu sınırları
node tests/e2e.mjs                          # tarayıcı testleri (Playwright), hepsi
node tests/e2e.mjs --yalniz=form,uc         # yalnız bu gruplar: sayfa, menu, form, akis, arama, uc, gecis, temel, yon
node tests/e2e.mjs --yalniz=sayfa --parca=1/2   # sayfa taramasının bir bölümü
node scripts/css-temizle.mjs                # kullanılmayan CSS kurallarını listeler (--yaz: siler)
node scripts/og-kartlari.mjs                # paylaşım kartları; yeni marka, ilçe ya da blog yazısı eklenince
python3 scripts/images.py                   # fotoğrafları kırpar, AVIF/WebP üretir (Pillow)
python3 scripts/logo.py && node scripts/brand.mjs   # logo SVG'leri, favicon ve paylaşım görselleri
```

3D görsel ve model komutları [`design/uc-boyut.md`](design/uc-boyut.md) dosyasındadır.

**Boyut sınırları** (gzip, `check.mjs` denetler): ortak CSS 34 KB, ana sayfaya özel CSS 16 KB, açılış betikleri 34 KB, sonradan yüklenen 3D motoru 160 KB, ana sayfa HTML'i 58 KB.

## İçerik ekleme

- **Blog yazısı:** `content/blog/` klasörüne ön bilgili bir `.md` dosyası ekleyin (title, seoTitle, description, date, updated, category, cover, coverAlt, services, kb, related, sources, featured). Sorular için `## Sık sorulan sorular` başlığı altında `### Soru` ve cevap paragrafı yazın; SSS bileşeni ve FAQPage şeması kendiliğinden oluşur. Fotoğrafı olmayan yazıya `src/templates/yazi-gorseli.mjs` içinde bir 3D görsel atanır.
- **Bilgi merkezi:** ilgili `content/*.mjs` dosyasına yeni nesne eklemek yeterlidir; adres, menü, arama dizini, sitemap ve şema kendiliğinden güncellenir. Parça ve çalışma prensibi sayfalarının 3D görselleri `src/content/uc-parcalar.mjs` içinde eşleşir. Yazıya `harita: true` eklenince `parts` listesindeki parçalar kombinin üstünde numaralı gösterilir; arıza ve parça sayfalarında harita kendiliğinden çıkar. Yeni parça ayrıca `content/kombi-parcalari.mjs` içindeki `parcaGruplari` listesine kısa göreviyle yazılır; unutulursa derleme durur ve adını söyler.
- **Marka ve model:** markalar `src/content/markalar.mjs`, modeller `content/modeller.mjs`. Logolar `src/assets/markalar/` altındadır; marka adları yalnız cihazı tanımlar, yetkili servis izlenimi verilmez.
- **İlçe, semt, mahalle:** `districts.mjs`, `semtler.mjs`, `semt-sayfalari*.mjs`, `mahalleler.mjs` (`src/content/`). Bağlantılar formu `?ilce=…&mahalle=…&marka=…&model=…&kod=…` ile dolu açar.
- **Hata kodu:** sitede kod listesi yoktur (işletme sahibinin kararı). Ana sayfa ve marka sayfalarındaki kod alanı, kodu ve markayı servis kaydına taşır.
- **Fotoğraf:** gerçek saha fotoğrafları (`saha-*`) yalnız saha bölümlerinde ve `/sahadan-kareler/` sayfasındadır. Diğer görseller “Temsilî görsel” notu taşır.

### Yapay zekâ fotoğrafları

`scripts/foto-uret.mjs` (`content/foto-plani.mjs`) ve `scripts/gorsel-uret.mjs` (`content/gorsel-plani.json`) fotoğraf üretir. Kullanılacak servis ve anahtar ortam değişkeniyle verilir; anahtar depoya ya da sohbete yazılmaz.

### İçerik yönetim paneli (Decap CMS)

`/yonetim/icerik/` adresi blog yazılarını ve hizmet sayfalarının SEO alanlarını (`content/seo.json`) düzenler. Çalışması için bir kez kurulum gerekir:

1. GitHub'da bir OAuth uygulaması oluşturun (Callback URL: `https://api.netlify.com/auth/done`).
2. Netlify → Site → Access & security → OAuth → Install provider → GitHub adımında istemci kimliğini ve gizli anahtarı girin.
3. `src/build.mjs` içinde üretilen `config.yml`'deki `repo: KULLANICI/DEPO` satırını kendi deponuzla değiştirin.

## Önizleme

```bash
node src/build.mjs --preview                        # preview/: göreli bağlantılı, örnek sayfalardan oluşan kopya
node src/build.mjs --preview --sayfalar=/,/servis-kaydi/   # yalnız bu sayfalar
node src/build.mjs                                  # ardından dist/ yeniden üretilir
```

Önizleme, Claude'da özel sayfa olarak açılır. Sol kenardaki **Önizleme paneli** düğmesi bölümler ve sayfalar arasında geçiş sağlar (`src/lib/onizleme.mjs`, `scripts/onizleme/`). Önizlemeye alınmayan sayfaların bağlantıları uyarı verir. Canlı site etkilenmez.

## Servis kayıt formu

Dört adımdır: iletişim, adres, kombi, gönder. Tarayıcı alanları doğrular ve `wa.me/905357212190` adresinde hazır mesajı açar; mesajı müşteri gönderir. WhatsApp bağlantısı dosya taşıyamadığı için fotoğraflar (en çok 3) sohbete müşteri tarafından eklenir; destekleyen telefonlarda paylaşım düğmesi çıkar. Adım betiği yüklenmezse form tek uzun sayfa olarak çalışır.

## Paylaşım görselleri (og:image)

Hizmet ve bilgi merkezi sayfaları kendi görselini (`ogFor`), blog, marka ve ilçe sayfaları `scripts/og-kartlari.mjs` ile üretilen 1200×630 kartı (`src/assets/og/`), kalanlar genel kapağı (`og-kapak.jpg`) kullanır. `check.mjs` eksik kartı bildirir.

## Yayına alma

Netlify: base directory `kombi724ankara`, build command `node src/build.mjs`, publish directory `dist` (`netlify.toml`). Geçiş adımları ve geri dönüş planı: `docs/gecis-plani.md`. **Canlı site, işletme onayı olmadan değiştirilmez.**
