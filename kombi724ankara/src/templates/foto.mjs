// Yapay zekâ fotoğraflarını sayfaların ilgili bölümlerine yerleştirir.
// Plan: content/foto-plani.mjs · Üretilen fotoğrafların kaydı: src/content/ai-gorseller.json ("foto:<yol>#<bölüm>" hedefi).
// Fotoğraf yalnızca üretilip işlendiyse (manifest'te varsa) görünür; üretilmemiş fotoğraf sayfayı değiştirmez.
import { aiImages } from '../content/ai-hedefler.mjs';
import { esc } from '../lib/html.mjs';
import { imageManifest, img } from './components.mjs';

const ONEK = 'foto:';
let sayfaya = null;
const indeks = () => {
  if (sayfaya) return sayfaya;
  sayfaya = {};
  for (const g of aiImages) {
    if (!imageManifest[g.name]) continue;
    for (const t of g.targets || []) {
      if (!t.startsWith(ONEK)) continue;
      const [yol, bolum] = t.slice(ONEK.length).split('#');
      (sayfaya[yol] ||= []).push({ name: g.name, alt: g.title, bolum });
    }
  }
  return sayfaya;
};

const SIZES = '(min-width: 1100px) 720px, (min-width: 700px) 80vw, 92vw';
const figur = (f) =>
  `<figure class="foto">${img(f.name, f.alt, { sizes: SIZES })}<figcaption>${esc(f.alt)}<span class="foto__not">Temsilî görsel · yapay zekâ ile üretildi</span></figcaption></figure>`;

/** Sayfa HTML'ine o sayfaya atanmış fotoğrafları ekler. Bölüm başlığından sonraki ilk paragrafın altına;
 *  başlığın hemen ardından liste, not kutusu veya tablo geliyorsa başlığın altına. */
export function fotolariYerlestir(yol, html) {
  const liste = indeks()[yol];
  if (!liste) return html;
  for (const f of liste) {
    const m = new RegExp(`<h2[^>]*\\sid="${f.bolum}"[^>]*>[\\s\\S]*?</h2>`).exec(html);
    if (!m) continue;
    const bas = m.index + m[0].length;
    const sonraki = html.indexOf('<h2', bas);
    const bolum = html.slice(bas, sonraki === -1 ? html.length : sonraki);
    const pSonu = bolum.indexOf('</p>');
    const engeller = ['<aside', '<div', '<table', '<figure', '<ul', '<ol', '<section'].map((t) => bolum.indexOf(t)).filter((i) => i !== -1);
    const ilkEngel = engeller.length ? Math.min(...engeller) : Infinity;
    const yer = pSonu !== -1 && pSonu < ilkEngel ? bas + pSonu + 4 : bas;
    html = html.slice(0, yer) + figur(f) + html.slice(yer);
  }
  return html;
}

/** Testler ve rapor için: kaç fotoğraf yerleşebilir durumda */
export const yerlesebilirFotoSayisi = () => Object.values(indeks()).reduce((n, l) => n + l.length, 0);
