# Logo kullanım kılavuzu

Logo dosyaları `scripts/logo.py` ile vektör olarak üretilir (yazılar Archivo fontundan **eğriye dönüştürülmüştür**, font kurulu olmayan cihazlarda da aynı görünür). Raster sürümler `node scripts/brand.mjs` ile üretilir.

## Yapı

- **Sembol:** Yuvarlatılmış lacivert kare (64×64, köşe 15) içinde alt kısmı açık **basınç göstergesi yayı** (kor turuncusu) ve ortasında **alev/su damlası** biçimi (beyaz). Alev ısıyı, damla ve gösterge yayı tesisat basıncını anlatır.
- **Yazı:** “KOMBİ 7/24” (Archivo 800, %125 genişlik, lacivert) · “ANKARA” (Archivo 600, aralıklı, turuncu) · “Profesyonel Teknik Servis” (Archivo 500, çelik).

## Dosyalar

| Sürüm | Açık zemin | Koyu zemin | Kullanım |
| --- | --- | --- | --- |
| Yatay (ana logo) | `public/brand/logo-yatay-light.svg` | `logo-yatay-dark.svg` | Site başlığı, belgeler, e-posta imzası |
| Kompakt | `logo-kompakt-light.svg` | `logo-kompakt-dark.svg` | Dar alanlar (mobil başlık, form üst bilgisi); alt yazı yok |
| Dikey | `logo-dikey-light.svg` | `logo-dikey-dark.svg` | Kare alanlar, kartvizit arkası, araç giydirme |
| Sembol | `sembol.svg` (lacivert karo) | `sembol-koyu-zemin.svg` | Profil resmi, uygulama simgesi, mühür |
| Sembol (zeminsiz) | `sembol-acik-zemin.svg` | `sembol-koyu-zemin.svg` | Filigran, tek renk baskı |
| Favicon | `favicon.svg`, `src/assets/brand/favicon.ico` (16/32/48) | — | Tarayıcı sekmesi |
| Uygulama simgesi | `uygulama-simgesi-maskable.svg`, `icon-192/512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | — | Ana ekrana ekleme, PWA |
| PNG (3×) | `public/brand/png/logo-*.png`, `sembol-1024.png` | | Ofis belgeleri, sunum |
| Sosyal | `png/sosyal-profil-1080.png`, `png/sosyal-kapak-1640x624.png`, `png/og-kapak-1200x630.jpg` | | Google İşletme Profili, Facebook/Instagram, bağlantı önizlemesi |

## Boşluk ve boyut

- **Koruma alanı:** Logonun çevresinde en az sembol yüksekliğinin **¼’ü** kadar boşluk bırakılır (64 birimlik sembolde 16).
- **En küçük boyut:** Yatay logo dijitalde 140px genişlik (alt yazı 160px altında okunmaz → kompakt sürüm kullanılır); baskıda 35 mm. Sembol 16px’e kadar kullanılabilir (favicon).

## Yapılmaması gerekenler

1. Renkleri değiştirmek, gradyan veya gölge eklemek.
2. Yazıyı sembolden farklı oranda büyütmek, esnetmek, döndürmek.
3. Yazıyı farklı bir fontla yeniden yazmak.
4. Fotoğraf üzerine zemin olmadan koymak (gerekirse lacivert karo veya koyu zemin sürümü).
5. “Özel Teknik Servis”, “Yetkili Servis” gibi ifadeler eklemek.
6. Üretici logolarıyla yan yana “ortaklık” izlenimi verecek biçimde kullanmak.

## Tek renk

Lacivert (`#0B2545`) veya beyaz tek renk kullanımda yay ve alev aynı renge döner; sembol karo zemini çizgi (outline) olarak verilir. Bu sürüm gerektiğinde `scripts/logo.py` içindeki `symbol(mode)` işleviyle üretilebilir.
