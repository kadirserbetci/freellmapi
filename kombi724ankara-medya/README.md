# kombi724ankara-medya

Kombi 7/24 Ankara için paylaşım görselleri, banner ve tanıtım videoları (Remotion).
Sitenin yayınına (Netlify, `kombi724ankara/`) dahil değildir.

```console
npm install
npm run dev        # Remotion Studio
npm run paylasim   # out/paylasim-test.png (1200×630)
npm run whatsapp   # WhatsApp Business: 2 kapak seçeneği (1920×1080), profil (1080×1080) ve önizlemeler
```

- Renkler `src/marka.ts` dosyasında. Kaynakları `kombi724ankara/src/assets/css/site.css` içindeki `:root` belirteçleri.
- Logo, yazı tipi (Archivo, OFL) ve çizim `public/` klasöründe. Hepsi sitenin kendi dosyalarının kopyası.
- Bulut oturumunda Remotion kendi tarayıcısını indiremezse Playwright'ın tarayıcısını verin:
  `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
- Lisans: bireyler ve en fazla 3 çalışanlı şirketler ücretsiz kullanabilir (ticari kullanım dahil). Daha büyük kâr amaçlı şirketler Company License almalıdır: https://www.remotion.dev/docs/license

## WhatsApp Business görselleri

- Kapak 16:9 hazırlanır; iPhone'da yaklaşık 2,28:1 oranında orta bant görünür ve profil dairesi bandın alt ortasına biner.
- Ölçüler `src/WhatsAppKapak.tsx` başındaki `BANT` ve `PROFIL_DAIRESI` sabitlerinde. Güvenli alanı görmek için `WhatsAppKapakGuvenliAlan` görselini alın.
- WhatsApp görselleri işletmenin WhatsApp adına göre "Kombi Beyaz Eşya Ankara" yazar; bu metinler yalnızca WhatsApp içindir, siteye girmez. Fiyat ve "yetkili" ifadesi yoktur.
- `public/teknisyen-whatsapp.jpg`: sitenin ana görselinin kopyası. Üniformadaki yazılar yalnızca bu kopyada silindi, koldaki armaya logo işareti kondu. Sitedeki görsel değişmedi.
