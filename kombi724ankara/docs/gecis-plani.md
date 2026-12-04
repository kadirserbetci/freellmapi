# Canlı siteye geçiş planı

Bu plan, mevcut kombi724ankara.com sitesinin bu depodaki yeni sürümle **kontrollü** biçimde değiştirilmesi içindir. Canlı siteye hiçbir değişiklik işletme sahibinin onayı ve gerekli erişimler sağlanmadan yapılmaz.

## 1. Mevcut durum (2026-11-30 tespiti)

- Barındırma: **Netlify** (yanıt başlıklarında `server: Netlify`). `www` adresi kök alan adına 301 ile yönleniyor.
- Mevcut sitenin tam yansısı: `legacy-backup/kombi724ankara.com/` (HTML, CSS, JS, görseller, sitemap, robots). HTTP başlıkları: `legacy-backup/http-basliklari.txt`.
- Eski sitede bir servis çalışanı (`sw.js`) bulunuyor. Yeni sürüm, eski önbellekleri temizleyip kendini kaldıran bir `sw.js` yayımlar; ziyaretçiler eski sürüme takılı kalmaz.

## 2. Adres eşleşmesi (SEO değerinin korunması)

Eski sitemap’teki 24 adresin tamamı yeni sitede karşılanıyor:

| Eski adres | Yeni sitede |
| --- | --- |
| `/`, `/hizmetler/`, 6 hizmet sayfası | Aynı adreste (200) |
| `/bolgeler/` ve 9 ilçe sayfası | Aynı adreste (200) |
| `/hakkimizda/`, `/blog/` | Aynı adreste (200) |
| `/blog/kombi-bakimi-ne-siklikla-yapilmali/`, `/blog/petek-temizligi-ne-zaman-yapilmali/`, `/blog/kis-oncesi-kombi-bakimi/` | Aynı adreste, güncellenmiş içerikle (200) |
| `/blog/kombi-hata-kodlari/` | **301 →** `/kombi-hata-kodlari/` (kaynaklı, marka bazlı hata kodu merkezi) |

Ek 301 kuralları (`dist/_redirects`): kök düzeydeki ilçe adresleri (`/kecioren-kombi-servisi` → `/bolgeler/kecioren-kombi-servisi/`), `/ankara-kombi-servisi` → `/`, eski görsel adresleri, `/tesekkurler/` → `/servis-kaydi/`, kısa adresler (`/hata-kodlari/`, `/bilgi-merkezi/`).

## 3. Yayın öncesi kontrol listesi

| # | Kontrol | Nasıl? | Sorumlu |
| --- | --- | --- | --- |
| 1 | Dosya yedeği | `legacy-backup/` (hazır) + Netlify’da mevcut dağıtımın “Deploys” geçmişinde kalması | Hazır |
| 2 | Veritabanı yedeği | Eski ve yeni sitede veritabanı yok; form verisi WhatsApp’a gider | Gerekmez |
| 3 | Netlify erişimi | Site sahibinin Netlify hesabına ekip üyesi olarak erişim veya dağıtımı sahibin yapması | **İşletme** |
| 4 | DNS ve alan adı | Alan adının Netlify’a bağlı kaldığını doğrulama (değişiklik gerekmiyor) | İşletme / geliştirici |
| 5 | SSL | Netlify sertifikasının geçerli olduğunu doğrulama (HSTS zaten etkin) | Geliştirici |
| 6 | Önizleme dağıtımı | Yeni sürümü önce **Deploy Preview** (taslak adres) olarak yayınlayıp telefonda, iPad’de ve masaüstünde kontrol | Geliştirici + işletme |
| 7 | Form testi | Önizleme adresinde formu doldurup WhatsApp’ta mesajın doğru numaraya ve doğru biçimde geldiğini görmek | İşletme |
| 8 | Telefon ve WhatsApp | Tüm ara/WhatsApp düğmelerinin 0535 721 21 90 numarasına gittiğini doğrulama (otomatik test + elle deneme) | Geliştirici + işletme |
| 9 | Yönlendirmeler | Bölüm 2’deki adreslerin önizlemede 200/301 döndüğünü kontrol (`curl -I`) | Geliştirici |
| 10 | Sitemap | `/sitemap.xml` ve `/robots.txt` erişilebilir; Search Console’a gönderilecek | Geliştirici |
| 11 | Yasal metinler | KVKK, gizlilik ve çerez metinlerindeki “işletme tarafından doldurulacak” alanların tamamlanması ve hukuki gözden geçirme | **İşletme** |
| 12 | Analitik | GA4 ölçüm kimliği (varsa) `src/config.mjs` içine eklenir; yoksa site analitiksiz çalışır | İşletme |
| 13 | Search Console | Doğrulama kodu `src/config.mjs` → `verification.google`; yayın sonrası sitemap gönderimi | İşletme + geliştirici |

## 4. Yayın adımları

1. `npm run build && npm test` (tüm statik kontroller geçmeli) ve `npm run test:e2e`.
2. Netlify’da site ayarları: **Base directory** `kombi724ankara`, **Build command** `node src/build.mjs`, **Publish directory** `dist` (netlify.toml ile aynı).
3. Değişiklikleri bir dal (branch) olarak Netlify’a bağlayıp **Deploy Preview** oluşturma; Bölüm 3’teki 6–10. maddelerin önizleme adresinde kontrolü.
4. İşletme onayı.
5. Ana dala birleştirme veya `netlify deploy --prod --dir dist` ile yayın.
6. Yayın sonrası 30 dakika içinde: ana sayfa, 3 hizmet sayfası, 3 bilgi merkezi sayfası, form ve yönlendirmelerin canlıda kontrolü.

## 5. Geri dönüş (rollback)

Netlify her dağıtımı saklar. Bir sorun görülürse **Deploys → önceki dağıtım → “Publish deploy”** ile birkaç saniyede eski sürüme dönülür. `legacy-backup/` klasörü ayrıca bağımsız bir yedek olarak depoda durur.

## 6. Yayın sonrası ilk iki hafta

- Search Console’da kapsam (dizin) raporu ve 404 hataları günlük kontrol.
- Google İşletme Profili adının site adıyla uyumlu hale getirilmesi ve “beyaz eşya” ifadesinin kaldırılması (bkz. `research/seo-arastirmasi.md`).
- Gelen WhatsApp taleplerinde formdan gelen mesaj biçiminin işletme için kullanışlı olup olmadığının değerlendirilmesi.
