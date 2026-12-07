# kombi724ankara-medya

Kombi 7/24 Ankara için paylaşım görselleri, banner ve tanıtım videoları (Remotion).
Sitenin yayınına (Netlify, `kombi724ankara/`) dahil değildir.

```console
npm install
npm run dev        # Remotion Studio
npm run paylasim   # out/paylasim-test.png (1200×630)
npm run whatsapp   # WhatsApp Business: 2 kapak seçeneği (1920×1080), profil (1080×1080) ve önizlemeler
```

- Renkler `src/marka.ts` dosyasında. Kaynakları `kombi724ankara/src/assets/css/site.css` içindeki `:root` belirteçleri.
- Logo, yazı tipi (Archivo, OFL) ve çizim `public/` klasöründe. Hepsi sitenin kendi dosyalarının kopyası.
- Bulut oturumunda Remotion kendi tarayıcısını indiremezse Playwright'ın tarayıcısını verin:
  `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
- Lisans: bireyler ve en fazla 3 çalışanlı şirketler ücretsiz kullanabilir (ticari kullanım dahil). Daha büyük kâr amaçlı şirketler Company License almalıdır: https://www.remotion.dev/docs/license

## WhatsApp Business görselleri

- Kapak 16:9 hazırlanır; iPhone'da yaklaşık 2,28:1 oranında orta bant görünür ve profil dairesi bandın alt ortasına biner.
- Ölçüler `src/WhatsAppKapak.tsx` başındaki `BANT` ve `PROFIL_DAIRESI` sabitlerinde. Güvenli alanı görmek için `WhatsAppKapakGuvenliAlan` görselini alın.
- WhatsApp görselleri işletmenin WhatsApp adına göre "Kombi Beyaz Eşya Ankara" yazar; bu metinler yalnızca WhatsApp içindir, siteye girmez. Fiyat ve "yetkili" ifadesi yoktur.
- `public/teknisyen-whatsapp.jpg`: sitenin ana görselinin kopyası. Üniformadaki yazılar yalnızca bu kopyada silindi, koldaki armaya logo işareti kondu. Sitedeki görsel değişmedi.

## Kartvizit / sticker / buzdolabı magneti

`npm run kartvizit` (Chromium yolu gerekiyorsa `--browser-executable` ekleyin) şunları üretir:

| Dosya | Ne için |
|---|---|
| `out/kartvizit-baski-600dpi.png` | Matbaaya gidecek dosya: 91×61 mm (85×55 mm kart + her kenarda 3 mm taşma payı), 600 dpi |
| `out/kartvizit-baski.pdf` | Aynı dosyanın PDF hâli, aynı fiziksel ölçüde |
| `out/kartvizit-kesim-kontrol.png` | Kontrol: kırmızı kesim çizgisi, mavi güvenli alan, gri taşma payı |
| `out/kartvizit-onizleme.png` | Kesilmiş hâlinin görünümü (yalnızca bakmak için) |

- **Tek yüzlüdür.** Aynı dosya kartvizit, sticker ve buzdolabı magneti olarak basılabilir. Daha büyük basılacaksa 85:55 oranı korunarak büyütülür.
- **İçerik:** İşletmenin mevcut magnetindeki yazı ve görsellerin tamamı yer alır. Logo, yazı tipi (Archivo), renkler ve simgeler sitenindir.
- **Renkler:** Sitenin belirteçleri (`src/marka.ts`). Her cihaz kutusu bir yumuşak zemin tonuyla (ember-soft, cold-soft, ok-soft, warn-soft, mist) ve ona eşlik eden vurgu rengiyle gösterilir; öğütler ve hizmet simgeleri aynı eşleşmeyi kullanır.
- **Cihaz görselleri:** `CIHAZ_FOTOLARI` (Kartvizit.tsx) içinde dekupe fotoğrafı tanımlı olan cihazda fotoğraf, olmayanda `src/kartvizit/Cihazlar.tsx` çizimi kullanılır.
  - Fotoğraflar: `scripts/cihaz-foto.py` (Cloudflare Workers AI, FLUX.2 klein; gri stüdyo fonunda ürün çekimi, marka/logo/yazı yok) → `scripts/dekupaj.py` (OpenCV GrabCut + pymatting; harici model indirmez, yer gölgesini ayırır) → `public/kartvizit/foto/<id>.png`.
  - Kartta yapay zekâ ile üretilmiş temsilî ürün görselleri kullanılır; gerçek bir markanın ürünü değildir.
- **Marka logoları** (`public/markalar/`):
  - 12 kombi markası sitenin kendi dosyalarıdır.
  - LG, Samsung, Siemens ve Vestel simple-icons'tan (CC0) gelir.
  - Arçelik ve Beko Wikimedia Commons'tan (kamu malı) gelir.
  - Regal için açık lisanslı bir logo bulunamadığı için ad yazıyla gösterilir.
- **QR kod** işletmenin servis talebi QR'ıdır: `https://servisbaslat.com/serbetciteknik`. `qrcode` kütüphanesinin Q düzeyindeki çıktısı, işletmenin verdiği PDF'teki QR ile modülü modülüne aynıdır (sürüm 4, 33×33, maske 2). Kartta 10,8 mm (modül 0,33 mm), çevresinde 2,7 modül beyaz boşlukla basılır; 600 dpi dosyadan ve küçültülmüş önizlemeden çözülerek doğrulanır.
- **Alt bant:** Telefon numarası turuncu zemin olmadan, büyük ve beyaz; site adresi tıklanır izlenimi veren renkli bir düğme (dünya simgesi + fare oku); adres satırı büyütüldü.

