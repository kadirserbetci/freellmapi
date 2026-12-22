// Özel Claude önizlemesi (node src/build.mjs --preview → preview/).
// Önizleme yayını dosya sayısıyla sınırlıdır: her şablondan örnek sayfalar alınır, yalnız bu sayfaların kullandığı
// görseller (en geniş WebP) kopyalanır. CSS, betikler ve 3D dosyaları göreli adresle ayrı dosya olarak gider.
// Önizlemeye alınmayan sayfaların bağlantıları işaretlenir; panel betiği (scripts/onizleme/panel.js) bunu ziyaretçiye söyler.
import { posix } from 'node:path';

const KBM = '/kombi-teknik-bilgi-merkezi/';
const YASAL_YOK = ['cerez-politikasi', 'kullanim-sartlari', 'yasal-bilgiler', 'gorsel-kaynaklari'];

/** Önizlemeye girecek sayfa adresleri. bagli: her durumda alınacaklar (ana sayfanın bağlantı verdikleri).
 *  yalniz: verilirse yalnız bu adresler (tasarım sürerken küçük ara önizleme: --sayfalar=/,/servis-kaydi/). */
export function onizlemeSec(pages, bagli, yalniz) {
  if (yalniz) return new Set(pages.map((p) => p.path).filter((p) => yalniz.includes(p)));
  const sayac = {};
  const ilk = (k, n) => (sayac[k] = (sayac[k] || 0) + 1) <= n;
  return new Set(pages.map((p) => p.path).filter((p) => {
    if (p === '/404.html' || p.startsWith('/yonetim/')) return false;
    const [a, b, c] = p.split('/').filter(Boolean);
    if (p.startsWith(KBM) && c) return bagli.has(p) || ilk('kb:' + b, 1);
    if (a === 'blog' && b === 'kategori') return ilk('kategori', 2);
    if (a === 'blog' && b) return b !== 'sayfa' && (bagli.has(p) || ilk('blog', 4));
    if (a === 'bolgeler' && c) return /^(cankaya|kecioren|yenimahalle)-/.test(b) && ilk('semt:' + b, 1);
    if (YASAL_YOK.includes(a)) return false;
    return true;
  }));
}

const dosya = (p) => (p.endsWith('.html') ? p.slice(1) : posix.join(p.slice(1), 'index.html'));

/** Kök-göreli adresleri dosya-göreli yapar; önizlemede olmayan sayfa bağlantılarını işaretler. */
export function goreli(html, path, dahil, sayfalar) {
  const dir = posix.dirname('/' + dosya(path));
  const cevir = (url) => {
    if (!url.startsWith('/') || url.startsWith('//')) return url;
    const [, p, q = '', h = ''] = url.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
    let hedef = p.endsWith('/') ? p + 'index.html' : p;
    if (!/\.[a-z0-9]+$/i.test(hedef)) hedef += '/index.html';
    return (posix.relative(dir, hedef) || posix.basename(hedef)) + q + h;
  };
  return html
    .replace(/<a\b([^>]*?)\shref="(\/[^"#?]*)([^"]*)"/g, (m, on, p, ek) =>
      sayfalar.has(p) && !dahil.has(p) ? `<a${on} href="#" data-onizleme-yok` : `<a${on} href="${cevir(p + ek)}"`)
    .replace(/(\s(?:href|src|action|poster|data-motor|data-model|data-doku|data-sistem))="(\/[^"]*)"/g, (m, a, url) => `${a}="${cevir(url)}"`)
    .replace(/(\sdata-js)="([^"]*)"/g, (m, a, l) => `${a}="${l.split(' ').map(cevir).join(' ')}"`);
}

