// Blog yazıları için özgün kapak tasarımları (satır içi SVG).
// Kendi Gemini görseli olmayan yazılarda kullanılır; her yazı slug'ından türetilen sabit bir tohumla
// renk açısı, çizim konumu ve gösterge ibresi değişir. Böylece her kapak farklıdır ve her derlemede aynı çıkar.
// Görünüm alanı 1600×1000; metin ve çizim 4:3 ile 16:9 kırpmalarında da görünecek güvenli alanda (x 200–1400, y 90–910) durur.
import { esc } from '../lib/html.mjs';
import { blogCategoryBySlug } from '../../content/blog-kategorileri.mjs';

// [koyu ton, ikinci ton, vurgu rengi, simge]
const PALETTE = {
  'kombi-arizalari': ['#0b2545', '#7a2412', '#ff7a45', 'alert'],
  'kombi-bakimi': ['#0b2545', '#0f5257', '#5fd0b5', 'wrench'],
  'kombi-kullanimi': ['#0b2545', '#1d4e89', '#7cc4ff', 'gauge'],
  'kombi-parcalari': ['#13213a', '#3d4f66', '#ffb347', 'gear'],
  'kombi-hata-kodlari': ['#0b2545', '#5c1f2e', '#ff7a7a', 'code'],
  'kombi-markalari': ['#0b2545', '#2d3a6b', '#b8c4ff', 'tag'],
  'petek-temizligi': ['#0b2545', '#0d5c75', '#6fe3ff', 'radiator'],
  'kalorifer-tesisati': ['#1a2238', '#4a3b2a', '#f2b880', 'pipe'],
  'enerji-verimliligi': ['#0b2545', '#1f5c3a', '#8fe3a0', 'leaf'],
  'teknik-bilgiler': ['#101a2e', '#33415c', '#c3d1e6', 'book'],
  'kombi-karsilastirmalari': ['#0b2545', '#4b2c5e', '#d6a8ff', 'cycle'],
  'mevsimsel-bakim-rehberleri': ['#0b2545', '#6b4a12', '#ffd166', 'calendar'],
};

const seedOf = (s) => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rnd = (seed, i) => ((Math.imul(seed ^ (i * 2654435761), 2246822519) >>> 0) % 1000) / 1000;

/** Başlığı en fazla 4 satıra böler (satır başına ~20 karakter). Sığmazsa iki nokta veya soru işaretinden önceki
 *  ana başlık kullanılır; kapakta yarım kalmış ("…") başlık görünmez. */
function wrap(title, max = 20, lines = 4) {
  const parca = (t) => { const o = []; let c = ''; for (const w of t.split(/\s+/)) { if ((c + ' ' + w).trim().length > max && c) { o.push(c); c = w; } else c = (c + ' ' + w).trim(); } if (c) o.push(c); return o; };
  const tam = parca(title);
  if (tam.length <= lines) return tam;
  const ana = title.match(/^[^:?]+[?]?/)?.[0].trim();
  if (ana && ana !== title && parca(ana).length <= lines) return parca(ana);
  return kes(title, max, lines);
}
function kes(title, max, lines) {
  const out = []; let cur = '';
  for (const w of title.split(/\s+/)) {
    if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) out.push(cur);
  if (out.length > lines) { out.length = lines; out[lines - 1] = out[lines - 1].replace(/[\s,.:;!?]*$/, '') + '…'; }
  return out;
}

/** Yazıya özel kapak. `label` verilirse görsel olarak ekran okuyucuya açıklanır, verilmezse gizlenir. */
export function coverArt(p, { label, uid = '' } = {}) {
  const cat = blogCategoryBySlug[p.category] || { name: 'Blog' };
  const [c1, c2, acc, ico] = PALETTE[p.category] || PALETTE['teknik-bilgiler'];
  const seed = seedOf(p.slug);
  const id = `k${(seed % 1e7).toString(36)}${uid}`;
  const angle = Math.round(rnd(seed, 1) * 60 + 20);
  const cx = Math.round(1150 + rnd(seed, 2) * 90);
  const needle = Math.round(-60 + rnd(seed, 3) * 120);
  const ringX = Math.round(1260 + rnd(seed, 4) * 120), ringY = Math.round(150 + rnd(seed, 5) * 80);
  const lines = wrap(p.title);
  const fs = lines.length > 3 ? 62 : 70, lh = lines.length > 3 ? 78 : 88;
  const y0 = 470 - ((lines.length - 1) * lh) / 2;
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"';
  const pipes = [-100, -50, 0, 50, 100].map((dx) => `<path d="M${cx + dx} 650v150"/><circle cx="${cx + dx}" cy="730" r="9"/>`).join('');
  return `<svg class="coverart" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" ${a11y}>
<defs>
  <linearGradient id="${id}g" gradientTransform="rotate(${angle} .5 .5)"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
  <pattern id="${id}p" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0v64" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="2"/></pattern>
  <radialGradient id="${id}r" cx="${ringX / 1600}" cy="${ringY / 1000}" r=".55"><stop offset="0" stop-color="${acc}" stop-opacity=".28"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1600" height="1000" fill="url(#${id}g)"/>
<rect width="1600" height="1000" fill="url(#${id}p)"/>
<rect width="1600" height="1000" fill="url(#${id}r)"/>
<g fill="none" stroke="${acc}" stroke-width="3" opacity=".22">${[90, 160, 230].map((r) => `<circle cx="${ringX}" cy="${ringY}" r="${r}"/>`).join('')}</g>
<g fill="none" stroke="${acc}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".6">
  <rect x="${cx - 24}" y="130" width="48" height="80" rx="8"/>
  <rect x="${cx - 160}" y="210" width="320" height="440" rx="30"/>
  <rect x="${cx - 90}" y="270" width="180" height="64" rx="10"/>
  <circle cx="${cx - 60}" cy="390" r="18"/><circle cx="${cx}" cy="390" r="18"/><circle cx="${cx + 60}" cy="390" r="18"/>
  <circle cx="${cx}" cy="530" r="62"/>
  <path d="M${cx} 530l${Math.round(Math.sin((needle * Math.PI) / 180) * 46)} ${-Math.round(Math.cos((needle * Math.PI) / 180) * 46)}"/>
  <path d="M${cx - 40} 560h80" opacity=".6"/>
  ${pipes}
</g>
<g transform="translate(200 ${y0 - 250})">
  <circle cx="44" cy="44" r="44" fill="${acc}" fill-opacity=".16" stroke="${acc}" stroke-opacity=".5" stroke-width="2"/>
  <use href="#i-${ico}" x="18" y="18" width="52" height="52" fill="none" stroke="${acc}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="112" y="56" fill="${acc}" font-size="30" font-weight="700" letter-spacing="5">${esc(cat.name.toLocaleUpperCase('tr'))}</text>
</g>
<text fill="#fff" font-size="${fs}" font-weight="800" letter-spacing="-1">${lines.map((l, i) => `<tspan x="200" y="${Math.round(y0 + i * lh)}">${esc(l)}</tspan>`).join('')}</text>
<rect x="200" y="842" width="72" height="8" rx="4" fill="#e03400"/>
<text x="292" y="852" fill="#fff" fill-opacity=".72" font-size="28" font-weight="700" letter-spacing="6">KOMBİ 7/24 ANKARA · BİLGİ</text>
</svg>`;
}
