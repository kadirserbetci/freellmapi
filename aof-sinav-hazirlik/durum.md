# Durum: AÖF Dönem Sonu Hazırlık

Son güncelleme: 18 Aralık 2026 · Sınav: 16-17 Ocak 2027

## Tamamlananlar
- [x] 1. adım: Kaynak taraması → `kaynaklar.md`
  - Sınav kuralları resmî kaynaktan doğrulandı.
  - Ünite başlıkları resmî ders kataloğundan alındı. Kitapla teyit edilmeleri gerekiyor.
- [~] 2. adım: Çıkmış soru analizi **yapılamadı**. Çıkmış sorular yalnızca eKampüs'te (giriş gerekli). Herkese açık kaynakta bu 8 dersin sorusu bulunamadı.
- [x] Örnek PDF onaylandı. İstenen değişiklik: Her ders tek PDF olsun, orta uzunlukta konu anlatımı, sorular ve bütün çıkmış sorular.

## Bekleyenler (kullanıcıdan)
- [ ] Örnek PDF için onay ya da düzeltme isteği
- [ ] eKampüs'ten kitap PDF'leri ve çıkmış sorular → `kaynaklar/<ders>/` (ayrıntılar `kaynaklar.md` §4'te)

## Ders ilerlemesi
| # | Ders | Kod | PDF | Durum |
|---|---|---|---|---|
| 1 | Algoritmalar | BİL113U | `pdf/Algoritmalar_BIL113U.pdf` (17 s., sıkıştırılmış) | **Bitti** (çıkmış sorular hariç) |
| 2 | Web Tabanlı Kodlama | WTK207U | `pdf/Web_Tabanli_Kodlama_WTK207U.pdf` (16 s., sıkıştırılmış) | **Bitti** (çıkmış sorular hariç) |
| 3 | Bilişim Teknolojileri | YBS101U | – | Başlamadı |
| 4 | İşlem Tablosu Programlama | YBS301U | – | Başlamadı |
| 5 | Kullanıcı Deneyimi Tasarımı | YBS303U | – | Başlamadı |
| 6 | Programlama II | BİL203U | – | Başlamadı. Katalogda konu yok, kitap şart |
| 7 | Veri Yapıları | BİL207U | – | Başlamadı |
| 8 | Mobil Uygulama Geliştirme | BİL209U | – | Başlamadı |
| – | Günlük çalışma planı | – | – | En sonda yapılacak |

## Teknik notlar (devam etmek için)
- **Yeni akış:** İçerik sade metin olarak `kaynak-kod/<ders>/icerik.txt` dosyasına yazılır → `python3 -I md2html.py <ders>/icerik.txt <ders>/icerik.html` → `node build.js <ders>/icerik.html ../pdf/<Ad>.pdf "<alt bilgi>"`.
  - Komutlar: @kapak, @bolum, @unite, @alt, @h, @mavi/@sari/@kirmizi/@yesil/@gri, @kod py|cs|vba|dart|js|yorumsuz … @son, @cikti … @son, @sema … @son, @soru <harf> [cikmis resmi | yıl · tür · kaynak], @cozumler [kisa], @anahtar, @sifirla.
  - Çıkmış soru eklemek için: `@soru C cikmis resmi | 2025-2026 Güz Dönem Sonu · eKampüs`
- **Kullanıcı isteği: az kâğıt.** PDF'ler `KOMPAKT=1 node build.js …` ile iki sütunlu, küçük yazılı üretilir.
- Ünite başına hedef: konu anlatımı ~2-3 sayfa, 5 benzer soru ve çözümleri; sonda 2 deneme (20'şer soru) ve gece özeti.
- İçerik HTML olarak `kaynak-kod/<ders>/` altında yazılır. Ortak stil: `kaynak-kod/stil.css`.
- PDF oluşturma: `cd kaynak-kod && node build.js <icerik.html> ../pdf/<ad>.pdf "<alt bilgi>"`
  - İçindekiler `<h2 data-toc="1" id=…>` ve `<h3 data-toc="2" id=…>` başlıklarından otomatik üretilir. Sayfa numaraları iki geçişte doldurulur.
- Kod örnekleri `kaynak-kod/<ders>/*.py` dosyalarında. PDF'teki çıktılar bu dosyalar çalıştırılarak alındı.
- Kontrol: `pdftoppm` ile sayfaları görüntüye çevir. Taşma, bozuk harf ve boş sayfaya bak. `pdffonts` ile yazı tiplerinin gömüldüğünü doğrula.
- Erişim izni verilen adresler: anadolu.edu.tr, www.anadolu.edu.tr, aof.anadolu.edu.tr, abp.anadolu.edu.tr, kitapsatis.anadolu.edu.tr (bu sonuncusu bağlantıyı kesti).