/** Sayfa HTML'ini önizleme biçimine getirir. */
export function onizlemeSayfa(html, path, dahil, sayfalar) {
  const kok = (posix.relative(posix.dirname('/' + dosya(path)), '/') || '.') + '/';
  let h = html
    .replace(/<link rel="preload"[^>]+>\n?/g, '')
    .replace(/<link rel="manifest"[^>]+>\n?/, '')
    .replace(/<source[^>]*type="image\/avif"[^>]*>/g, '')
    .replace(/<source[^>]*type="image\/webp"[^>]*srcset="([^"]*)"[^>]*>/g, (m, set) => { // sanat yönetimi (telefon/geniş) korunur
      const media = (m.match(/media="([^"]*)"/) || [])[1];
      return media ? `<source media="${media}" type="image/webp" srcset="${set.split(', ').pop().split(' ')[0]}">` : '';
    })
    .replace(/(<img\b[^>]*?) srcset="[^"]*"/g, '$1').replace(/(<img\b[^>]*?) sizes="[^"]*"/g, '$1')
    .replace('<html lang="tr"', `<html lang="tr" data-env="preview" data-kok="${kok}" data-sayfa="${path}"`)
    .replace('</head>', '<link rel="stylesheet" href="/assets/onizleme-panel.css">\n</head>')
    .replace('</body>', '<script src="/assets/onizleme-panel.js" defer></script>\n</body>');
  // Tek WebP kalan <source> adresleri de göreli olur
  h = goreli(h, path, dahil, sayfalar).replace(/(<source media="[^"]*" type="image\/webp" srcset=")(\/[^"]*)"/g, (m, on, u) => `${on}${posix.relative(posix.dirname('/' + dosya(path)), u)}"`);
  if (path === '/') h = h.replace(/(<title>[^<]*<\/title>)/, '$1\n<meta name="claude:search" content="Kombi 7/24 Ankara internet sitesinin yeni tasarım önizlemesi. Üç boyutlu kombi, etkileşimli kombi anatomisi, ısıtma sistemi canlandırması, sorun ve hata kodu seçici, servis kaydı formu, marka, bölge ve bilgi merkezi sayfaları. Canlı site değil, yalnız önizlemedir.">');
  return h;
}

/** Sayfaların kullandığı görsel dosyaları (kök-göreli, başında / olmadan). */
export function gorselListesi(htmlHaritasi, css) {
  const set = new Set();
  for (const h of htmlHaritasi) for (const m of h.matchAll(/(?:\.\.\/|\.\/|["(])((?:images|icons)\/[^"'\s,)#?]+)/g)) set.add(m[1]);
  for (const f of [...set]) if (f.startsWith('images/uc-acik-')) set.add(f.replace('acik', 'ayrik')); // sahne3d.js poster kipinde kullanır
  for (const m of css.matchAll(/url\(["']?\/((?:images|icons)\/[^"')]+)/g)) set.add(m[1]);
  return set;
}

/** Panelin sayfa listesi: gruplar hâlinde [ad, adres]. */
export function panelListesi(pages, dahil) {
  const temiz = (t) => String(t || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, '’').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  const grup = (p) => {
    const [a, b] = p.split('/').filter(Boolean);
    return { hizmetler: 'Hizmetler', markalar: 'Markalar', kombiler: 'Markalar', bolgeler: 'Hizmet bölgeleri', blog: 'Blog' }[a]
      || (p.startsWith(KBM) ? 'Bilgi merkezi' : ['kvkk-aydinlatma-metni', 'gizlilik-politikasi', 'cerez-politikasi', 'kullanim-sartlari', 'yasal-bilgiler', 'gorsel-kaynaklari'].includes(a) ? 'Yasal metinler' : 'Ana sayfalar');
  };
  const out = new Map([['Ana sayfalar', []], ['Hizmetler', []], ['Markalar', []], ['Hizmet bölgeleri', []], ['Bilgi merkezi', []], ['Blog', []], ['Yasal metinler', []]]);
  for (const p of pages) {
    if (!dahil.has(p.path)) continue;
    const h1 = temiz((p.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]);
    const ad = p.path === '/' ? 'Ana sayfa' : h1 || temiz((p.html.match(/<title>([^<]*)/) || [])[1]).split(' | ')[0];
    out.get(grup(p.path)).push([ad, dosya(p.path), p.path.split('/').filter(Boolean).length > 2 ? 1 : 0]);
  }
  return [...out].filter(([, l]) => l.length);
}