### Animasyonlu sürüm

`npm run kartvizit-video` → `out/kartvizit-video.mp4` (1080×1920, 30 fps, 12 sn; WhatsApp durumu ve Instagram hikâyesi için). Logo yayı çizilerek açılır, kart döner ve bölümleri sırayla gelir; ardından parlama, QR tarama çizgisi ve site düğmesine tıklama vurgusu. Kartın bölümleri `AnimasyonBaglami` etkin olduğunda `useGiris` ile girer; baskı render'ında bağlam kapalıdır ve kart son hâliyle çizilir.
### Sticker ve buzdolabı magneti

`npm run sticker-magnet` aynı tasarımdan iki ayrı matbaa dosyası ve iki kullanım önizlemesi üretir:

| Dosya | Ne için |
|---|---|
| `out/sticker-baski.pdf` | Sticker baskısı: 91×61 mm sayfa, 600 dpi görsel, kesim hattı ayrı katmanda |
| `out/magnet-baski.pdf` | Buzdolabı magneti baskısı: aynı ölçü ve aynı kesim hattı |
| `out/sticker-onizleme.png` | Sticker kombinin ön kapağında (yalnızca bakmak için) |
| `out/magnet-onizleme.png` | Magnet buzdolabı kapağında (yalnızca bakmak için) |

- **Kesim hattı:** 85×55 mm, köşeler 3 mm yuvarlatılmış. `CutContour` adlı spot renkte (%100 macenta), 0,25 pt, üst baskı (overprint) açık. Kesim plotterleri bu rengi bıçak yolu olarak okur; baskıda görünmez. Matbaa farklı bir ad isterse (ör. `Thru-cut`, `Kiss-cut`), `scripts/baski-pdf.py` içindeki `spotName` değiştirilir.
- **Sticker:** Laminasyonlu beyaz vinil önerilir; kombinin sıcak ve nemli ortamında solmaz, silinebilir. Yarım kesim (kiss-cut) ile arka kâğıdından kolay ayrılır.
- **Magnet:** Kuşe baskı, 0,5–0,7 mm magnet levhaya laminelenip aynı hattan kesilir.
- Görsel taşma payıyla birlikte sayfanın tamamını kaplar; bütün yazılar 3 mm güvenli alanın içindedir.

- **"Beyaz eşya" ifadesi** yalnızca basılı malzemede ve WhatsApp görsellerinde kullanılır; sitede kullanılmaz.

## Dükkân tabelası

`npm run tabela` (`scripts/tabela.py` → `scripts/tabela-cikti.cjs`) şunları üretir (`out/tabela/`):

| Dosya | Ne için |
|---|---|
| `tabela-400x100-baski.pdf` / `.svg` | Ana tabela, matbaa dosyası: 400×100 cm + her kenarda 2 cm taşma payı (404×104 cm), tam ölçü |
| `bayrak-60x60-baski.pdf` / `.svg` | Bayrak (duvara dik, çift yüzlü) tabela: 60×60 cm + 2 cm taşma payı; iki yüz aynı dosyadan basılır |
| `*-kontrol.png` | Kırmızı kesim çizgisi, mavi güvenli alan (kenarlardan 5 cm) |
| `*-onizleme.png`, `cephe-onizleme.png` | Yalnızca bakmak için: tabela ve dükkân cephesinde görünümü |

