# Kombi 7/24 Ankara — internet sitesi (v2)

kombi724ankara.com için baştan tasarlanan statik site: kurumsal ana sayfa, 13 hizmet sayfası, 148 sayfalık Kombi Teknik Bilgi Merkezi, 16 markalı hata kodu kütüphanesi, 30 yazılık blog, WhatsApp ile çalışan servis kayıt formu, içerik yönetimi ve testler.

- **256 HTML sayfa**, bağımlılıksız Node.js (18+) derleyici. `npm install` gerekmez.
- **Mevcut adresler korundu.** Eski sitenin 24 adresinin 23’ü aynı adreste, 1’i 301 ile yayında; ayrıntı `docs/gecis-plani.md`.
- **Servis formu orijinal sitedeki gibi** yalnızca WhatsApp’a mesaj hazırlar; veri sitede saklanmaz.
- Ayrıntılı teslim raporu: [`project-completion-report.md`](project-completion-report.md)

## Klasör yapısı

```
src/config.mjs              İşletme bilgileri (telefon, adres, saatler, GA4 / Search Console kimlikleri, KVKK bilgileri)
src/content/                Hizmetler (services.mjs, services-new.mjs), ilçeler, SSS, yasal metinler, görsel atıfları
src/templates/              Sayfa şablonları: pages (genel), kb (bilgi merkezi, hata kodları), blog, components, diagram (kesit şeması)
src/assets/                 CSS (css/NN-*.css parçaları; kurallar: design/design-system.md), JS, fontlar (Archivo, OFL),
                            işlenmiş fotoğraflar (AVIF/WebP), marka dosyaları
src/lib/css.mjs             CSS parçalarını sırayla birleştirir (derleyici ve paylaşım kartı üreticisi kullanır)
src/images-src/             Fotoğraf kaynakları: işletme fotoğrafları ve ai/ altında Gemini görselleri (cc/ stok fotoğrafları kullanılmıyor)
content/                    Bilgi merkezi içerikleri (parçalar, arızalar, çalışma sistemi, kullanım, petek, bakım, enerji,
                            marka rehberleri, sözlük), hata kodları, blog yazıları (blog/*.md), içerik takvimi, seo.json
research/                   Rakip, üretici, SEO, görsel ve teknik kaynak araştırmaları
design/                     Marka kılavuzu, tasarım sistemi, logo kullanımı, duyarlı tasarım kuralları
public/brand/               Logo seti (SVG) ve PNG/sosyal medya sürümleri
docs/gecis-plani.md         Canlıya geçiş planı ve kontrol listesi
legacy-backup/              Mevcut canlı sitenin yedeği (2026-11-30)
scripts/                    Görsel işleme, logo/marka üretimi, içerik takvimi, yerel sunucu
tests/                      Statik kontroller (check.mjs) ve tarayıcı testleri (e2e.mjs)
dist/                       Yayına hazır site (Netlify yayın klasörü)
preview/                    Göreli bağlantılı önizleme kopyası (iPad önizlemesi için)
```

## Komutlar

```bash
node src/build.mjs                  # dist/ klasörünü üretir
node src/build.mjs --preview        # preview/ (göreli bağlantılı önizleme)
node scripts/serve.mjs 8888         # Netlify benzeri yerel sunucu (yönlendirmeler + gzip): http://localhost:8888
node tests/check.mjs                # bağlantı/çapa, SEO, içerik kuralları, iletişim numaraları, form, sitemap
node tests/e2e.mjs                  # tarayıcı testleri (Playwright): tüm sayfalar x telefon/masaüstü + iPad, form, arama
node scripts/editorial-calendar.mjs # content/editorial-calendar.md dosyasını yeniden üretir
python3 scripts/images.py           # fotoğrafları kırpar ve AVIF/WebP üretir (Pillow)
python3 scripts/bolge-haritasi.py   # hizmet bölgesi haritasını OpenStreetMap karolarından üretir (tek seferlik)
node scripts/og-kartlari.mjs        # paylaşım (WhatsApp/sosyal medya) kartları: blog, marka, ilçe — yeni marka/ilçe/özgün kapaklı yazı eklenince
python3 research/tools/credits.py   # görsel lisans kaydını (research/gorsel-kaynaklari.md, credits.json) üretir
python3 scripts/logo.py && node scripts/brand.mjs   # logo SVG'leri ve PNG/favicon/paylaşım görselleri
```

