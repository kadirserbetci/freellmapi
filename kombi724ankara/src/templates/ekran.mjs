// Ana sayfa kod bulucu: kombi ön paneli gibi çizilmiş 7 segmentli ekran.
// Örnek kodlar doğrulanmış kod verisinden gelir; anlam metni veriden aynen alınır, uydurulmaz.
// Ekran sunucuda ilk kodla çizilir; site.js sıradaki kodları aynı hücrelerde segmentleri yakıp söndürerek gösterir.
import { brands } from '../../content/hata-kodlari.mjs';
import { codePath } from '../../content/bilgi-merkezi.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon } from './icons.mjs';

// a üst, b sağ üst, c sağ alt, d alt, e sol alt, f sol üst, g orta. site.js içindeki tabloyla aynı tutulmalı.
export const SEG = {
  0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg',
  A: 'abcefg', B: 'cdefg', C: 'adef', D: 'bcdeg', E: 'adefg', F: 'aefg', H: 'bcefg', L: 'def', P: 'abefg', U: 'bcdef', Y: 'bcdfg', '-': 'g',
};
const HUCRE = 4;

/** "F.28" → [{ ch: 'F', dp: true }, { ch: '2' }, { ch: '8' }] ; çizilemeyen kodda null */
export const harfler = (kod, hucre = HUCRE) => {
  const out = [];
  for (const ch of kod.toUpperCase()) {
    if (ch === '.') { if (!out.length) return null; out[out.length - 1].dp = true; continue; }
    if (!(ch in SEG)) return null;
    out.push({ ch, dp: false });
  }
  return out.length && out.length <= hucre ? out : null;
};

// Hücre geometrisi (birim: viewBox)
const W = 40, H = 72, T = 8, G = 1.6, ADIM = W + 16;
const yatay = (yc, x0, x1) => `${x0},${yc} ${x0 + T / 2},${yc - T / 2} ${x1 - T / 2},${yc - T / 2} ${x1},${yc} ${x1 - T / 2},${yc + T / 2} ${x0 + T / 2},${yc + T / 2}`;
const dikey = (xc, y0, y1) => `${xc},${y0} ${xc + T / 2},${y0 + T / 2} ${xc + T / 2},${y1 - T / 2} ${xc},${y1} ${xc - T / 2},${y1 - T / 2} ${xc - T / 2},${y0 + T / 2}`;
const L0 = T / 2, R0 = W - T / 2, U0 = T / 2, M0 = H / 2, A0 = H - T / 2;
const PARCA = {
  a: yatay(U0, L0 + G, R0 - G), g: yatay(M0, L0 + G, R0 - G), d: yatay(A0, L0 + G, R0 - G),
  f: dikey(L0, U0 + G, M0 - G), b: dikey(R0, U0 + G, M0 - G), e: dikey(L0, M0 + G, A0 - G), c: dikey(R0, M0 + G, A0 - G),
};

/** 7 segmentli kod: HUCRE hücre, kod sağa yaslı; sönük segmentler de çizilir (gerçek LCD gibi). */
export const yediSegment = (kod, { cls = 'lcd__kod', etiket = '', hucre = HUCRE } = {}) => {
  const hs = harfler(kod, hucre) || [];
  const bos = hucre - hs.length;
  const hucreler = Array.from({ length: hucre }, (_, i) => hs[i - bos] || { ch: '', dp: false });
  const g = hucreler.map((h, i) => {
    const yanan = SEG[h.ch] || '';
    const seg = Object.entries(PARCA).map(([s, p]) => `<polygon data-s="${s}" class="seg${yanan.includes(s) ? ' on' : ''}" points="${p}"/>`).join('');
    return `<g data-h="${i}" transform="translate(${i * ADIM} 0) skewX(-6)">${seg}<circle data-s="dp" class="seg${h.dp ? ' on' : ''}" cx="${W + 7}" cy="${A0}" r="${T / 2 + .6}"/></g>`;
  }).join('');
  return `<svg class="${cls}" viewBox="-6 -2 ${hucre * ADIM + 4} ${H + 4}" role="img" aria-label="${esc(etiket || kod)}">${g}</svg>`;
};

// Her markadan bir örnek kod: çizilebilen ilk yaygın kod (ateşleme, su basıncı, aşırı ısınma…)
const TERCIH = { vaillant: 'F.28', baymak: 'E01', bosch: 'EA', buderus: '6A', ariston: '101', ferroli: 'A01', protherm: 'F.22', eca: 'E02', alarko: 'E02', demirdokum: 'F.29' };
export const ornekKodlar = () => {
  const out = [];
  for (const b of brands) {
    if (!b.verified || !b.codes?.length) continue;
    const c = b.codes.find((x) => x.code === TERCIH[b.slug]);
    if (!c || !harfler(c.code)) continue;
    out.push({ marka: b.name, kod: c.code, anlam: c.meaning, yol: codePath(b.slug, c.code, '') });
  }
  return out;
};

/** Ana sayfa kod bulucu yanındaki kombi paneli */
export const kombiEkrani = () => {
  const liste = ornekKodlar();
  if (!liste.length) return '';
  const ilk = liste[0];
  return html`<figure class="lcd" data-ekran aria-label="Kombi ekranında örnek hata kodları">
  <div class="lcd__govde" aria-hidden="true">
    <div class="lcd__cam">
      <div class="lcd__ust"><span class="lcd__ikon lcd__ikon--hata">${icon('alert', 'ico')}</span><span class="lcd__ikon">${icon('radiator', 'ico')}</span><span class="lcd__ikon">${icon('tap', 'ico')}</span><span class="lcd__ikon lcd__ikon--alev">${icon('flame', 'ico')}</span></div>
      ${yediSegment(ilk.kod, { etiket: `${ilk.marka} ${ilk.kod}` })}
      <div class="lcd__alt"><span class="lcd__basinc">${yediSegment('1.5', { cls: 'lcd__bar', hucre: 2 })}<small>bar</small></span><span class="lcd__durum">Arıza</span></div>
    </div>
    <div class="lcd__dugmeler"><span class="lcd__led"></span><span class="lcd__reset"></span><span class="lcd__topuz"></span><span class="lcd__topuz"></span></div>
  </div>
  <figcaption class="lcd__yazi" aria-live="polite">
    <span class="lcd__marka">${esc(ilk.marka)} kombilerde <strong>${esc(ilk.kod)}</strong></span>
    <span class="lcd__anlam">${esc(ilk.anlam)}</span>
    <a class="lcd__git" href="${esc(ilk.yol)}">Kod sayfasını açın${icon('chev-r', 'ico ico--sm')}</a>
  </figcaption>
  <ul class="lcd__liste" hidden>${liste.map((x) => html`<li><a href="${esc(x.yol)}" data-marka="${esc(x.marka)}" data-kod="${esc(x.kod)}" data-anlam="${esc(x.anlam)}">${esc(x.marka)} ${esc(x.kod)}</a></li>`)}</ul>
</figure>`;
};
