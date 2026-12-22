// Siteye özel çizilmiş simgeler ve teknik illüstrasyonlar (SVG).
// Simgeler bir "sprite" içinde bir kez tanımlanır, <use> ile çağrılır.


const S = (id, body, vb = '0 0 24 24') => `<symbol id="i-${id}" viewBox="${vb}">${body}</symbol>`;

export const sprite = `<svg class="sprite" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
<defs>
${S('phone', '<path d="M5.2 3.5h3l1.6 4.1-2 1.3a11.3 11.3 0 0 0 5.3 5.3l1.3-2 4.1 1.6v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2Z"/>')}
${S('whatsapp', '<path fill="currentColor" stroke="none" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41"/>')}
${S('instagram', '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>')}
${S('facebook', '<path d="M14.5 21v-7.6h2.7l.4-3.1h-3.1V8.5c0-.9.3-1.5 1.6-1.5h1.7V4.3a22 22 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2H8.7v3.1h2.7V21"/>')}
${S('tiktok', '<path d="M14 3.5v11.2a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3.5c.4 2.6 2.2 4.3 5 4.5"/>')}
${S('form', '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4"/><path d="m9 13 2 2 4-4"/>')}
${S('pin', '<path d="M19 10c0 5-7 11.5-7 11.5S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>')}
${S('clock', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>')}
${S('chev-r', '<path d="m9.5 6 6 6-6 6"/>')}
${S('chev-l', '<path d="m14.5 6-6 6 6 6"/>')}
${S('chev-d', '<path d="m6 9.5 6 6 6-6"/>')}
${S('check', '<path d="m5 12.5 4.5 4.5L19 7.5"/>')}
${S('shield', '<path d="M12 21.5s7.5-3.6 7.5-9.5V5.6L12 2.8 4.5 5.6V12c0 5.9 7.5 9.5 7.5 9.5Z"/><path d="m8.8 12 2.2 2.2 4.3-4.4"/>')}
${S('menu', '<path d="M4 7h16M4 12h16M4 17h16"/>')}
${S('close', '<path d="m6 6 12 12M18 6 6 18"/>')}
${S('mesaj', '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.5 10h7M8.5 13.5h4.5"/>')}
${S('mail', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>')}
${S('info', '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>')}
${S('alert', '<path d="M12 3.5 2.5 20h19L12 3.5Z"/><path d="M12 10v4.5M12 17.2v.3"/>')}
${S('wrench', '<path d="M14.5 6.2a4.3 4.3 0 0 0 5.4 5.4l-8.4 8.4a2.1 2.1 0 0 1-3-3l8.4-8.4a4.3 4.3 0 0 1 5.4-5.4l-2.9 2.9.1 2.4 2.4.1"/>')}
${S('brush', '<path d="M4 20c3.2 0 5.5-1.4 5.5-4.2a2.7 2.7 0 0 0-5.4 0c0 1.3-.6 2.6-.1 4.2Z"/><path d="m11 13.4 8.6-8.6a1.6 1.6 0 0 0-2.3-2.3L8.6 11.1"/>')}
${S('radiator', '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M7.5 6v12M12 6v12M16.5 6v12M5 18v2M19 18v2"/>')}
${S('drop', '<path d="M12 3.2s6 6.4 6 10.6a6 6 0 0 1-12 0c0-4.2 6-10.6 6-10.6Z"/><path d="M9.3 14.3a2.8 2.8 0 0 0 2.7 2.5"/>')}
${S('tap', '<path d="M4 9h7.5a3.5 3.5 0 0 1 3.5 3.5V14"/><path d="M4 6.5v5M8 6.5V4.5h-2.5M8 4.5h3"/><path d="M15 17.5s1.4 1.7 1.4 2.6a1.4 1.4 0 0 1-2.8 0c0-.9 1.4-2.6 1.4-2.6Z"/>')}
${S('heat', '<path d="M8 4c-1.6 2 1.6 3.6 0 5.6M12 4c-1.6 2 1.6 3.6 0 5.6M16 4c-1.6 2 1.6 3.6 0 5.6"/><rect x="3" y="12.5" width="18" height="7.5" rx="1.5"/><path d="M8 12.5V20M12 12.5V20M16 12.5V20"/>')}
${S('gauge', '<circle cx="12" cy="13" r="8.5"/><path d="M12 13l3.8-4"/><path d="M6.4 16.5h11.2"/><circle cx="12" cy="13" r="1.2" fill="currentColor"/>')}
${S('cycle', '<path d="M20 11a8 8 0 0 0-14.3-4.6L4 8.2"/><path d="M4 3.8v4.4h4.4"/><path d="M4 13a8 8 0 0 0 14.3 4.6L20 15.8"/><path d="M20 20.2v-4.4h-4.4"/>')}
${S('gear', '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>')}
${S('map', '<path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5Z"/><path d="M9 4v13.5M15 6.5V20"/>')}
${S('ext', '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')}
${S('star', '<path d="m12 3.2 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.8Z"/>')}
${S('route', '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>')}
${S('flame', '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M32 13.5C36.8 20.6 44 25.8 44 35.2C44 42.2 38.6 47.8 32 47.8C25.4 47.8 20 42.2 20 35.2C20 29.4 23.6 25.6 26.4 21.8C27 25.8 28.6 28 30.8 29.2C30.1 23.8 30.4 18.8 32 13.5ZM32 30.6C34.6 33.8 36.6 36.2 36.6 39C36.6 41.7 34.5 43.7 32 43.7C29.5 43.7 27.4 41.7 27.4 39C27.4 36.5 29.4 34 32 30.6Z"/>', '0 0 64 64')}
${S('search', '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>')}
${S('book', '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>')}
${S('code', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m8 10-2 2 2 2m8-4 2 2-2 2m-5 3 2-8"/>')}
${S('tag', '<path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>')}
${S('leaf', '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19c3-4 6-7 10-9"/>')}
${S('arti', '<path d="M12 5v14M5 12h14"/>')}
${S('camera', '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>')}
${S('lock', '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>')}
${S('power', '<path d="M12 3v8"/><path d="M6.6 6.6a7.5 7.5 0 1 0 10.8 0"/>')}
${S('sound', '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>')}
${S('chart', '<path d="M4 4v16h16"/><path d="M8 16v-3M12 16V9M16 16v-6"/>')}
${S('calendar', '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4m6-4v4"/>')}
${S('board', '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="7" y="9" width="4" height="4"/><path d="M14 9h3m-3 3h3m-10 4h10"/>')}
${S('kup', '<path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4Z"/><path d="m4 7.4 8 4.6 8-4.6M12 12v9.2"/>')}
${S('kapak', '<path d="M9 3.5h10v17H9z"/><path d="M9 3.5 4 6v12.5l5 2"/><path d="M12.5 16.5h3"/>')}
${S('ayir', '<rect x="9" y="9" width="6" height="6" rx="1"/><path d="M12 6V2.5m-2 2 2-2 2 2M12 18v3.5m-2-2 2 2 2-2M6 12H2.5m2-2-2 2 2 2M18 12h3.5m-2-2 2 2-2 2"/>')}
${S('pipe', '<path d="M3 8h8a3 3 0 0 1 3 3v10M3 12h7a0 0 0 0 1 0 0v9"/><path d="M14 4h7m-7 4h7"/>')}
</defs>
</svg>`;

