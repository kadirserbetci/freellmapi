# kombi724ankara-medya

Kombi 7/24 Ankara için paylaşım görselleri, banner ve tanıtım videoları (Remotion).
Sitenin yayınına (Netlify, `kombi724ankara/`) dahil değildir.

```console
npm install
npm run dev        # Remotion Studio
npm run paylasim   # out/paylasim-test.png (1200×630)
```

- Renkler `src/marka.ts` dosyasında. Kaynakları `kombi724ankara/src/assets/css/site.css` içindeki `:root` belirteçleri.
- Logo, yazı tipi (Archivo, OFL) ve çizim `public/` klasöründe. Hepsi sitenin kendi dosyalarının kopyası.
- Bulut oturumunda Remotion kendi tarayıcısını indiremezse Playwright'ın tarayıcısını verin:
  `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
- Lisans: bireyler ve en fazla 3 çalışanlı şirketler ücretsiz kullanabilir (ticari kullanım dahil). Daha büyük kâr amaçlı şirketler Company License almalıdır: https://www.remotion.dev/docs/license
