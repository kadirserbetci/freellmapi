# Kombi 7/24 Ankara — dijital servis platformu yol haritası

Son güncelleme: 2026-12-04. Brif: "Kapsamlı dijital teknik servis platformu" ve "Fotoğraf ve görsel yönetim projesi".

## Durum özeti

| Aşama | Konu | Durum |
|---|---|---|
| 1 | Mevcut site denetimi (726 sayfa, statik üretici, Decap içerik yönetimi, WhatsApp formu) | Tamam |
| 9 | Servis ücreti hesaplayıcı `/servis-ucreti-hesapla/` + Şeffaf Fiyat Rehberi | **Tamam (fiyatlar onay bekliyor)** |
| 10 | Servis kaydı: hesaplayıcıdan, hizmet ve hata kodundan ön doldurma | Kısmen (marka→model→kod zinciri model kataloğuyla gelecek) |
| 8 | Fixi araştırması ve fiyat içe aktarma | CSV içe aktarma hazır (`scripts/fiyat-ice-aktar.mjs`); resmî API bulunamadı |
| 18 | Yönetici paneli: fiyat yönetimi | Decap'e eklendi (`/yonetim/icerik/` → SEO ayarları → Fiyat yönetimi); GitHub girişi kurulumu bekliyor |
| 2–6 | Model kataloğu (54 model), model sayfaları, modele özel hata kodu sayfaları ve kod bulucu | **Tamam** (eski modellerin ayrıntıları doğrulama bekliyor) |
| 4, 12 | Görsel yönetimi, envanter, yükleme/eşleştirme | Tamam (`scripts/model-foto.py`, `/yonetim/gorsel-envanteri/`); fotoğraflar bekleniyor |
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


## 2026-12-04 oturumu

### Modele özel hata kodu sistemi
- Yeni adres yapısı: `/kombi-hata-kodlari/<marka>/<model>/<kod>/` (örnek: `/kombi-hata-kodlari/demirdokum/vintomix/f-28/`).
  - Kendi kılavuz tablosu olan 5 model için 283 yeni sayfa yazıldı: isomiX, nitromiX ioni, vintomiX, ademiX, Puma Condens.
  - Her sayfada şunlar var:
    - "kombinizde F.28 hata kodu görüntüleniyor" sonuç paneli
    - Dört düğme: servis kaydı (marka, model ve kod dolu gelir), WhatsApp, hemen ara, fiyat teklifi
    - Olası nedenler, güvenli kontroller, ilgili parça
    - Aynı kodun markanın diğer modellerindeki anlamı
    - Kaynak kılavuz ve son kontrol tarihi
  - Kod tablosu markanın mevcut doğrulanmış tablosundan gelen modellerde (ör. ecoTEC intro, Nitromix P, Duotec) kodun sayfası zaten vardı.
    - Modele özel adres oraya 301 ile yönlenir; aynı içerik iki adreste yayımlanmaz.
  - `/kombi-hata-kodlari/<marka>/<model>/` model sayfasına, brifteki `/hata-kodlari/...` adresleri `/kombi-hata-kodlari/...` adresine yönlenir.
- **Hata kodu bulucu** (`/kombi-hata-kodlari/` üstünde), marka → model → kod sırasıyla çalışır:
  - Model seçilince yalnızca o modelin doğrulanmış kodları listelenir.
  - Kod tabloda yoksa uydurma bir açıklama gösterilmez; kullanıcı model ve kod dolu bir servis kaydına yönlendirilir.
- Önizleme (claude.ai, 511 dosya sınırı) bu sayfaları yazmaz. Bağlantılar model sayfasındaki tablo satırına gider. Vercel önizlemesi ve canlı derleme tüm sayfaları içerir.
- Site 778 sayfadan **1.064 sayfaya** çıktı (1.037 adres site haritasında).

### Katalog eklemeleri (doğrulama bekliyor, noindex)
- DemirDöküm **atromiX** (P 20 / P 24 / P 28):
  - Kaynak: üreticinin ürün bilgi fişi ve İngilizce kullanma kılavuzu.
  - Üretim durumu doğrulanmadı.
