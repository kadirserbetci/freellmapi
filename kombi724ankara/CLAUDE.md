# Kombi 7/24 Ankara sitesi

Statik site üreticisi: `node src/build.mjs` → `dist/`. Kontrol: `node tests/check.mjs` ve `node tests/e2e.mjs`.

## Yardımcılar

- **Yeni sayfa veya büyük değişiklik:** önce Superpowers ile beyin fırtınası (`superpowers:brainstorming`), sonra plan (`superpowers:writing-plans`), sonra uygulama.
- **Arayüz ve tasarım:** `frontend-design` becerisi.
- **Görsel ve video** (banner, paylaşım görseli, tanıtım videosu): depo kökündeki `kombi724ankara-medya/` Remotion projesi ve `remotion` eklentisinin becerileri.
  - Bu klasör sitenin yayınına dahil değildir. Çıktılar `out/` klasörüne yazılır ve git'e girmez.
  - Siteye eklenecek bir görsel ayrıca `src/` üzerinden derleme hattına alınır.
- **İçerik fotoğrafları** (214 adet, `content/foto-plani.mjs`): `node scripts/foto-uret.mjs --saglayici <sdapi|openai-uyumlu|gemini|cloudflare>` üretir. Ardından `node src/build.mjs` her fotoğrafı ilgili bölüme yerleştirir. Ayrıntılar betiğin başında. Yazı, logo veya marka içeren görsel kullanılmaz; hepsi "Temsilî görsel" notuyla gösterilir.
- **Küçük düzeltmeler** (metin, tek CSS kuralı, basit hata): ağır iş akışına girme. Doğrudan düzelt ve `node tests/check.mjs` ile doğrula.
