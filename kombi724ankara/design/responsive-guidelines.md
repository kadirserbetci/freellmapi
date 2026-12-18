# Duyarlı (responsive) tasarım kuralları

## Kırılım noktaları

| Ad | Genişlik | Hedef cihaz | Başlıca değişiklik |
| --- | --- | --- | --- |
| XS | < 380px | Küçük telefon | Logo kompakt, alt yazı gizli |
| S | 380–599px | Telefon (iPhone, Android) | Tek sütun, eylem satırı 2 sütun, alt sabit çubuk |
| M | 600–899px | Büyük telefon yatay, küçük tablet | Kartlar 2 sütun |
| L | 900–1099px | iPad dikey (810–834px dahil M/L arası), küçük dizüstü | Hero iki sütun, üst şerit görünür, alt çubuk sürer |
| XL | 1100–1339px | iPad yatay (1080–1194px), dizüstü | Masaüstü menü, alt çubuk yerine başlıktaki eylemler |
| XXL | ≥ 1340px | Masaüstü | Menüde ek bağlantılar, geniş kap 1360px |

Test edilen görünümler: 360×780, 390×844 (iPhone 14/15), 412×915, 768×1024, 820×1180 (iPad Air dikey), 1180×820 (iPad Air yatay), 1024×1366 (iPad Pro dikey), 1366×1024, 1440×900, 1920×1080.

## Kurallar

1. **Mobil önce:** CSS temel olarak telefon için yazılır; `min-width` sorgularıyla büyür.
2. **Yatay kaydırma yok:** Tablolar `.table-wrap` içinde kendi içinde kayar veya mobilde karta dönüşür (hata kodu tablosu).
3. **Dokunma alanı:** Tüm buton ve bağlantılar en az 44×44px; alt sabit çubuk butonları 56px.
4. **Güvenli alan:** `env(safe-area-inset-*)` ile iPhone çentiği ve ana ekran çubuğu boşluğu; alt çubuk ve sayfa altı boşluğu buna göre.
5. **Yazı boyutu:** Gövde metni 17px’in altına inmez; form alanları 16px+ (iOS yakınlaştırma yapmaz).
6. **Görseller:** `sizes` niteliği kırılım noktalarına göre; telefonda 480px, tablette 800px, masaüstünde 1024px sürüm yüklenir.
7. **Menü:** 1100px altında tam ekran panel (odak hapsi, Esc ile kapanır, arka plan kaydırması kilitli). Üstünde açılır menüler hover + tıklama ile çalışır; dokunmatik dizüstülerde tıklama esastır.
8. **Alt sabit çubuk:** 1100px altında her sayfada; form sayfasında “Servis kaydı” butonu yerine form başlığına kaydırır. Çerez çubuğu açıkken çubuğun üstünde durur.
9. **Formlar:** Telefonda tek sütun; 640px üstünde ad/soyad, ilçe/mahalle, marka/model, tarih/saat yan yana.
10. **Yönetim paneli:** Telefonda kart listesi, 900px üstünde tablo; ayrıntılar mobilde tam ekran, masaüstünde sağ çekmece.

## iPad önizleme notu

Proje kökündeki `preview/` klasörü (ve Claude artifact önizlemesi) iPad Safari’de tüm sayfaları dolaşmaya uygundur: bağlantılar göreli, CSS/JS satır içi. Önizlemede form **gönderim yapmaz**; bunun yerine “önizleme modunda gönderim kapalı” bilgisi gösterir. Gerçek gönderim yerel sunucuda (`npm run serve`) veya Netlify’da test edilir.