export const icon = (id, cls = 'ico') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;

// ---------------------------------------------------------------------------
// Logo: yeni marka sembolü (public/brand/sembol.svg, scripts/logo.py ile üretilir) + HTML kelime markası
const SYMBOL = `<rect width="64" height="64" rx="15" fill="#0B2545"/><path d="M15.74 49.76A23 23 0 1 1 48.26 49.76" fill="none" stroke="#E03400" stroke-width="4.6" stroke-linecap="round"/><path fill="#FFFFFF" fill-rule="evenodd" d="M32 13.5C36.8 20.6 44 25.8 44 35.2C44 42.2 38.6 47.8 32 47.8C25.4 47.8 20 42.2 20 35.2C20 29.4 23.6 25.6 26.4 21.8C27 25.8 28.6 28 30.8 29.2C30.1 23.8 30.4 18.8 32 13.5ZM32 30.6C34.6 33.8 36.6 36.2 36.6 39C36.6 41.7 34.5 43.7 32 43.7C29.5 43.7 27.4 41.7 27.4 39C27.4 36.5 29.4 34 32 30.6Z"/>`;
export const logoMark = (size = 44) =>
  `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${SYMBOL}</svg>`;

// ---------------------------------------------------------------------------
// Teknik illüstrasyonlar. Hepsi aynı çizgi dilini paylaşır: lacivert kontur,
// alev turuncusu vurgu, soğuk mavi; arka plan karosu CSS'ten gelir.

