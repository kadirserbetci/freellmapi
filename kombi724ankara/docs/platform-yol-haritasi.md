# Kombi 7/24 Ankara — dijital servis platformu yol haritası

Son güncelleme: 2026-12-03. Brif: "Kapsamlı dijital teknik servis platformu" ve "Fotoğraf ve görsel yönetim projesi".

## Durum özeti

| Aşama | Konu | Durum |
|---|---|---|
| 1 | Mevcut site denetimi (726 sayfa, statik üretici, Decap içerik yönetimi, WhatsApp formu) | Tamam |
| 9 | Servis ücreti hesaplayıcı `/servis-ucreti-hesapla/` + Şeffaf Fiyat Rehberi | **Tamam (fiyatlar onay bekliyor)** |
| 10 | Servis kaydı: hesaplayıcıdan, hizmet ve hata kodundan ön doldurma | Kısmen (marka→model→kod zinciri model kataloğuyla gelecek) |
| 8 | Fixi araştırması ve fiyat içe aktarma | CSV içe aktarma hazır (`scripts/fiyat-ice-aktar.mjs`); resmî API bulunamadı |
| 18 | Yönetici paneli: fiyat yönetimi | Decap'e eklendi (`/yonetim/icerik/` → SEO ayarları → Fiyat yönetimi); GitHub girişi kurulumu bekliyor |
| 2–6 | Model kataloğu, model sayfaları, model bazlı hata kodları | Sırada |
| 4, 12 | Görsel yönetimi, envanter, yükleme/eşleştirme | Sırada |
| 7 | Fotoğraflı yedek parça kataloğu | Parça sayfaları var; fotoğraf ve fiyat bağlantısı sırada |
| 11 | İlçe ve mahalle sayfaları | Var (9 ilçe, mahalle listeleri); geliştirme sırada |
| 13–14 | 1.000+ sayfa SEO denetimi, son testler | Her aşamada sürüyor |

## Ücret hesaplayıcı nasıl çalışır?

- Tek veri kaynağı: `content/fiyatlar.json` (yönetim panelinden de düzenlenir).
- Her kalemin `durum` alanı var:
  - `onayli`: canlı sitede görünür.
  - `taslak`: piyasa araştırması; yalnızca önizlemede "TASLAK" etiketiyle görünür.
  - `bos`: tutar yok; sitede "Teklif alın" yazar.
- Önizleme taslaklarla derlenir: `TASLAK_FIYAT=1 node src/build.mjs && node scripts/vercel-onizleme.mjs`.
- Canlı derleme (`node src/build.mjs`) onaysız tutarları sayfaya hiç koymaz.
- Sonuç ekranında üç düğme var: WhatsApp ile fiyat teklifi (mesaj önizlemeli), servis kaydı (form bilgilerle dolu açılır), hemen ara.
- Belirti ve hata kodundan "olası onarımlar" çıkarılır. Bu kesin teşhis değildir; sayfada da böyle yazar. Hata kodu eşleşmesi yalnızca sitedeki doğrulanmış kod tablolarından yapılır.

## İşletme onayı gereken konular

1. **Taslak fiyatlar** (2026 Ankara haberleri ve servis sitelerinin yayımladığı aralıklar, 2026-12-03):

   | Kalem | Taslak aralık |
   |---|---|
   | Arıza tespiti | 600–1.000 TL |
   | Bakım (standart) | 1.500–3.500 TL |
   | Bakım (yoğuşmalı) | 3.000–4.000 TL |
   | Anakart tamiri | 2.000–5.000 TL |
   | Petek temizliği | 250–500 TL / petek (en az 4 petek) |
   | Pompa | 3.000–5.500 TL |
   | Fan | 2.000–4.000 TL |
   | Ana eşanjör | 5.000–12.000 TL |
   | Eşanjör temizliği | 1.400–5.000 TL |
   | Üç yollu vana | 2.000–5.000 TL |
   | Genleşme tankı | 1.500–4.000 TL |
   | Kışa Hazırlık Paketi indirimi | %10 |

2. **Tutarı boş kalemler** (kaynak bulunamadı, işletme girecek): anakart değişimi, gaz valfi, plakalı eşanjör, NTC, basınç sensörü, akış sensörü, elektrotlar, emniyet ventili, hava purjörü, yoğuşma sifonu, brülör.
3. **Ulaşım bedeli:**
   - Yakın bölge (Keçiören, Altındağ) taslakta "ek ücret yok".
   - Orta ve uzak kademelerin tutarı yok.
   - İlçe–kademe eşlemesi ve yaklaşık km değerleri kontrol edilmeli.
4. **KDV:** Tutarlar KDV dahil mi? Şu an belirtilmiyor (`kdvDahil: null`).
5. **Revizyon:** 12.000–15.000 TL işletme brifinden alındı ve onaylı sayıldı. Garanti koşulları netleşince revizyon sayfasına eklenecek:
   - Mekanik parça ve işçilikte 1 yıl.
   - Elektronik parçaların garanti dışı olup olmadığı.

## Fixi araştırması (2026-12-03)

- **Fixi ne?** Kombi, klima ve beyaz eşya ustalarına yönelik bir mobil uygulama. Servis formları, bakım hatırlatma, iş takibi, ön muhasebe, parça değişim kayıtları ve garanti belgesi özellikleri var.
- **Bulunamayanlar:** Herkese açık bir API, resmî entegrasyon ya da yayımlanmış fiyat listesi bulunamadı. fixiturkiye.com bu ortamdan açılamadı.
- **Varsayılan yol:** Fixi'den izinli olarak dışa aktarılan veriler CSV ile içe aktarılır (`node scripts/fiyat-ice-aktar.mjs dosya.csv --uygula`).
  - İçe aktarılan tutarlar hep **taslak** olarak girer.
  - Her değişiklik `content/fiyat-gecmisi.json` dosyasına yazılır: eski ve yeni tutar, kaynak, tarih, onaylayan.
- **Hesap bağlantısı:** Fixi hesabıyla resmî bir bağlantı mümkünse işletmenin yetkilendirmesi gerekir. Giriş bilgileri koda yazılmaz.

## Yönetim paneli

- Decap CMS `/yonetim/icerik/` altında. Bölümler: blog, hizmet SEO alanları, **fiyat yönetimi**.
- Giriş için GitHub OAuth kurulumu gerekir (README → "İçerik yönetimi"). Netlify'a geçişte Netlify'ın GitHub bağlantısıyla kurulur.
- Planlanan bölümler: model kataloğu, model fotoğrafları ve görsel envanteri, hata kodları.
