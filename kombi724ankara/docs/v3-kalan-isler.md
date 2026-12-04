# v3: tamamlanan ve kalan işler

Son güncelleme: 2026-12-01

## Tamamlandı

### Markalar ve hata kodları
- Merkezi marka listesi: `src/content/markalar.mjs` (12 marka). Beko, Immergas, Daikin ve Warmhaus kaldırıldı; eski adresleri 301 ile yönlendiriliyor.
- 12 markanın tamamında hata kodları üretici belgelerinden doğrulandı:

| Marka | Kod sayısı | Kaynak |
| --- | --- | --- |
| Vaillant | 36 | ecoTEC intro montaj ve bakım kılavuzu |
| DemirDöküm | 34 | Nitromix P montaj ve bakım kılavuzu, Nitromix Ioni kullanma kılavuzu |
| Baymak | 48 | Duotec ve Luna Avant 24 FX kullanma kılavuzları |
| Bosch | 22 | Bosch Home Comfort Türkiye arıza kodu sayfaları |
| Buderus | 14 | Logamax plus GB062-24 KD H V2 |
| E.C.A. | 36 | Confeo Premix P 14–35 kW Türkçe kılavuzu |
| Viessmann | 25 | Viessmann Türkiye Vitodens 200-W / 300-W sayfası |
| Ariston | 34 | E-Combi ONE 24 ve 30 kW montaj ve bakım kılavuzu |
| Protherm | 26 | Lynx Condens 24/28 kW Türkçe montaj ve bakım kılavuzu |
| Ferroli | 23 | BlueHelix Prima 24 C kılavuzu |
| Airfel | 23 | Maestro Power 23/26/30/36 kW Türkçe kılavuzu |
| Alarko | 11 | Smart Fit 25/30/35 kılavuzu |

### Marka sayfaları ve logolar
- `/markalar/` (logo duvarı) ve 12 marka sayfası: `/markalar/<marka>-kombi-servisi/`.
  - Her marka sayfasında şunlar var: logo, hizmetler, sık görülen kodlar, SSS ve ilçeler.
  - Her sayfada "yetkili servis değildir" açıklaması bulunuyor.
- Logolar üreticilerin resmî sitelerinden alındı (Bosch: Wikimedia Commons). Dosyalar `src/assets/markalar/` altında.
- Logoların kullanıldığı yerler:
  - Ana sayfa: kayan marka şeridi ve marka kartları
  - Hata kodu sayfaları ve hata kodları merkezi
  - Marka rehberleri
  - Hizmet ve ilçe sayfaları (kompakt logo satırı)
  - Menü ve alt bilgi bağlantıları

### Hizmetler ve görünüm
- 6 ana hizmet var. Kaldırılan hizmetlerin adresleri 301 ile yönlendiriliyor.
- Görünüm:
  - "7/24 SERVİS TALEBİ" butonu
  - Büyük harfli başlıklar; yabancı marka adları `lang="en"` ile doğru büyük harfe çevriliyor (VIESSMANN)
  - Hareket sistemi: sayfa geçişleri, kaydırınca beliren bölümler
- Görseller:
  - Yalnızca Gemini ile üretilen görseller ve işletmenin kendi fotoğrafları kullanılıyor; stok fotoğraf yok.
  - Kendi görseli olmayan blog yazıları için yazıya özel, özgün kapak tasarımı var (`src/templates/kapak.mjs`).

### İlçeler ve konum
- 9 ilçe sayfasında şunlar var:
  - "Semt semt" notları (`src/content/semtler.mjs`)
  - Aranabilir mahalle listesi (`src/content/mahalleler.mjs`, 490 mahalle, Türkçe Vikipedi)
  - Mahalleye tıklayınca ilçe ve mahalle bilgisi dolu gelen servis kaydı
- Konum haritası: Google Haritalar doğrudan yükleniyor. Altında OpenStreetMap'ten üretilmiş statik harita var; önizlemede ve Google yüklenene kadar bu görünür.

### Blog denetimi (Faz D)
- `tests/check.mjs` her blog yazısını denetliyor:
  - En az 2 SSS
  - Hizmet sayfası bağlantısı
  - Bilgi merkezi bağlantısı
  - Yazı içi servis çağrısı
- Eksik 3 yazıya SSS eklendi. Uzun açıklamalar kısaltıldı.

## Kalan işler (kullanıcıdan beklenenler)
- **Ana sayfa görseli:** Gemini istemi verildi. Görsel gelince `src/images-src/ai/hero/` klasörüne konacak ve `src/content/ai-gorseller.json` içinde `hero` hedefi yeni görsele taşınacak.
- **6 parça görseli:** gaz valfi, fan motoru, hava prosestatı, NTC sensörü, akış türbini (debi sensörü sayfası dahil) ve doldurma musluğu. Hedefleri: `kb:kombi-parcalari/<slug>`.
- **Diğer parça ve blog görselleri:** İstemler `docs/gemini-gorsel-istemleri.md` dosyasında. Görsel geldikçe yerleştirilecek.
- **Canlıya geçiş:** Kullanıcı onayı bekleniyor (`docs/gecis-plani.md`).