- DemirDöküm **Nitron Plus** (H24 / H28): üretici yoğuşmasız olarak tanımlıyor; 2018 ErP düzenlemesinden sonra Türkiye'de satılmıyor.
- DemirDöküm **Nitron**: üreticinin ürün arşivinde var; sürümleri doğrulanmadı.
- Bu üç sayfa teknik tablo veya kod tablosu girilene kadar noindex kalır ve site haritasına girmez.
- demirdokum.com.tr bu ortamdan gelen otomatik istekleri reddettiği için atromiX ve Nitron belgeleri okunamadı. Belgeler elle indirilip paylaşılırsa kod ve teknik tablolar eklenebilir.

### Doğrulanamayan teknik bilgiler (yayımlanmadı)
- **Baymak Lunatec hata kodları:** Kılavuzda (`media/5622`) iki ayrı ve birbirinden farklı tablo var (kart sürümü farkı olabilir). Hangisinin hangi cihaza ait olduğu netleşmeden yayımlanmadı.
- **Vaillant ecoTEC plus / exclusive Türkçe kullanma kılavuzu:** Arama sonucunda görünen bağlantı (`/pdf/plus-exclusive-kullanma-klavuzu-2086720.pdf`) üreticinin sitesinde 404 veriyor.
- Diğer modellerde (ecoTEC pure / pro / plus, Bosch, Buderus, Viessmann ve Ariston'un güncel modelleri, ECA Proteus / Citius, Ferroli Bluehelix Tech / Trio, Airfel Optimum / Smart, Alarko Super Fit / Seradens) model kılavuzunun kod tablosu henüz bulunamadı. Bu modellerde kod listesi yayımlanmıyor.

### Fixi araştırması (2026-12-04, fixiturkiye.com doğrudan incelendi)
- **Ne olduğu:** Fixi, Yeşil Network Dijital Hizmetler'in (Kayseri) ustalara yönelik servis yönetimi uygulaması. iOS, Android ve masaüstünde çalışıyor.
- **İçerik:** Marka ve modele göre arıza kodları, parametreler, servis bültenleri ve kılavuzlar.
  - Ayrıca "Yedek Parça Merkezi" adında kombi ve klima parçaları için fiyatlandırma desteği var.
  - Servis yönetimi araçları: randevu, servis formu, garanti belgesi, bakım takibi, ön muhasebe, stok ve teklif.
- **Üyelik:** 1 yıl 3.000 TL, 2 yıl 5.000 TL, 3 yıl 6.000 TL (sitedeki liste; KDV durumu belirtilmemiş).
- **Erişim:** Herkese açık API veya resmî entegrasyon yok. `robots.txt` `/api/` yolunu kapatıyor. Fiyat bilgileri yalnızca üyelikle uygulamanın içinde.
  - Uygulamadan fiyat dışa aktarma özelliği tanıtılmıyor; servis ve garanti belgeleri PDF olarak alınıyor.
- **Sonuç:** Otomatik bağlantı kurulmadı.
  - Fixi'den izinli olarak alınan fiyatlar CSV ile içe aktarılır: `node scripts/fiyat-ice-aktar.mjs dosya.csv`. İçe aktarılan tutarlar taslak girer, onaysız yayımlanmaz.
  - Resmî entegrasyon için Fixi'ye (0352 606 05 54, WhatsApp) API veya veri aktarımı sorulabilir. Bu, işletmenin kendi hesabıyla yapılmalı.

## İşletme sahibinden beklenenler (güncel liste)
1. **Fiyatlar:**
   - Taslak fiyat tablosunun onayı (yukarıdaki tablo)
   - Boş kalemlerin tutarları
   - KDV dahil mi, hariç mi
   - Ulaşım kademeleri
2. **Revizyon garantisi:**
   - Mekanik parça ve işçilikte 1 yıl
   - Elektronik parçaların garanti dışı olup olmadığı
3. **Model fotoğrafları:** `/yonetim/gorsel-envanteri/` sayfasındaki "Fotoğraf bekleniyor" listesi.
   - Fotoğraflar `gelen/model-fotolari/` altına `marka-model-on.jpg` adıyla konup `python3 scripts/model-foto.py` çalıştırılır.
4. **Model desteği:** Hizmet vermediğiniz veya parça bulamadığınız bir model varsa bildirin. O modelin sayfasından "hizmet veriyoruz" ifadesi kaldırılır.
5. **Belgeler:** atromiX, Nitron ve Nitron Plus kılavuzları elinizdeyse PDF olarak paylaşın.
6. **Fixi:** Üyeliğiniz varsa, uygulamadaki parça ve hizmet fiyatlarını izinli şekilde CSV veya Excel olarak paylaşın.