const C = { ink: '#0f1e36', flame: '#e2541b', cold: '#3a6ea5', ok: '#2f8f5b', steel: '#c9d3df', pale: '#eef2f7', white: '#ffffff' };
const pol = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
const f = (n) => Math.round(n * 10) / 10;

// Manometre: 0–4 bar, 270° tarama; yeşil bölge 1–2 bar.
export function gaugeSvg({ value = 1.5, size = 'lg', title = 'Kombi basınç göstergesi' } = {}) {
  const cx = 120, cy = 104, r = 74;
  const start = 135, sweep = 270, max = 4;
  const ang = (v) => start + (sweep * v) / max;
  const arc = (v1, v2, rr) => {
    const [x1, y1] = pol(cx, cy, rr, ang(v1));
    const [x2, y2] = pol(cx, cy, rr, ang(v2));
    const large = ang(v2) - ang(v1) > 180 ? 1 : 0;
    return `M${f(x1)} ${f(y1)}A${rr} ${rr} 0 ${large} 1 ${f(x2)} ${f(y2)}`;
  };
  let ticks = '';
  for (let v = 0; v <= max + 0.001; v += 0.25) {
    const major = Math.abs(v - Math.round(v)) < 0.01;
    const [x1, y1] = pol(cx, cy, r - 6, ang(v));
    const [x2, y2] = pol(cx, cy, r - (major ? 18 : 12), ang(v));
    ticks += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${C.ink}" stroke-width="${major ? 3 : 1.6}" stroke-linecap="round"/>`;
    if (major) {
      const [tx, ty] = pol(cx, cy, r - 32, ang(v));
      ticks += `<text x="${f(tx)}" y="${f(ty + 5)}" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}" font-family="Archivo, Arial, sans-serif">${v}</text>`;
    }
  }
  const [nx, ny] = pol(cx, cy, r - 22, ang(value));
  const [bx1, by1] = pol(cx, cy, 7, ang(value) + 90);
  const [bx2, by2] = pol(cx, cy, 7, ang(value) - 90);
  const [tx, ty] = pol(cx, cy, 14, ang(value) + 180);
  return `<svg class="illus illus--${size}" viewBox="0 0 240 200" role="img" aria-label="${title}: ibre ${String(value).replace('.', ',')} bar değerinde, yeşil bölge 1 ile 2 bar arası">
<circle cx="${cx}" cy="${cy}" r="${r + 12}" fill="${C.white}" stroke="${C.ink}" stroke-width="4"/>
<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="${C.steel}" stroke-width="2"/>
<path d="${arc(0, 4, r - 2)}" fill="none" stroke="${C.pale}" stroke-width="9"/>
<path d="${arc(1, 2, r - 2)}" fill="none" stroke="${C.ok}" stroke-width="9"/>
<path d="${arc(3, 4, r - 2)}" fill="none" stroke="${C.flame}" stroke-width="9"/>
${ticks}
<text x="${cx}" y="${cy + 42}" text-anchor="middle" font-size="13" font-weight="600" fill="${C.ink}" font-family="Archivo, Arial, sans-serif" letter-spacing=".5">bar</text>
<path d="M${f(nx)} ${f(ny)}L${f(bx1)} ${f(by1)}L${f(tx)} ${f(ty)}L${f(bx2)} ${f(by2)}Z" fill="${C.flame}"/>
<circle cx="${cx}" cy="${cy}" r="9" fill="${C.ink}"/><circle cx="${cx}" cy="${cy}" r="3" fill="${C.white}"/>
</svg>`;
}