## İçerik ekleme

- **Blog yazısı:** `content/blog/` klasörüne ön bilgili bir `.md` dosyası ekleyin (alanlar: title, seoTitle, description, date, updated, category, cover, coverAlt, services, kb, related, sources, featured). Kategoriler `content/blog-kategorileri.mjs` içindedir. Sık sorulan sorular için `## Sık sorulan sorular` başlığı altında `### Soru` + cevap paragrafı yazın; SSS bileşeni ve FAQPage şeması otomatik oluşur.
- **Bilgi merkezi:** İlgili `content/*.mjs` dosyasına yeni nesne eklemek yeterlidir; adres, menü, arama dizini, sitemap ve şema otomatik güncellenir.
- **Hata kodu:** `content/hata-kodlari.mjs`. **Yalnızca üretici belgesinden doğrulanan** kodlar, kaynak belge ve model kapsamıyla eklenir.
- **Fotoğraf:** Yalnızca işletmenin kendi fotoğrafları veya ticari kullanıma izin veren lisanslı fotoğraflar. `scripts/images.py` içindeki listeye ekleyip betiği çalıştırın, ardından `research/tools/credits.py` ile atıf kaydını güncelleyin.

### İçerik yönetim paneli (Decap CMS) — kurulum gerektirir

`/yonetim/icerik/` adresinde blog yazısı ekleme, düzenleme, silme ve hizmet sayfalarının SEO başlığı/açıklamasını (`content/seo.json`) düzenleme arayüzü vardır. Çalışması için:

1. GitHub’da bir **OAuth uygulaması** oluşturun (Callback URL: `https://api.netlify.com/auth/done`).
2. Netlify → Site → **Access & security → OAuth → Install provider → GitHub** ile istemci kimliği ve gizli anahtarı girin.
3. `src/build.mjs` içinde üretilen `config.yml`’deki `repo: KULLANICI/DEPO` satırını kendi deponuzla değiştirin.

Yerelde denemek için: `npx decap-server` çalıştırıp `http://localhost:8888/yonetim/icerik/` adresini açın (`local_backend: true`).

### Önizleme ve düzenleme ekranı (claude.ai)

`node src/build.mjs --preview` ile üretilen önizlemenin ana sayfası bir düzenleme ekranıdır (`scripts/onizleme-duzenleyici.html`). Site, bir çerçevede telefon, tablet veya bilgisayar genişliğinde açılır. **Düzenle** modunda yazılara tıklayıp değiştirebilir, fotoğraflara tıklayıp yenisini yükleyebilirsiniz. Değişiklikler önizlemenin kayıt deposunda (`duzenlemeler` koleksiyonu) saklanır, canlı siteyi etkilemez.

Kaynak dosyalara işlemek için kayıtlar JSON olarak indirilir ve:

```bash
node scripts/duzenlemeleri-uygula.mjs duzenlemeler.json        # önce rapor: hangi değişiklik hangi dosyada
node scripts/duzenlemeleri-uygula.mjs duzenlemeler.json --yaz  # sonra uygula
```

Kaynakta bulunamayan yazılar raporda “ELLE YAPILACAK” olarak listelenir. Fotoğraflar önizlemenin dosya deposundan indirilip `src/images-src/` altına konur ve `python3 scripts/images.py` çalıştırılır.

### Görselleri Gemini ile üretme

`scripts/gorsel-uret.mjs`, `content/gorsel-plani.json` dosyasındaki 59 görseli Google Gemini ile üretir ve `src/images-src/ai/<klasör>/<ad>.png` olarak kaydeder. İstemlerin okunabilir listesi `docs/gemini-gorsel-istemleri.md` dosyasındadır.

```bash
# macOS / Linux
export GEMINI_API_KEY=...            # aistudio.google.com/apikey
node scripts/gorsel-uret.mjs --sadece hero      # önce tek görselle deneyin
node scripts/gorsel-uret.mjs                     # hepsi (var olanlar atlanır)
node scripts/gorsel-uret.mjs --yeniden kombi-parcalari/kombi-manometre   # beğenilmeyeni yeniden üret
```

