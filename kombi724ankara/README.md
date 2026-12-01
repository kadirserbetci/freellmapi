# Kombi 7/24 Ankara — internet sitesi (v2)

kombi724ankara.com için yeniden tasarlanmış statik site, servis kayıt sistemi ve testler.

- **41 sayfa**: ana sayfa, 11 hizmet sayfası, 9 ilçe sayfası, 7 blog yazısı, hizmet ve bölge özetleri, Hakkımızda, İletişim, Servis Kaydı, SSS, 4 yasal metin, teşekkür ve 404 sayfası.
- **Bağımlılık yok**: Derleme yalnızca Node.js 18+ ile çalışır (`npm install` gerekmez).
- **Mevcut adresler korundu**: `/hizmetler/…`, `/bolgeler/…`, `/blog/…` adresleri aynı kaldı; yeni ve alternatif adresler `_redirects` ile 301 yönlendirilir.

## Klasör yapısı

```
src/config.mjs            İşletme bilgileri (telefon, adres, saatler, GA4 ve Search Console kimlikleri, KVKK bilgileri)
src/content/              Hizmet, ilçe, SSS ve yasal sayfa içerikleri
src/content/blog/*.md     Blog yazıları — yeni yazı için bu klasöre .md dosyası eklemek yeterli
src/templates/            Sayfa şablonları, bileşenler, simgeler ve teknik illüstrasyonlar
src/assets/               CSS, JS, fontlar (Archivo, OFL lisanslı), işlenmiş fotoğraflar, logo ve simgeler
src/images-src/           İşletmenin kendi saha fotoğraflarının orijinalleri
netlify/functions/        Servis kaydı doğrulama fonksiyonu (POST /api/servis-kaydi)
dist/                     Yayına hazır site (Netlify'a yüklenecek klasör)
scripts/                  Görsel işleme, logo/OG görseli üretimi, yerel test sunucusu
tests/                    Statik kontroller, fonksiyon testleri, tarayıcı testleri
```

## Komutlar

```bash
node src/build.mjs              # dist/ klasörünü üretir
node src/build.mjs --preview    # preview/ (göreli bağlantılı önizleme kopyası)
node scripts/serve.mjs 8888     # Netlify benzeri yerel sunucu: http://localhost:8888
node tests/check.mjs            # kırık bağlantı, başlık/açıklama tekrarı, H1, şema, sitemap kontrolleri
node tests/function.test.mjs    # sunucu fonksiyonu testleri
node tests/e2e.mjs              # tarayıcı testleri (Playwright gerekir)
python3 scripts/images.py       # saha fotoğraflarını yeniden işler (Pillow gerekir)
node scripts/brand.mjs          # logo PNG'leri, favicon ve paylaşım görselini yeniden üretir (Playwright gerekir)
```

## Yayına alma (Netlify)

Mevcut site Netlify'da barınıyor. İki yol var:

**A) Git bağlantılı dağıtım (önerilen — fonksiyon da yayına girer)**
Netlify → Site configuration → Build & deploy:
- Base directory: `kombi724ankara`
- Build command: `node src/build.mjs`
- Publish directory: `kombi724ankara/dist`
- Functions directory: `kombi724ankara/netlify/functions`

**B) Komut satırı**
```bash
cd kombi724ankara
npx netlify-cli deploy --dir dist --functions netlify/functions          # önce taslak adreste deneyin
npx netlify-cli deploy --prod --dir dist --functions netlify/functions   # sonra canlıya alın
```

Sürükle-bırak ile yalnızca `dist/` klasörü yüklenirse site ve form çalışır; yalnızca ek sunucu doğrulaması (fonksiyon) devreye girmez.

### Yayından sonra Netlify panelinde yapılacaklar
1. **Forms → Enable form detection** (kapalıysa açın). Form adı: `servis-kaydi`.
2. **Forms → Form notifications → Add notification → Email notification**: servis taleplerinin gideceği e-posta adresini girin.
3. Domain: `kombi724ankara.com` birincil alan adı kalmalı (www → kök 301 zaten çalışıyor).
4. Eski site bir servis çalışanı (`sw.js`) kullanıyordu; yeni `sw.js` eski önbelleği temizleyip kendini kaldırır. Dosyayı silmeyin.

## Doldurulması gereken bilgiler (`src/config.mjs`)
- `email` — mevcut sitede yoktu; eklenirse footer, iletişim ve şemada görünür.
- `analytics.ga4MeasurementId` — GA4 ölçüm kimliği (G-…). Boşken hiçbir analitik kod yüklenmez; doldurulunca çerez onayı çubuğu otomatik çıkar.
- `verification.google` — Search Console HTML etiketi (ya da DNS doğrulaması kullanın).
- `legal.*` — KVKK metinlerindeki veri sorumlusu unvanı, vergi bilgileri, KEP adresi; KVKK metnindeki saklama süresi.
- `social` — gerçek sosyal medya hesapları varsa.

Bilgileri girdikten sonra `node src/build.mjs` ile yeniden derleyin.

## Ölçülen olaylar (GA4 etkinse)
`phone_click`, `whatsapp_click`, `form_cta_click`, `form_view`, `form_open`, `form_submit`, `generate_lead`, `form_validation_error`, `form_submit_error`, `service_page_view`. Form içeriği (ad, telefon vb.) analitiğe gönderilmez.
