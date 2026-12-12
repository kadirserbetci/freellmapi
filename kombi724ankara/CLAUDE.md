# Kombi 7/24 Ankara sitesi

Statik site üreticisi: `node src/build.mjs` → `dist/`. Kontrol: `node tests/check.mjs` ve `node tests/e2e.mjs`.

## Yardımcılar

- **Yeni sayfa veya büyük değişiklik:** önce Superpowers ile beyin fırtınası (`superpowers:brainstorming`), sonra plan (`superpowers:writing-plans`), sonra uygulama.
- **Arayüz ve tasarım:** `frontend-design` becerisi.
- **Görsel ve video** (banner, paylaşım görseli, tanıtım videosu): depo kökündeki `kombi724ankara-medya/` Remotion projesi ve `remotion` eklentisinin becerileri.
  - Bu klasör sitenin yayınına dahil değildir. Çıktılar `out/` klasörüne yazılır ve git'e girmez.
  - Siteye eklenecek bir görsel ayrıca `src/` üzerinden derleme hattına alınır.
- **Hata kodları bölümü yok:** işletme sahibinin kararıyla kaldırıldı (kod sayfaları, kod bulucu, kod tabloları). İşletme sahibi istemedikçe geri eklenmez. Markalar → modeller → servis kaydı akışı kullanılır; eski adresler `_redirects` ile marka sayfalarına gider.
- **İçerik fotoğrafları** (214 adet, `content/foto-plani.mjs`): `node scripts/foto-uret.mjs --saglayici <sdapi|openai-uyumlu|gemini|cloudflare>` üretir. Ardından `node src/build.mjs` her fotoğrafı ilgili bölüme yerleştirir. Ayrıntılar betiğin başında. Yazı, logo veya marka içeren görsel kullanılmaz; hepsi "Temsilî görsel" notuyla gösterilir.
- **Gerçek saha fotoğrafları** (`saha-*`): yalnızca “Sahadan gerçek kareler” bölümlerinde kullanılır (ana sayfa mozaiği, hizmet sayfalarındaki saha bölümü, Hakkımızda galerisi). Diğer bütün görseller yapay zekâ görselidir (`ai-*`, `foto-*`).
- **Petek temizliği yöntemi** (işletme sahibinin bilgisi): petekler basınçlı hava ve suyla tek tek yıkanır, **ilaç/kimyasal kullanılmaz**; tesisat temiz suyla doldurulur, hava en son alınır. Petek temizliği ile kombi bakımı birlikte önerilir. Metinlerde solüsyon, kimyasal veya inhibitör ekleme anlatılmaz.
- **Sahadan gerçek kareler sayfası** (`/sahadan-kareler/`): tüm saha fotoğrafları kırpılmadan (`saha-*-tam`) gösterilir; yeni saha fotoğrafı eklenirse buraya da eklenir.
- **Küçük düzeltmeler** (metin, tek CSS kuralı, basit hata): ağır iş akışına girme. Doğrudan düzelt ve `node tests/check.mjs` ile doğrula.

## İletişim kuralı

- Arama ve mesaj yalnızca WhatsApp'tan yapılır. Sitede hiçbir `tel:` bağlantısı olmaz.
- Telefon numarası görünür. Dokunulduğunda WhatsApp hattına (wa.me) yönlendirir.
- "WhatsApp'tan Ara" düğmesi sohbeti açar. Sesli arama, sohbetteki telefon simgesinden yapılır.
- 187 ve 112 gibi acil numaralar düz metin olarak yazılır, bağlantı olmaz. Bu, işletme sahibinin kararıdır.
- `tests/check.mjs` ve `tests/e2e.mjs` bu kuralı denetler.

## Yayın kuralı

- Vercel'e (ve diğer barındırma hizmetlerine) yükleme, işletme sahibi açıkça "Vercel'den yükle" diyene kadar yapılmaz; anahtar harcanmaz.
- Ara önizlemeler yalnızca Claude önizlemesine (artifact) gönderilir. Canlı siteye (kombi724ankara.com) onaysız dokunulmaz.