Windows PowerShell: `$env:GEMINI_API_KEY="..."; node scripts\gorsel-uret.mjs`

Anahtar yalnızca kendi bilgisayarınızdaki ortam değişkeninde durur; depoya veya sohbete yazmayın. Görsel modelleri için Google hesabında faturalandırma gerekebilir. Üretilen görselleri kontrol edip `git add src/images-src/ai && git commit && git push` ile gönderin.

## Marka sayfaları ve logolar

- **Marka listesi:** Tek kaynak `src/content/markalar.mjs` (ad, adres, logo dosyası ve ölçüleri). Form, hata kodları, rehberler ve marka sayfaları buradan beslenir.
- **Logolar:** `src/assets/markalar/` altındadır; derlemede `images/markalar/` klasörüne kopyalanır. Üreticilerin resmî sitelerinden alınmıştır (Bosch: Wikimedia Commons).
- **Şablonlar:** `src/templates/markalar.mjs`. İçindekiler:
  - `/markalar/` ve `/markalar/<marka>-kombi-servisi/` sayfaları
  - Ana sayfa kayan şeridi (`brandLogoMarquee`)
  - Logo satırı (`brandLogoRow`)
  - Hata kodu ve rehber sayfalarındaki logo kartı (`brandSideCard`)
- **Logoları kaldırmak:** Bir üretici itiraz ederse logo dosyası silinir ve `logo` alanı kaldırılır.

## İlçe semt ve mahalle verisi

- **Mahalleler:** `src/content/mahalleler.mjs`. Türkçe Vikipedi'deki ilçe maddelerinden derlendi; sanayi (OSB) mahalleleri dahil değil. Resmî liste için e-Devlet / ADNKS esas alınır.
- **Semt notları:** `src/content/semtler.mjs`. Doğrulanamayan sayı veya iddia yazılmaz.
- **Servis kaydı ön doldurma:** Mahalle bağlantısı formu `?ilce=…&mahalle=…` ile açar. Marka sayfaları `?marka=…` kullanır.

## Blog kapakları

Kendi Gemini görseli olmayan yazılarda `src/templates/kapak.mjs` yazıya özel bir SVG kapak çizer: kategori rengi, simge, başlık ve çizgisel kombi deseni. Bir yazıya fotoğraf bağlamak için `src/content/ai-gorseller.json` içinde `blog:<slug>` hedefi eklenir.

## Paylaşım görselleri (og:image)

WhatsApp ve sosyal medyada paylaşılan bağlantının önizleme görseli:
- hizmet ve bilgi merkezi sayfalarında sayfanın kendi Gemini görseli (`ogFor`, `src/templates/components.mjs`),
- özgün kapaklı blog yazılarında, marka ve ilçe sayfalarında `scripts/og-kartlari.mjs` ile üretilen 1200×630 kartlar (`src/assets/og/`, yalnızca canlı derlemeye kopyalanır),
- diğer sayfalarda genel kapak (`og-kapak.jpg`).

`node tests/check.mjs` her sayfanın og:image dosyasının gerçekten var olduğunu denetler; yeni bir marka/ilçe/yazı eklendiğinde kart üretilmemişse test uyarır.

## Servis kayıt formu nasıl çalışır?

Form, orijinal sitedeki formun alanlarını ve “WhatsApp ile Gönder” davranışını korur. Eklenen alanlar: mahalle, kombi modeli, tercih edilen tarih ve saat, fotoğraf ve KVKK onayı. Tarayıcı formu doğrular ve `wa.me/905357212190` adresinde “Yeni Servis Talebi” mesajını hazırlar. **Veriler hiçbir sunucuya gönderilmez ve saklanmaz.** WhatsApp bağlantısı dosya taşıyamadığı için seçilen fotoğraflar sohbete kullanıcı tarafından eklenir; destekleyen telefonlarda bunun için bir paylaşım düğmesi gösterilir.

## Yayına alma

Netlify ayarları: Base directory `kombi724ankara`, Build command `node src/build.mjs`, Publish directory `dist` (bkz. `netlify.toml`). Canlıya geçiş adımları, kontrol listesi ve geri dönüş planı için `docs/gecis-plani.md`. **Canlı site, işletme onayı olmadan değiştirilmez.**
