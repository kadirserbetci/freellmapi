# Duyarlı tasarım kuralları

Site önce telefon için yazılır; `min-width` sorgularıyla büyür. Ziyaretçilerin çoğu telefondan gelir, bu yüzden her değişiklik önce 360–430 px genişlikte denenir.

## Kırılım noktaları

| Genişlik | Ne değişir |
| --- | --- |
| < 380 px | Logo alt yazısı ve düğme yazıları kısalır |
| 380–599 px | Tek sütun; bilgi merkezi ve blog kartlarında görsel solda, yazı sağda |
| ≥ 600 px | Kartlar iki sütun, görsel üstte |
| ≥ 900 px | Bölümler iki sütun, form alanları yan yana |
| ≥ 1000 px | Yazı sayfalarında yan sütun; kartlar üç ya da dört sütun |
| ≥ 1100 px | Masaüstü menü ve üst şerit açılır, alttaki ARA / WHATSAPP çubuğu kalkar |

Denenen boyutlar: 360×780, 390×844, 768×1024, 1024×768, 1440×900 ve 1920×1080. Telefon görünümü ayrıca Safari motorunda (WebKit) denenir; kuralları `design/uc-boyut.md` dosyasındadır.

## Kurallar

1. **Yatay kaydırma yok.** Geniş tablolar kendi kutusunda (`.table-wrap`) kayar.
2. **Dokunma alanı** en az 44×44 px; alt çubuk düğmeleri 56 px.
3. **Güvenli alan:** `env(safe-area-inset-*)` iPhone çentiği ve ana ekran çizgisi için boşluk bırakır.
4. **Yazı:** gövde metni 17 px, form alanları en az 16 px (iPhone alanı yakınlaştırmaz).
5. **Görsel:** `sizes` gerçek görünen genişliği yazar. Telefon yalnız ihtiyacı olan boyu indirir.
6. **Menü:** 1100 px altında tam ekran panel; odak içeride kalır, Esc kapatır. Üstünde açılır menüler fareyle ve klavyeyle çalışır.
7. **Alt çubuk:** 1100 px altında her sayfada ARA ve WHATSAPP. Çerez kutusu açıkken onun üstünde durur.
8. **Form:** telefonda adım adım ve tek sütun; geniş ekranda alanlar yan yana.
9. **3D:** telefonda önce hazır çizim görünür, canlı model sonradan gelir. Dokunma yalnız sahnenin içinde modeli çevirir, sayfanın kaydırılmasını engellemez.