// Petek: üst sıcak, alt soğuk (tortu) — ısı dağılımını gösterir.
export function radiatorSvg() {
  let cols = '';
  for (let i = 0; i < 7; i++) {
    const x = 42 + i * 23;
    cols += `<rect x="${x}" y="58" width="17" height="104" rx="8.5" fill="url(#rg)" stroke="${C.ink}" stroke-width="3"/>`;
  }
  const waves = [70, 120, 170]
    .map((x) => `<path d="M${x} 46c-6-7 6-12 0-19s6-12 0-19" fill="none" stroke="${C.flame}" stroke-width="3" stroke-linecap="round" opacity=".9"/>`)
    .join('');
  return `<svg class="illus" viewBox="0 0 240 200" role="img" aria-label="Üst kısmı sıcak, alt kısmı soğuk kalan petek çizimi">
<defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.flame}" stop-opacity=".85"/><stop offset=".5" stop-color="#f6b28f"/><stop offset=".62" stop-color="#cfe0f2"/><stop offset="1" stop-color="${C.cold}" stop-opacity=".75"/></linearGradient></defs>
${waves}
<rect x="34" y="66" width="172" height="10" rx="5" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>
<rect x="34" y="144" width="172" height="10" rx="5" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>
${cols}
<path d="M48 162v18M192 162v18" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
<path d="M206 72h18v-14" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="224" cy="52" r="7" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>
</svg>`;
}

// Su kaçağı: rakor bağlantısından damlayan su.
export function leakSvg() {
  return `<svg class="illus" viewBox="0 0 240 200" role="img" aria-label="Boru bağlantısından damlayan su çizimi">
<rect x="20" y="54" width="86" height="26" rx="4" fill="${C.pale}" stroke="${C.ink}" stroke-width="3"/>
<rect x="134" y="54" width="86" height="26" rx="4" fill="${C.pale}" stroke="${C.ink}" stroke-width="3"/>
<path d="M100 44h40l6 10v26l-6 10h-40l-6-10V54Z" fill="${C.white}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
<path d="M112 44v46M128 44v46" stroke="${C.steel}" stroke-width="2"/>
<path d="M120 98c0 0 9 11 9 17a9 9 0 0 1-18 0c0-6 9-17 9-17Z" fill="${C.cold}" opacity=".9"/>
<path d="M120 136c0 0 6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z" fill="${C.cold}" opacity=".65"/>
<path d="M76 176c10-8 22-8 32 0s22 8 32 0 22-8 32 0" fill="none" stroke="${C.cold}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
<path d="M60 168h120" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
<path d="M150 30l10-10M158 36l14-4M144 26l2-14" stroke="${C.flame}" stroke-width="3" stroke-linecap="round"/>
</svg>`;
}

// Musluk ve sıcaklık göstergesi.
export function tapSvg() {
  return `<svg class="illus" viewBox="0 0 240 200" role="img" aria-label="Musluk ve sıcak su sıcaklık göstergesi çizimi">
<path d="M28 62h70a26 26 0 0 1 26 26v14" fill="none" stroke="${C.ink}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 62h70a26 26 0 0 1 26 26v14" fill="none" stroke="${C.white}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M58 54V34M44 30h28" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
<path d="M124 116v44" stroke="${C.cold}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 14" opacity=".8"/>
<rect x="170" y="36" width="26" height="104" rx="13" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>
<rect x="177" y="76" width="12" height="58" rx="6" fill="${C.flame}"/>
<circle cx="183" cy="150" r="20" fill="${C.flame}" stroke="${C.ink}" stroke-width="3"/>
<path d="M200 56h10M200 76h10M200 96h10M200 116h10" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>
<text x="183" y="194" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}" font-family="Archivo, Arial, sans-serif">45–50 °C</text>
</svg>`;
}

