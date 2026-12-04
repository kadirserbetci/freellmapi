# Ankara odaklı SEO araştırması ve anahtar kelime haritası

## Kapsam ve sınırlar

- Bu çalışmada arama hacmi verisi sunan bir araca (Google Ads Anahtar Kelime Planlayıcı, Search Console vb.) erişim yoktu. Bu nedenle **arama hacmi rakamı verilmedi**. Öncelikler; arama niyeti, ticari değer, rakiplerin hedeflediği başlıklar (51 site analizi) ve mevcut sitenin indekslenmiş sayfaları birlikte değerlendirilerek belirlendi.
- Search Console bağlandıktan sonra gerçek sorgu verisiyle bu harita güncellenmelidir.

## URL ve hedef eşleştirmesi (her anahtar kelime tek bir hedef sayfaya)

| Anahtar kelime grubu | Niyet | Hedef sayfa |
| --- | --- | --- |
| ankara kombi servisi, ankara kombi teknik servisi, ankara kombi ustası | Ticari / yerel | `/` (ana sayfa) — `/ankara-kombi-servisi/` 301 ile ana sayfaya |
| ankara kombi bakımı, kombi bakım fiyatları ankara | Ticari | `/hizmetler/kombi-bakimi/` |
| ankara kombi tamiri, ankara kombi arıza servisi | Ticari / acil | `/hizmetler/kombi-tamirati/` |
| ankara kombi revizyonu | Ticari | `/hizmetler/kombi-revizyonu/` |
| kombi anakart tamiri ankara, kombi kart tamiri | Ticari | `/hizmetler/kombi-anakart-tamiri/` |
| ankara petek temizliği, petek temizliği fiyatları ankara | Ticari | `/hizmetler/petek-temizligi/` |
| ankara kalorifer tesisatı (kontrol/onarım) | Ticari | `/hizmetler/kalorifer-tesisati/` |
| ankara acil kombi servisi | Acil | `/hizmetler/acil-kombi-servisi/` |
| keçiören / çankaya / yenimahalle / mamak / altındağ / etimesgut / sincan / pursaklar / gölbaşı kombi servisi | Yerel | `/bolgeler/<ilce>-kombi-servisi/` (kök adresler 301) |
| kombi neden sıcak su vermez, kombi neden su akıtır … (30 arıza sorusu) | Bilgi → ticari | `/kombi-teknik-bilgi-merkezi/kombi-arizalari/<konu>/` |
| kombi pompası ne işe yarar, genleşme tankı nedir … (30 parça) | Bilgi | `/kombi-teknik-bilgi-merkezi/kombi-parcalari/<parca>/` |
| vaillant / demirdöküm / baymak / bosch / buderus kombi hata kodları | Bilgi (çok yüksek niyet: arızalı cihaz) | `/kombi-hata-kodlari/<marka>/` |
| kombi basıncı nasıl ayarlanır, kombi yaz kış modu … | Bilgi | `/kombi-teknik-bilgi-merkezi/kombi-kullanimi/<konu>/` |
| petek neden ısınmaz, peteklerin altı soğuk … | Bilgi | `/kombi-teknik-bilgi-merkezi/petek-ve-tesisat/<konu>/` |

## Yamyamlığı (cannibalization) önleme kuralları

1. Aynı soru hem blogda hem bilgi merkezinde yayımlanmaz. Arıza, parça, kullanım ve petek soruları bilgi merkezinde; blog ise rehber, karşılaştırma, mevsimsel ve karar destek yazıları içindir.
2. İlçe sayfaları yalnızca hizmet verilen 9 ilçe için açılır; semtler ilçe sayfası içinde anılır.
3. “Ankara kombi servisi” yalnızca ana sayfanın hedefidir.
4. Hata kodu sayfaları marka bazındadır; tek tek kod sayfaları yerine marka sayfasında çapa bağlantıları (`#f-28`) kullanılır. Kod başına ince içerikli sayfa üretilmez.

## Teknik SEO kontrol listesi (uygulandı)

Özgün title ve meta description; tek H1 ve düzenli H2/H3; canonical; XML sitemap; robots.txt; Open Graph ve Twitter kartları; `LocalBusiness/HVACBusiness`, `Service`, `Article/BlogPosting`, `BreadcrumbList`, `FAQPage` (yalnızca sayfada görünen sorular), `WebSite`; görsel alt metinleri ve boyutları; iç bağlantı ağı (hizmet ↔ arıza ↔ parça ↔ hata kodu ↔ blog); 301 yönlendirmeleri; 404 sayfası; WebP/AVIF ve responsive görseller; kendi sunucumuzdan font.

## Yerel SEO

- NAP (ad, adres, telefon) tüm sayfalarda ve şemada tek kaynaktan: Kombi 7/24 Ankara · Osmangazi Mah. Aşıkpaşa Cad. 143C, 06280 Keçiören/Ankara · 0535 721 21 90.
- Google İşletme Profili adı şu an “ŞERBETCİ TEKNİK 7/24 KOMBİ BEYAZ EŞYA TEKNİK SERVİSİ” olarak görünüyor; site adıyla uyumlu hâle getirilmesi ve beyaz eşya ifadesinin çıkarılması önerilir (Google, işletme adında anahtar kelime doldurmayı yasaklar).
- Gerçek müşteri yorumları için profil bağlantısı sitede; yorum sayısı veya puan sitede elle yazılmaz.
