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
- **İçerik:** İşletmenin mevcut magnetindeki yazı ve görsellerin tamamı yer alır. Logo, yazı tipi (Archivo), renkler ve simgeler sitenindir. Cihaz çizimleri `src/kartvizit/Cihazlar.tsx` dosyasındadır; sitenin sahne çizimleriyle aynı dildedir.
- **Marka logoları** (`public/markalar/`):
  - 12 kombi markası sitenin kendi dosyalarıdır.
  - LG, Samsung, Siemens ve Vestel simple-icons'tan (CC0) gelir.
  - Arçelik ve Beko Wikimedia Commons'tan (kamu malı) gelir.
  - Regal için açık lisanslı bir logo bulunamadığı için ad yazıyla gösterilir.
- **QR kod** `https://wa.me/905357212190` adresine gider, yani "randevu oluştur" WhatsApp sohbetini açar. Eski magnetteki QR görüntüden okunamadığı için aynı bağlantı korunamadı.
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
