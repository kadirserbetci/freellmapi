# Teknik kaynaklar ve güvenilirlik değerlendirmesi

Bilgi merkezi, arıza rehberi ve hata kodu içerikleri aşağıdaki kaynaklar esas alınarak **özgün ifadelerle** yazılmıştır. Üretici belgelerinden metin kopyalanmamış, kodların tanımları sadeleştirilerek aktarılmıştır.

## Güvenilirlik sınıfları

- **A — Üretici belgesi:** Üreticinin kendi sitesinde yayımladığı kullanma/montaj kılavuzu veya resmi destek sayfası. Hata kodları yalnızca bu sınıftan yayımlanır.
- **B — Genel kabul görmüş teknik bilgi:** Kombi ve hidronik ısıtma sistemlerinin çalışma prensipleri; birden fazla üretici belgesinde tutarlı biçimde geçen değerler (örneğin soğuk sistemde 1–1,5 bar basınç, emniyet ventilinin ~3 bar’da açılması).
- **C — İkincil kaynak:** Servis siteleri, forumlar, bloglar. İçerik üretiminde yalnızca soru fikri için kullanıldı; teknik iddia kaynağı olarak kullanılmadı.

## A sınıfı kaynaklar (indirilip incelendi)

| Marka | Belge | Kullanım |
| --- | --- | --- |
| Vaillant | ecoTEC intro montaj ve bakım kılavuzu (8000037569_02), Ek C “Arıza kodları” — https://www.vaillant.com.tr/downloads/ecotec-intro-0020289236-08-2753413.pdf | Vaillant hata kodu tablosu (F.00–F.86) |
| DemirDöküm | Nitromix P 24/28/35 NG montaj ve bakım kılavuzu (0020309469_02), Ek C — https://www.demirdokum.com.tr/downloads/products-1/nitromix-mk-0020309469-02-2557204.pdf | DemirDöküm Nitromix P kod tablosu |
| DemirDöküm | Nitromix Ioni kullanma kılavuzu (8000012394_02), Ek A — https://demirdokum.com.tr/downloads/kullanma-klavuzu-2951233.pdf | Üç basamaklı kodlar (F.022, F.028, F.281); kullanıcı arıza giderme tablosu |
| Baymak | Duotec 24-28-33-42-45 kullanma kılavuzu (300032122 Rev.2), 7.1 — https://www.baymak.com.tr/media/2904/300032122-kullanma-kilavuzu-baymak-duotec-24-28-33-42-45_r2.pdf | Duotec E/F kodları |
| Baymak | Luna Avant 24 FX kullanma kılavuzu, 7.1 — https://www.baymak.com.tr/media/4057/baymak-luna-avant-24-fx-yogusmali-kombi-kullanma-kilavuzu.pdf | Luna Avant E/F kodları ve açıklamaları |
| Baymak | Lambert LPY Compact, Lambert Attivo, Lunatec kılavuzları (baymak.com.tr) | Karşılaştırma; model farkı notları |
| Bosch | Arıza kodları ve çözümleri sayfaları — https://www.bosch-homecomfort.com/tr/tr/residential/servis-hizmetlerimiz/ariza-kodlari-ve-cozumleri/ | Bosch kod tablosu (26 sayfa incelendi) |
| Buderus | Logamax plus GB062-24 KD H V2 montaj ve bakım kılavuzu (6720864811), 16.2–16.3 — https://www.buderus.com/ocsmedia/optimized/full/o346720v52_6720864811.pdf | Buderus GB062 ekran kodları; göstergede görünmeyen arızalar |

## Kaynağı doğrulanamayan markalar

E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel, Alarko, Warmhaus, Daikin, Immergas ve Beko için üreticinin kendi sitesinde yayımlanmış **Türkçe** bir arıza kodu tablosuna bu çalışmada ulaşılamadı (site erişilemedi ya da belge bulunamadı). Bu markaların hata kodu sayfalarında kod listesi yayımlanmadı; bunun yerine kılavuzun nasıl bulunacağı, genel kod grupları (ateşleme, basınç, sensör, fan/baca) ve güvenli kontroller anlatıldı. Kaynak bulunduğunda `content/hata-kodlari.mjs` dosyasına eklenebilir.

## “Fixi Türkiye”

Arama motorunda “Fixi Türkiye” adlı bir kombi teknik bilgi kaynağına ulaşılamadı. Doğru adres paylaşılırsa incelenip bu listeye eklenebilir.

## B sınıfı bilgiler için ilkeler

- Sayısal değerler (basınç, sıcaklık) “genellikle” ifadesiyle ve “kullanma kılavuzundaki değer esastır” uyarısıyla verildi.
- Gaz, elektrik, baca, yanma odası ve elektronik karta kullanıcı müdahalesi önerilmedi; bu işlemlerin yetkin teknik personel tarafından yapılması gerektiği her ilgili sayfada belirtildi.
- Gaz kokusu durumunda 187 Doğal Gaz Acil hattı yönlendirmesi kullanıldı.
