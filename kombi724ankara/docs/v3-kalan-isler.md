# v3: tamamlanan ve kalan işler

Son güncelleme: 2026-12-01

## Tamamlandı (Faz A, commit 853120f)

### Markalar
- Tek merkezi marka listesi kuruldu: `src/content/markalar.mjs`.
- Listedeki 12 marka: Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel, Alarko.
- Bu listeyi kullanan yerler: servis formu, hata kodları, marka rehberleri ve metinler.
- Beko, Immergas, Daikin ve Warmhaus her yerden kaldırıldı. Eski adresleri 301 ile yönlendiriliyor.

### Hizmetler
- Hizmetler 6 ana hizmete indirildi: Kombi Tamiri, Kombi Bakımı, Kombi Revizyonu, Kombi Anakart Tamiri, Petek Temizliği ve Kombi Arıza Tespiti.
- Kombi Arıza Tespiti'nin adresi `/hizmetler/kombi-ariza-tespiti/` oldu.
- Kaldırılan sayfalar 301 ile yönlendiriliyor:
  - Kalorifer tesisatı → petek temizliği
  - Parça değişimi ve acil servis → kombi tamiri
  - Belirti sayfaları → bilgi merkezindeki arıza sayfaları

### Görünüm ve metin
- Hero'da yalnızca "7/24 SERVİS TALEBİ" butonu var ve servis kaydına gidiyor.
- "Gece, hafta sonu, bayram dahil" ifadesi kaldırıldı.
- Başlıklar, menü ve butonlar büyük harf. Paragraflar, SSS soruları ve tablolar normal yazımda kalıyor.

### Testler
- `tests/check.mjs` dosyasına v3 kontrolleri eklendi:
  - Yasak markalar ve ifadeler
  - Formdaki marka listesinin merkezi listeyle aynı olması
  - 6 hizmet sayfası
  - 7/24 butonu
- `tests/e2e.mjs`: 21 testin tamamı geçti (240 sayfa, telefon ve masaüstü).

## Kalan işler

### Faz B: 7 markanın hata kodları
Markalar: E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko.

- Üretici kılavuzlarından doğrulanmış kodlar `content/hata-kodlari.mjs` dosyasına eklenecek. Kod formatı mevcut 5 markadakiyle aynı: `code`, `meaning`, `causes`, `user`, `part`, `source` ve `models`.
- Kodlar doğrulanana kadar bu sayfalar kılavuz rehberi gösteriyor; kod uydurulmuyor.

### Faz C: Yapay zekâ görselleri (Google Gemini/Imagen)
Bu faz Gemini API anahtarını bekliyor.

**Anahtar nasıl eklenir:** Oturum başlığındaki bulut ortamı menüsü → Edit → Network secrets. Host `generativelanguage.googleapis.com`, Authorization: Bearer (OpenAI uyumlu uç nokta).

**Yapılacaklar:**
1. `content/gorsel-plani.json` hazırlanacak (yaklaşık 65 görsel). Kapsam: hero, 6 hizmet, 24 kombi parçası, tesisat ve baca sahneleri, 30 blog kapağı.
2. İstemlerin ortak kuralları: Türkiye tipi duvar kombisi; yazı, logo ve etiket yok.
3. `scripts/gorsel-uret.mjs` yazılacak. Çıktılar `src/images-src/ai/<klasör>/` altına kaydedilecek.
4. Görseller temaslı sayfalarla (contact sheet) denetlenecek; hatalı olanlar yeniden üretilecek.
5. `scripts/images.py` klasörlü WebP + AVIF çıktısı üretecek şekilde genişletilecek.
6. Blog `cover` alanları ve hizmet görselleri yeni görsellere bağlanacak.
7. `/gorsel-kaynaklari/` sayfası güncellenecek.
8. Görsel envanteri dosyası yazılacak: `docs/gorsel-envanteri.md`.

### Faz D: Blog denetimi ve rapor
- Her yazıda SSS, hizmet ve bilgi merkezi bağlantısı ile CTA olup olmadığı kontrol edilecek.
- `project-completion-report.md` güncellenecek.
