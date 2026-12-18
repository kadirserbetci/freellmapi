import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

// Sitenin yazı tipi (Archivo, OFL). Türkçe karakterler ayrı dosyada; site.css ile aynı aralıklar.
const yuzler = [
  {
    dosya: "fonts/archivo-tr-latin.woff2",
    aralik: "U+0000-00FF, U+0131, U+2010-203A, U+2122, U+2190-2193, U+2212",
  },
  { dosya: "fonts/archivo-tr-ext.woff2", aralik: "U+011E-011F, U+0130, U+015E-015F, U+20BA" },
];

const bekle = delayRender("Archivo yazı tipi yükleniyor");

Promise.all(
  yuzler.map(async ({ dosya, aralik }) => {
    const yuz = new FontFace("Archivo", `url(${staticFile(dosya)}) format("woff2")`, {
      weight: "400 800",
      stretch: "100% 125%",
      unicodeRange: aralik,
    });
    document.fonts.add(await yuz.load());
  }),
)
  .then(() => continueRender(bekle))
  .catch((err) => cancelRender(err));

export const YAZI_TIPI = '"Archivo", "Helvetica Neue", Arial, sans-serif';