// Kontrol listesi.
export function clipboardSvg() {
  const rows = [74, 106, 138]
    .map(
      (y, i) =>
        `<rect x="74" y="${y}" width="20" height="20" rx="5" fill="${i < 2 ? C.ok : C.white}" stroke="${C.ink}" stroke-width="3"/>${
          i < 2 ? `<path d="m78.5 ${y + 10} 4 4 7-8" fill="none" stroke="${C.white}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ''
        }<path d="M106 ${y + 10}h${[66, 54, 60][i]}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" opacity="${i < 2 ? 1 : 0.35}"/>`
    )
    .join('');
  return `<svg class="illus" viewBox="0 0 240 200" role="img" aria-label="İşaretlenmiş kontrol listesi çizimi">
<rect x="56" y="34" width="128" height="152" rx="12" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>
<rect x="92" y="22" width="56" height="24" rx="6" fill="${C.pale}" stroke="${C.ink}" stroke-width="3"/>
${rows}
<circle cx="182" cy="160" r="26" fill="${C.flame}" stroke="${C.ink}" stroke-width="3"/>
<path d="M182 146v15l9 6" fill="none" stroke="${C.white}" stroke-width="3.5" stroke-linecap="round"/>
</svg>`;
}

// 7/24 saat.
export function clockSvg() {
  let ticks = '';
  for (let h = 0; h < 12; h++) {
    const [x1, y1] = pol(120, 100, 64, h * 30);
    const [x2, y2] = pol(120, 100, h % 3 === 0 ? 52 : 57, h * 30);
    ticks += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${C.ink}" stroke-width="${h % 3 === 0 ? 3.5 : 2}" stroke-linecap="round"/>`;
  }
  return `<svg class="illus" viewBox="0 0 240 200" role="img" aria-label="Gece yarısını gösteren saat ve ay çizimi">
<circle cx="120" cy="100" r="76" fill="${C.white}" stroke="${C.ink}" stroke-width="4"/>
${ticks}
<path d="M120 100V52" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
<path d="M120 100V64" stroke="${C.flame}" stroke-width="5" stroke-linecap="round" transform="rotate(-8 120 100)"/>
<circle cx="120" cy="100" r="7" fill="${C.ink}"/>
<path d="M200 42a20 20 0 1 1-24-24 16 16 0 0 0 24 24Z" fill="${C.cold}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
</svg>`;
}

// Yedek parça: dişli (fan/pompa) ve anahtar.
export function partsSvg() {
  const teeth = 10, cx = 104, cy = 104, r1 = 58, r2 = 72;
  let d = '';
  for (let i = 0; i < teeth * 2; i++) {
    const a1 = (i * Math.PI) / teeth;
    const a2 = ((i + 1) * Math.PI) / teeth;
    const r = i % 2 === 0 ? r2 : r1;
    const [x1, y1] = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    const [x2, y2] = [cx + r * Math.cos(a2), cy + r * Math.sin(a2)];
    d += `${i === 0 ? 'M' : 'L'}${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
  }
  return `<svg class="illus" viewBox="0 0 240 200" role="img" aria-label="Dişli ve anahtar çizimi">
<path d="${d}Z" fill="${C.pale}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
<circle cx="${cx}" cy="${cy}" r="30" fill="${C.white}" stroke="${C.ink}" stroke-width="3.5"/>
<circle cx="${cx}" cy="${cy}" r="11" fill="${C.flame}" stroke="${C.ink}" stroke-width="3"/>
<path d="M150 182l52-52a20 20 0 0 0 26-26l-12 12-12-2-2-12 12-12a20 20 0 0 0-26 26l-52 52a8 8 0 0 0 14 14Z" fill="${C.white}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
</svg>`;
}

export const illustrations = { gauge: () => gaugeSvg(), radiator: radiatorSvg, leak: leakSvg, tap: tapSvg, clipboard: clipboardSvg, clock: clockSvg, parts: partsSvg };