- **Tamamen vektördür.** Yazılar Archivo fontundan eğriye dönüştürülmüştür, PDF'te font ve resim yoktur; her boyutta keskin basılır.
- **Logo** sitenin resmî dosyasıdır (`kombi724ankara/public/brand/logo-yatay-dark.svg`, `logo-dikey-dark.svg`), yalnızca orantılı büyütülmüştür.
- **Ölçü:** Ana tabela 4:1 oranındadır; 300×75, 480×120, 500×125 cm gibi aynı orandaki ölçülere doğrudan büyütülüp küçültülebilir. Farklı oran gerekirse `ana_tabela(W, H)` yeniden çalıştırılır (yerleşim ölçüye göre hesaplanır).
- **Okunurluk (400×100):** Telefon numarasının büyük harf yüksekliği 11 cm, "KOMBİ 7/24" yaklaşık 12 cm; sokak karşısından rahat okunur.
- **Renkler** (ekran değerleri, sitenin belirteçleri): lacivert `#0B2545`, kor turuncusu `#E03400`, açık turuncu `#FF7A45`, çelik `#B9C5D8`, WhatsApp yeşili `#1FA855`. Baskı öncesi matbaadan renk provası istenmelidir.
- **İçerik:** Fiyat, "yetkili servis" ifadesi ve üretici logosu yoktur. Hizmetler: kombi bakımı, arıza tespiti ve tamir, petek temizliği, kombi revizyonu.

## "KOMBİ BEYAZ EŞYA ANKARA" tabelası (düz, güneşe dayanıklı)

`npm run tabela-kbe` (Chromium yolu gerekiyorsa `--browser-executable` ekleyin) şunları üretir (`out/tabela-kbe/`, her biri `lacivert-` ve `beyaz-` önekli iki renk düzeninde):

| Dosya | Ne için |
|---|---|
| `*-tabela-400x100-baski.pdf` / `.svg` | Ana tabela, matbaa dosyası: 400×100 cm + 2 cm taşma payı, tam ölçü, tamamen vektör |
| `*-bayrak-60x60-baski.pdf` / `.svg` | Bayrak (duvara dik, çift yüzlü) tabela |
| `*-tabela-400x100-kontrol.png` | Kesim çizgisi ve güvenli alan kontrolü |
| `*-tabela-400x100-onizleme.png`, `*-cephe-onizleme.png` | Görünüm ve dükkân cephesinde önizleme |
| `*-tabela-animasyon.mp4` | Animasyonlu sürüm (1920×480, 8 sn): WhatsApp durumu, Instagram, ekran. Duvardaki tabela hareket etmez. |

- **İçerik (büyük harf):** KOMBİ / BEYAZ EŞYA / ANKARA, PROFESYONEL SERVİS, BAKIM · ONARIM · TAMİRAT · REVİZYON, telefon hapı + yapışık WhatsApp rozeti, KOMBI724ANKARA.COM, alt bantta KOMBİ BAKIM VE TAMİRİ · BEYAZ EŞYA TAMİRİ · PETEK TEMİZLİĞİ. Anakart tamiri yazılmaz.
- **Yazı yükseklikleri (büyük harf):** isim 10,9 cm, telefon 11,2 cm, hizmetler 6,4 cm, sözcükler ve site 4,4–4,6 cm.
- **Güneşe dayanıklılık:** fotoğraf ve renk geçişi yok; düz renkler (lacivert, beyaz, turuncu, WhatsApp yeşili). Her öğe SVG'de ayrı katman: tabela baskısız, dış mekân dökme (cast) folyo kesimiyle yapılabilir. Baskı yapılacaksa UV dayanımlı mürekkep ve UV koruyucu laminasyon istenmelidir. Güneşte en hızlı solan turuncu küçük alanlarda; doğrudan güneş alan cephe için **beyaz zeminli** düzen önerilir.
- **Logo sembolü** sitenin resmî sembolüdür; gösterge yayı aynı geometride dolguya çevrildi (folyo kesim için).
- Bu isim ve "beyaz eşya" ifadesi yalnızca dükkân tabelası içindir; kombi724ankara.com sitesine girmez. Fiyat ve "yetkili" ifadesi yoktur.
- Animasyon katmanları `src/tabela/katmanlar.json` (betik üretir), bileşen `src/tabela/TabelaAnimasyon.tsx`.
