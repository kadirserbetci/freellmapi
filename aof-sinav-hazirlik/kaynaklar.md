# Kaynaklar: AÖF Bilgisayar Programcılığı, 2026-2027 Güz Dönem Sonu

Son kontrol: 18 Aralık 2026

## 0. Yerel "kaynaklar" klasörü

Klasör yoktu. Depodaki hiçbir dalda da bulunamadı. Klasörü oluşturdum: `aof-sinav-hazirlik/kaynaklar/`.
Aşağıdaki "İndirmen gerekenler" bölümündeki dosyaları bu klasöre koyabilirsin.

## 1. Sınav kuralları (resmî kaynaktan doğrulandı)

| Bilgi | Değer | Kaynak |
|---|---|---|
| Güz dönem sonu sınavı | **16-17 Ocak 2027** | [AÖF Akademik Takvim 2026-2027](https://www.anadolu.edu.tr/acikogretim/acikogretim-akademik-takvim/turkiye-programlari-2026-2027-ogretim-yili-akademik-takvim) |
| Oturum saatleri | 09.30 (sabah) / 14.00 (öğleden sonra) | [Sınavlar](https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/sinavlar) |
| Soru sayısı ve süre | Her ders için **20 soru, 30 dakika** | [Sınavlar](https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/sinavlar) |
| Soru tipi | Çoktan seçmeli, **5 şıklı** | [Öğrenci Değerlendirme Sistemi](https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/ogrenci-degerlendirme-sistemi) |
| Yanlış cezası | **4 yanlış 1 doğruyu götürür** (ham puan = D − Y/4) | Aynı sayfa ve [Değerlendirme Esasları PDF](https://www.anadolu.edu.tr/uploads/anadolu/files/aof_kilavuz/6ad0d9aa2b355.pdf), md. 4 |
| Başarı notu | Ara sınavın %30'u + dönem sonunun %70'i | Değerlendirme Esasları md. 8 (Senato 04/12/2025, 30/2) |
| Alt sınır | Başarı notu **35'in altında = FF** (bu derslerin hepsi teorik, alt sınır 35) | md. 10-11 |
| 35 ve üstü | Harf notu bağıl verilir (sınava 30+ kişi girdiyse, yüzdelik dilime göre AA…DD) | md. 12, Tablo 1 |
| İtiraz | Sonuç ilanından sonra 2 iş günü | [Sınavlar](https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/sinavlar) |
| Sorumluluk | Ara sınavda 1-4, **dönem sonunda 1-8. üniteler** (8 dersin hepsi) | [2026-2027 Güz Sorumluluk Üniteleri PDF](https://www.anadolu.edu.tr/uploads/anadolu/ckfinder/aof/files/2026-2027%20Gu%CC%88z%20Do%CC%88nemi%20S%C4%B1nav%20Sorumluluk%20U%CC%88niteleri-v02%20(1)(1).pdf) |
| Hangi kitap geçerli? | eKampüs'teki **güncel PDF** kitap | [Kitap Hizmetleri](https://www.anadolu.edu.tr/acikogretim/ogrenme-ortamlari/kitap-hizmetleri) |

**Doğrulayamadığım:** DD ve DC notunun "koşullu geçer" sayılıp sayılmadığını (yani mezuniyette ortalama şartı olup olmadığını) okuduğum belgelerde bulamadım. Kesin bilgi için eKampüs'teki öğrenci kılavuzuna bak.

**Önemli hesap:** Dönem sonunda geçmek için gereken en düşük puan:
`gereken dönem sonu puanı = (35 − 0,30 × ara sınav puanı) ÷ 0,70`.
Örneğin ara sınav puanın 40 ise dönem sonunda en az 33 almalısın.

## 2. Dersler ve ünite başlıkları

Bu kodlar resmî sorumluluk PDF'inden alındı: Bilgisayar Programcılığı programında 5 ders I. yarıyılda, 3 ders III. yarıyılda.
Ünite başlıkları [Anadolu Bilgi Paketi (ders kataloğu)](https://abp.anadolu.edu.tr/tr/program/dersler/2087/13) haftalık izlencesinden çıkarıldı.
**Uyarı:** Katalogda haftalar ve üniteler her zaman bire bir eşleşmiyor. Kesin ünite adları kitabın "İçindekiler" sayfasında yazıyor. Kitap PDF'leri gelince bu liste düzeltilecek.

### 2.1 Algoritmalar: BİL113U (I. yarıyıl, 5 AKTS)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260636/47/2>
- Önerilen kaynak (katalogda yazıyor): **"BİL204U Algoritmalar"** kitabı, eKampüs'te.
- **Müfredat değişikliği:** Ders eskiden IV. yarıyılda BİL204U koduyla okutuluyordu ([eski katalog](https://abp.anadolu.edu.tr/tr/ders/tanitim/245087/47)). Kitap aynı kalmış görünüyor, ama BİL204U adıyla çıkmış eski sorular konu bakımından kontrol edilmeli.
- Üniteler (katalogdan çıkarıldı, kitapla teyit edilmeli):
  1. Algoritma Kavramı ve Algoritma Türleri
  2. Veri Yapısı, Basit Veri Türleri, Karmaşık Veri Yapıları
  3. Bilgisayar Programları ve Algoritma Tasarımı (günlük dil, sözde kod, akış şeması)
  4. Karar Yapıları ve Döngüler
  5. Algoritma Analizi ve Asimptotik Gösterim
  6. Sıralama ve Arama Algoritmaları
  7. Liste ve Ağaç Yapıları
  8. Makine Öğrenmesi, Genetik ve Kriptografik Algoritmalar

### 2.2 Web Tabanlı Kodlama: WTK207U (I. yarıyıl, 6 AKTS)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260612/47/2>
- Üniteler (katalogdaki 8 konu başlığı):
  1. Web Teknolojisinin Doğuşu ve Gelişimi
  2. Metinlerin Biçimlendirilmesi
  3. Çokluortam Öğelerinin Sunumu
  4. Tablo Yapılarının Oluşturulması
  5. Form Tasarımı ve Veri İletimi
  6. Bölüm ve Kanvas Yapılarının Kullanımı
  7. Önemli Web Çatıları ve Kullanımları
  8. Web Teknolojisinin Geleceği

### 2.3 Bilişim Teknolojileri: YBS101U (I. yarıyıl)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260613/47/2>
- Üniteler (8 konu, ara sınav 4. konudan sonra, yani eşleşme net):
  1. Bilişim Teknolojilerinin Gelişimi
  2. Bilgisayar Donanımı
  3. İşletim Sistemleri ve Dosya Yönetimi
  4. Uygulama Yazılımları
  5. İnternet ve Mobil Teknolojiler
  6. İletişim Altyapısı ve Güvenlik
  7. Bilgisayar Programlama
  8. Bilişim Teknolojilerinde Yeni Yönelimler

### 2.4 İşlem Tablosu Programlama: YBS301U (I. yarıyıl, 5 AKTS)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260614/47/2>
- Katalogda 12 konu var, oysa sınav 8 üniteden. Konular: İşlem Tablosu ve Programlama, Makrolara Giriş, VBA Penceresi ile Çalışma, VBA Programlama Temelleri, Temel Kod Yapıları, Hata Bulma ve Düzeltme, Fonksiyonlar ve Yordamlar, Kullanıcı Formları (oluşturma, özellikler, kontroller), API İşlemleri, Veri Tabanı İşlemleri, VBA ile Dosya İşlemleri.
- **Ünite eşleşmesi belirsiz**, kitabın İçindekiler sayfası gerekli.

### 2.5 Kullanıcı Deneyimi Tasarımı: YBS303U (I. yarıyıl)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260615/47/2>
- Üniteler (tekrarlar ayıklandı, 8 başlık):
  1. Kullanıcı Deneyimi ve Tasarımının Önemi
  2. Kullanıcı Deneyimi Tasarım Süreci Bileşenleri
  3. Kullanıcıların Özellikleri ve Gereksinimleri
  4. Etkileşim Kavramı ve Tasarım
  5. Etkileşimli Tasarımın Temelleri ve Yöntemleri
  6. Kullanıcı Arayüzü Tasarımı
  7. Görsel İletişim ve Arayüz Tasarımı
  8. Web Uygulamalarına Yönelik Grafik Tasarım Araçları
- Not: Katalog 1-3. konuları 6 haftaya yaymış. Bu yüzden ara sınavdaki "1-4. ünite" ile eşleşme kitapla teyit edilmeli.

### 2.6 Programlama II: BİL203U (III. yarıyıl, 6 AKTS)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260623/47/2>
- **Katalogda haftalık konu girilmemiş.** Ünite adları ve hangi programlama dilinin kullanıldığı bilinmiyor. Kitabın İçindekiler sayfası şart.

### 2.7 Veri Yapıları: BİL207U (III. yarıyıl)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260625/47/2>
- Katalogda 12 konu var: Veri Yapılarına Giriş (algoritma, akış şeması, Büyük O), Dizi ve Sözlük, Küme ve Listeler, Yığın, Kuyruk, Sıralama Algoritmaları, Arama Algoritmaları (sıralı/ardışık), Aralıklı Arama, Bağlantılı Listeler, İkili Ağaçlar ve İkili Arama Ağaçları, Graf Veri Modeli, Graf Algoritmaları.
- 8 üniteye nasıl bölündüğü kitapla teyit edilmeli.

### 2.8 Mobil Uygulama Geliştirme: BİL209U (III. yarıyıl, seçmeli)
- Katalog: <https://abp.anadolu.edu.tr/tr/ders/tanitim/260626/47/2>
- Üniteler (katalogdan, 8 başlık):
  1. Mobil Uygulama Geliştirme Bileşenleri
  2. Mobil Arayüzlerde Kullanılabilirlik ve Mobil Uygulama Tasarımı
  3. Mobil Uygulama Geliştirme Platformları
  4. Mobil Uygulamalarda Arayüz Bileşenleri
  5. Dart ile Kodlama
  6. Mobil Uygulamalarda Veri Tabanı Uygulamaları
  7. İleri Düzey Uygulama Seçenekleri
  8. Örnek Mobil Uygulama Geliştirme

## 3. Çıkmış sorular: durum

| Ders | Bulunan çıkmış soru | Not |
|---|---|---|
| Algoritmalar (BİL113U) | **Yok** | Yeni kodla ilk sınavlar 2025-2026'da yapılmış olabilir. Eski BİL204U soruları eKampüs'te olabilir. |
| Web Tabanlı Kodlama | **Yok** | |
| Bilişim Teknolojileri | **Yok** | |
| İşlem Tablosu Programlama | **Yok** | |
| Kullanıcı Deneyimi Tasarımı | **Yok** | |
| Programlama II | **Yok** | |
| Veri Yapıları | **Yok** | |
| Mobil Uygulama Geliştirme | **Yok** | |

Neden yok? Anadolu Üniversitesi çıkmış soruları ve cevap anahtarlarını **yalnızca eKampüs'te, giriş yapınca** yayımlıyor ([Sınav Yayınlama Sistemi](https://www.anadolu.edu.tr/acikogretim/sinavlar-ve-sorumluluk-uniteleri/sinavyayinlamasistemi)).
Herkese açık aramalarda (aofsoru.com, acik-ogretim.github.io ve genel arama) bu 8 dersin koduna ait soru bulamadım.
Bu yüzden şimdilik **hiçbir soru "ÇIKMIŞ SORU" etiketiyle kullanılmayacak.** Tüm sorular "BENZER SORU" olacak.

## 4. İndirmen gerekenler (giriş gerektiği için ben indiremiyorum)

Giriş adresi: **https://ekampus.anadolu.edu.tr**. TC kimlik numaran ve şifrenle gir. Şifreni bana verme.

Her ders için dersin sayfasına gir ve şunları indir. Dosyaları `aof-sinav-hazirlik/kaynaklar/<ders-adı>/` klasörüne koy:

1. **Ders kitabı (PDF)**: En önemlisi. Ünite adları, konular ve "Sıra Sizde / Kendimizi Sınayalım" soruları buradan gelir.
2. **Çıkmış sınav soruları ve cevap anahtarları**: Ara sınav, dönem sonu ve yaz okulu, hangi yıllar varsa hepsi.
3. (İsteğe bağlı) Ünite özeti ve "Sorularla Öğrenelim" PDF'leri.

Klasör adları: `algoritmalar`, `web-tabanli-kodlama`, `bilisim-teknolojileri`, `islem-tablosu-programlama`, `kullanici-deneyimi-tasarimi`, `programlama-2`, `veri-yapilari`, `mobil-uygulama-gelistirme`.

## 5. Diğer kaynaklar (yalnızca destek amaçlı, sınav kaynağı değil)

- [Eski BİL204U Algoritmalar katalog sayfası](https://abp.anadolu.edu.tr/tr/ders/tanitim/245087/47): Aynı konu listesi; müfredat değişikliğini gösteriyor.
- [Değerlendirme Esasları (Senato 2025/30-2)](https://www.anadolu.edu.tr/uploads/anadolu/files/aof_kilavuz/6ad0d9aa2b355.pdf)
- [Eğitim-Öğretim ve Sınav Uygulama Usul ve Esasları (Senato 2026/15-1)](https://anadolu.edu.tr/uploads/anadolu/files/aof_kilavuz/6a966ac5a9784.pdf)
