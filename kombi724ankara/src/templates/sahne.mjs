// Özgün sahne çizimleri (düz vektör illüstrasyon, 640×400).
// Gerçek bir marka veya modelin çizimi değildir; logo, marka taklidi ve fiyat içermez.
// Bileşenler SVG metni döndürür; sahne tanımları content/sahneler.mjs dosyasındadır.
import { sprite } from './icons.mjs';

export const W = 640;
export const H = 400;

export const P = {
  navy: '#0b2545', navy2: '#13315c', navy3: '#1f4472', ink: '#13223a',
  ember: '#e03400', emberL: '#ff7a45', emberS: '#fde9e1',
  porc: '#f3f6f9', mist: '#e6ecf2', line: '#d5dde7', muted: '#4d5b70', steel: '#8796ab',
  ok: '#2f8f5b', okL: '#7fd6a3', okS: '#e7f4ec',
  cold: '#3a6ea5', coldL: '#9cc3ea', coldS: '#e8f0f9',
  warn: '#e09a1f', warnS: '#fff4e0', danger: '#c62f22', gas: '#c98a00', wa: '#0e7a3e',
  skin: '#e7b48c', skin2: '#c98b62', skin3: '#f2c9a6', hair: '#2b1e16', white: '#fff',
};

// Simge seti (icons.mjs) yeniden kullanılır: 24×24 çizgi simgeler
const ICONS = {};
for (const m of sprite.matchAll(/<symbol id="i-([\w-]+)" viewBox="([^"]+)">([\s\S]*?)<\/symbol>/g)) ICONS[m[1]] = { vb: m[2], body: m[3] };

const f = (v) => Math.round(v * 10) / 10;
const xe = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const g = (x, y, inner, { s = 1, r = 0, op, sx } = {}) =>
  `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${sx ? ` scale(${sx} ${s})` : s !== 1 ? ` scale(${s})` : ''}"${op != null ? ` opacity="${op}"` : ''}>${inner}</g>`;
export const rr = (x, y, w, h, rx, fill, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${rx ? ` rx="${f(rx)}"` : ''} fill="${fill}"${extra}/>`;
export const ci = (cx, cy, r, fill, extra = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}"${extra}/>`;
export const pa = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
export const st = (d, color, w, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

export const yazi = (x, y, t, { size = 16, fill = P.navy, w = 800, anchor = 'middle', ls } = {}) =>
  `<text x="${f(x)}" y="${f(y)}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}" fill="${fill}"${ls ? ` letter-spacing="${ls}"` : ''}>${xe(t)}</text>`;

/** Simge setinden çizgi simge */
export const ik = (name, x, y, size = 24, color = P.navy, sw = 2) => {
  const i = ICONS[name];
  if (!i) throw new Error(`Simge yok: ${name}`);
  return `<svg x="${f(x)}" y="${f(y)}" width="${size}" height="${size}" viewBox="${i.vb}" overflow="visible"><g fill="none" stroke="${color}" color="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${i.body}</g></svg>`;
};

// ---------------------------------------------------------------- tanımlar (yalnızca kullanılanlar eklenir)
const lin = (id, stops, vertical = true) => `<linearGradient id="${id}"${vertical ? ' x1="0" y1="0" x2="0" y2="1"' : ''}>${stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>`;
const DEFS = {
  gKombi: lin('gKombi', [[0, '#ffffff'], [1, '#e2e9f1']]),
  gPanel: lin('gPanel', [[0, '#eef2f7'], [1, '#d9e1ea']]),
  gHot: lin('gHot', [[0, '#ffa27a'], [1, '#d9471d']]),
  gCold: lin('gCold', [[0, '#d3e5f7'], [1, '#86acd6']]),
  gOff: lin('gOff', [[0, '#ffffff'], [1, '#d7e0ea']]),
  gTopCold: lin('gTopCold', [[0, '#cfe2f6'], [0.4, '#a9c7e8'], [0.56, '#ff9a70'], [1, '#d9471d']]),
  gBotCold: lin('gBotCold', [[0, '#ffa27a'], [0.42, '#e0582b'], [0.58, '#a9c7e8'], [1, '#86acd6']]),
  gSide: lin('gSide', [[0, '#d9471d'], [0.42, '#ff9a70'], [0.6, '#b9d3ee'], [1, '#86acd6']], false),
  gNavy: lin('gNavy', [[0, '#1f4472'], [1, '#0b2545']]),
  gMetal: lin('gMetal', [[0, '#f4f7fa'], [1, '#b8c4d2']], false),
  gFloor: lin('gFloor', [[0, '#dfe6ee'], [1, '#c8d2de']]),
  gWood: lin('gWood', [[0, '#ead9c3'], [1, '#d5bd9d']]),
  gSkyGun: lin('gSkyGun', [[0, '#9fcdfb'], [1, '#e3f1ff']]),
  gSkyGece: lin('gSkyGece', [[0, '#0b2545'], [1, '#2b558a']]),
  gSkyKar: lin('gSkyKar', [[0, '#b7c8db'], [1, '#eef3f8']]),
  gSkyAksam: lin('gSkyAksam', [[0, '#ff9f73'], [1, '#ffe2c6']]),
  gDirty: lin('gDirty', [[0, '#a07a45'], [1, '#5d4325']]),
  gClean: lin('gClean', [[0, '#d8ecfb'], [1, '#9cc7ec']]),
  gLeaf: lin('gLeaf', [[0, '#6fcf97'], [1, '#2f8f5b']]),
  gGas: lin('gGas', [[0, '#ffd66b'], [1, '#e0a11f']]),
  gLake: lin('gLake', [[0, '#7fb4e3'], [1, '#3a6ea5']]),
  gHill: lin('gHill', [[0, '#9ccf9f'], [1, '#6aa774']]),
  gTank: lin('gTank', [[0, '#ff7d5a'], [1, '#b8321a']], false),
  gCopper: lin('gCopper', [[0, '#e9a06a'], [1, '#b8642f']]),
  rGlow: `<radialGradient id="rGlow"><stop offset="0" stop-color="#ff7a45" stop-opacity=".45"/><stop offset="1" stop-color="#ff7a45" stop-opacity="0"/></radialGradient>`,
  rCold: `<radialGradient id="rCold"><stop offset="0" stop-color="#7fb0e6" stop-opacity=".45"/><stop offset="1" stop-color="#7fb0e6" stop-opacity="0"/></radialGradient>`,
};

export const TON = {
  notr: ['#f4f8fc', '#e0e8f1'],
  sicak: ['#fff6f1', '#fde0d2'],
  soguk: ['#f0f6fd', '#d3e3f5'],
  yesil: ['#f0f9f3', '#d2ebdc'],
  gunes: ['#fffaf0', '#ffe7b6'],
  gece: ['#24497a', '#0b2545'],
  lacivert: ['#1a3a66', '#0b2545'],
  mor: ['#f6f3fd', '#e2dbf5'],
};

// ---------------------------------------------------------------- temel parçalar
export const golge = (cx, cy, rx, ry = 8, op = 0.13) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${P.navy}" opacity="${op}"/>`;

export function ok(x1, y1, x2, y2, { renk = P.ember, kalin = 4, egri = 0, kesik = false } = {}) {
  const mx = (x1 + x2) / 2 - (y2 - y1) * egri, my = (y1 + y2) / 2 + (x2 - x1) * egri;
  const a = Math.atan2(y2 - my, x2 - mx);
  const L = kalin * 3.2, w = kalin * 2.1;
  const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  const px = -Math.sin(a), py = Math.cos(a);
  return st(`M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(bx)} ${f(by)}`, renk, kalin, kesik ? ` stroke-dasharray="${kalin * 2} ${kalin * 2}"` : '') +
    pa(`M${f(x2)} ${f(y2)}L${f(bx + px * w)} ${f(by + py * w)}L${f(bx - px * w)} ${f(by - py * w)}Z`, renk);
}

export function etiket(x, y, t, { bg = P.navy, fg = '#fff', size = 15, ikon, op } = {}) {
  const pad = size * 0.8;
  const iw = ikon ? size * 1.25 : 0;
  const w = Math.round(t.length * size * 0.62 + pad * 2 + iw);
  const h = Math.round(size * 2.05);
  return g(x - w / 2, y - h / 2, rr(0, 0, w, h, h / 2, bg, op != null ? ` opacity="${op}"` : '') +
    (ikon ? ik(ikon, pad - 2, (h - size * 1.1) / 2, size * 1.1, fg, 2.4) : '') +
    yazi(pad + iw + (w - pad * 2 - iw) / 2, h / 2 + size * 0.36, t, { size, fill: fg }));
}

export function rozet(x, y, tip = 'ok', r = 18) {
  const bg = { ok: P.ok, hayir: P.danger, uyari: P.warn, soru: P.navy3, bilgi: P.cold }[tip];
  const s = r / 12;
  const sym = {
    ok: st('M-6 0.5l4 4 8-8.5', '#fff', 3.2),
    hayir: st('M-5 -5l10 10M5 -5l-10 10', '#fff', 3.2),
    uyari: st('M0 -6.5v7M0 5.6v.4', '#fff', 3.4),
    soru: st('M-3.6 -3.4a3.8 3.8 0 1 1 5.4 3.4c-1.2.6-1.8 1.4-1.8 2.6M0 6v.3', '#fff', 3),
    bilgi: st('M0 -1v7M0 -6v.3', '#fff', 3.2),
  }[tip];
  return ci(x, y + 2, r, P.navy, ' opacity=".15"') + ci(x, y, r, bg, ' stroke="#fff" stroke-width="3"') + g(x, y, sym, { s });
}

export const alev = (x, y, s = 1, renk = 'mavi') => {
  const [o, i] = renk === 'mavi' ? ['#3f8fe0', '#bfe3ff'] : ['#ff6a2b', '#ffd27a'];
  return g(x, y, pa('M0 0C-13 0-19-12-13-26c3 7 7 8 8 4 2-10 4-18 11-28 1 12 13 20 13 34C19-6 12 0 0 0Z', o) + pa('M0-1c-6 0-9-6-6-13 2 3 4 3 4 1 1-5 3-8 5-12 1 6 5 10 5 15 0 5-3 9-8 9Z', i), { s });
};
export const kar = (x, y, s = 1, renk = '#fff', sw = 2.6) =>
  g(x, y, st('M0-12V12M-10.4-6 10.4 6M-10.4 6 10.4-6M-3-10l3 3 3-3M-3 10l3-3 3 3M-11.5-1.5l3 1.5-1 3.3M11.5 1.5l-3-1.5 1-3.3', renk, sw), { s });
export const damla = (x, y, s = 1, renk = '#5aa0e6') => g(x, y, pa('M0-16C6-6 10-1 10 5A10 10 0 0 1-10 5C-10-1-6-6 0-16Z', renk) + pa('M-4 4a5 5 0 0 0 4 5', 'none', ' stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"'), { s });
export const gunes = (x, y, r = 26) => ci(x, y, r * 1.8, '#ffd166', ' opacity=".25"') + ci(x, y, r, '#ffc23a');
export const ay = (x, y, r = 22) => pa(`M${f(x + r * 0.3)} ${f(y - r)}a${r} ${r} 0 1 0 ${f(r * 0.7)} ${f(r * 1.7)}a${f(r * 0.85)} ${f(r * 0.85)} 0 1 1-${f(r * 0.7)}-${f(r * 1.7)}Z`, '#ffe8a3');
export const yildiz = (x, y, s = 1) => g(x, y, pa('M0-6 1.6-1.6 6 0 1.6 1.6 0 6-1.6 1.6-6 0-1.6-1.6Z', '#fff', ' opacity=".85"'), { s });
export const kivilcim = (x, y, s = 1, renk = '#ffcf33') => g(x, y, st('M0 0l6-8 2 6 8-9M3 6l5 2', renk, 3), { s });
export const dalga = (x, y, { n = 3, renk = P.ember, ara = 18, boy = 1, op = 0.55 } = {}) =>
  Array.from({ length: n }, (_, i) => st(`M${f(x + i * ara)} ${f(y)}q7 ${-9 * boy} 0 ${-18 * boy}q-7 ${-9 * boy} 0 ${-18 * boy}`, renk, 3, ` opacity="${op}"`)).join('');
export const ses = (x, y, { renk = P.ember, s = 1, ters = false } = {}) =>
  g(x, y, [10, 20, 30].map((r, i) => st(`M${r * 0.5} ${-r * 0.87}A${r} ${r} 0 0 1 ${r * 0.5} ${r * 0.87}`, renk, 3.2, ` opacity="${1 - i * 0.25}"`)).join(''), { s, sx: ters ? -s : undefined });
export const yaprak = (x, y, s = 1, r = 0, renk = 'url(#gLeaf)') => g(x, y, pa('M0 0C-2-18 10-32 30-34 30-14 18 0 0 0Z', renk) + st('M2-2C8-12 16-20 24-28', '#fff', 1.8, ' opacity=".6"'), { s, r });

// ---------------------------------------------------------------- arka plan ve oda
export function arkaplan(ton = 'notr') {
  const koyu = ton === 'gece' || ton === 'lacivert';
  return rr(0, 0, W, H, 0, 'url(#gBg)') + ci(560, 40, 150, '#fff', ` opacity="${koyu ? 0.04 : 0.4}"`) + ci(40, 380, 120, '#fff', ` opacity="${koyu ? 0.03 : 0.3}"`);
}

export function pencere(x, y, { tip = 'gun', w = 128, h = 150, perde = true } = {}) {
  const sky = { gun: 'gSkyGun', gece: 'gSkyGece', kar: 'gSkyKar', aksam: 'gSkyAksam', gunes: 'gSkyGun' }[tip] || 'gSkyGun';
  let s = rr(x - 4, y - 4, w + 8, h + 8, 10, P.navy, ' opacity=".08"') + rr(x, y, w, h, 8, '#fff', ` stroke="${P.line}" stroke-width="2"`) + rr(x + 9, y + 9, w - 18, h - 18, 4, `url(#${sky})`);
  if (tip === 'gunes' || tip === 'gun') s += ci(x + w - 34, y + 34, tip === 'gunes' ? 16 : 11, '#ffc23a') + (tip === 'gunes' ? ci(x + w - 34, y + 34, 26, '#ffd166', ' opacity=".35"') : '');
  if (tip === 'gun') s += pa(`M${x + 20} ${y + 60}h30a8 8 0 0 0 0-14 11 11 0 0 0-20-2 7 7 0 0 0-10 16Z`, '#fff', ' opacity=".9"');
  if (tip === 'gece') s += ay(x + w - 40, y + 40, 13) + yildiz(x + 30, y + 30, 0.7) + yildiz(x + 54, y + 52, 0.5) + yildiz(x + 28, y + 76, 0.45);
  if (tip === 'kar') {
    const pts = [[22, 24], [48, 40], [80, 22], [100, 52], [30, 62], [62, 74], [92, 92], [40, 100], [76, 110], [20, 120], [104, 118]];
    s += pts.filter(([px, py]) => px < w - 12 && py < h - 18).map(([px, py], i) => ci(x + px, y + py, i % 3 === 0 ? 3.2 : 2.2, '#fff')).join('');
    s += pa(`M${x + 9} ${y + h - 9}v-10q${f((w - 18) / 4)}-12 ${f((w - 18) / 2)}-4t${f((w - 18) / 2)}-2v16Z`, '#fff');
  }
  s += rr(x + w / 2 - 3, y + 9, 6, h - 18, 0, '#fff') + rr(x + 9, y + h / 2 - 3, w - 18, 6, 0, '#fff');
  s += rr(x - 10, y + h - 4, w + 20, 12, 4, '#fff', ` stroke="${P.line}" stroke-width="2"`);
  if (tip === 'kar') s += pa(`M${x - 8} ${y + h - 4}q${f(w / 3)}-9 ${f(w / 1.6)}-3t${f(w / 2.5)}-2v4h-${f(w + 16)}Z`, '#fff');
  if (perde) s += pa(`M${x - 18} ${y - 14}h22c-6 50-2 110 8 ${h + 10}h-30Z`, '#fff', ' opacity=".75"') + pa(`M${x + w + 18} ${y - 14}h-22c6 50 2 110-8 ${h + 10}h30Z`, '#fff', ' opacity=".75"') + rr(x - 24, y - 20, w + 48, 7, 3.5, P.steel);
  return s;
}

export function bitki(x, y, s = 1) {
  return g(x, y, golge(0, 2, 26, 6) + pa('M-18-34h36l-5 34h-26Z', '#c8693e') + rr(-21, -40, 42, 9, 3, '#d97a4c') +
    yaprak(-2, -40, 1.05, -70) + yaprak(0, -40, 0.95, -20) + yaprak(-2, -42, 0.9, -130) + yaprak(2, -40, 0.75, 10), { s });
}

export function oda({ pencere: pt, px = 462, py = 58, zemin = 'ahsap', bitki: bx, ton } = {}) {
  let s = '';
  s += rr(0, 322, W, 78, 0, zemin === 'karo' ? 'url(#gFloor)' : 'url(#gWood)');
  if (zemin === 'karo') s += Array.from({ length: 8 }, (_, i) => rr(i * 80 + 4, 322, 2, 78, 0, '#fff', ' opacity=".5"')).join('');
  else s += [348, 374].map((yy) => rr(0, yy, W, 2, 0, '#fff', ' opacity=".35"')).join('');
  s += rr(0, 314, W, 9, 0, '#fff', ' opacity=".85"');
  if (pt) s += pencere(px, py, { tip: pt });
  if (bx != null) s += bitki(bx, 322);
  return s;
}

// ---------------------------------------------------------------- kombi ve ekran
export const ekranSembol = {
  alev: (x, y, c) => g(x, y, pa('M0 6c-4 0-6-3-4-8 1 2 2 2 2 1 0-3 1-5 3-8 0 4 4 6 4 10 0 3-2 5-5 5Z', c)),
  petek: (x, y, c) => g(x, y, st('M-6-5v10M-2-5v10M2-5v10M6-5v10M-8-3h16M-8 3h16', c, 1.8)),
  musluk: (x, y, c) => g(x, y, st('M-7-3h7a3 3 0 0 1 3 3v2M-7-6v6', c, 1.8) + ci(3, 6, 1.6, c)),
  kar: (x, y, c) => kar(x, y, 0.45, c, 3),
  anahtar: (x, y, c) => g(x, y, st('M-5 5l6-6M2-6a3 3 0 1 0 4 4', c, 2)),
  uyari: (x, y, c) => g(x, y, st('M0-6 7 6H-7Z', c, 1.8) + st('M0-2v3', c, 1.8)),
  reset: (x, y, c) => g(x, y, st('M5-3a6 6 0 1 0 1 5M5-7v4H1', c, 1.8)),
};

export function kombi({ x = 90, y = 92, s = 1, ekran = '', durum = 'on', semboller = [], baca = true, acik = false, damla: dml = false, boru = true, isaret = false } = {}) {
  const scr = { on: '#7fe0a8', hata: '#ff7a45', off: '#5f7089', uyari: '#ffd166', kapali: '#33475f' }[durum] || '#7fe0a8';
  let k = golge(64, 214, 76, 9) + rr(6, 8, 120, 172, 18, P.navy, ' opacity=".12"');
  if (baca) k += rr(46, -40, 28, 44, 3, 'url(#gMetal)') + rr(41, -46, 38, 10, 4, '#c3cdd9');
  k += rr(0, 0, 120, 172, 18, 'url(#gKombi)', ` stroke="#c3cdda" stroke-width="2"`);
  if (acik) {
    k += rr(9, 9, 102, 104, 10, '#26405f') + rr(20, 18, 80, 26, 4, 'url(#gCopper)') + Array.from({ length: 9 }, (_, i) => rr(25 + i * 8, 20, 2.4, 22, 0, '#8a4a22')).join('');
    k += rr(24, 52, 72, 10, 3, '#9fb0c4') + Array.from({ length: 6 }, (_, i) => alev(32 + i * 11, 52, 0.28)).join('');
    k += ci(36, 86, 13, '#5a7aa0') + ci(36, 86, 6, '#c3cdd9') + rr(66, 72, 30, 30, 6, 'url(#gTank)') + st('M36 99v12M81 102v9M58 66v40', '#9fb0c4', 3);
  } else {
    k += rr(10, 10, 100, 64, 12, '#fff', ' opacity=".7"') + rr(44, 26, 32, 5, 2.5, '#cdd6e1') + rr(16, 84, 88, 3, 1.5, '#d5dde7');
  }
  // kumanda paneli
  k += pa('M0 120h120v34a18 18 0 0 1-18 18H18A18 18 0 0 1 0 154Z', 'url(#gPanel)');
  k += rr(18, 126, 84, 28, 6, P.navy) + rr(21, 129, 78, 22, 4, '#102c50');
  const syms = semboller.slice(0, 3);
  const tx = syms.length ? 60 + syms.length * 6 : 60;
  if (ekran) k += yazi(tx, 146, ekran, { size: ekran.length > 4 ? 13 : 16, fill: scr });
  syms.forEach((sy, i) => { k += ekranSembol[sy](30 + i * 14, 140, scr); });
  k += ci(32, 163, 5.5, '#fff', ` stroke="#aebccc" stroke-width="2"`) + ci(88, 163, 5.5, '#fff', ` stroke="#aebccc" stroke-width="2"`) + ci(60, 163, 3, durum === 'hata' ? P.ember : durum === 'kapali' ? '#9fb0c4' : P.ok);
  if (isaret) k += ci(60, 163, 11, 'none', ` stroke="${P.ember}" stroke-width="3"`) + ci(60, 163, 17, 'none', ` stroke="${P.ember}" stroke-width="2" opacity=".45"`);
  if (boru) {
    const cols = ['#e03400', '#ef8a5a', '#d9a21f', '#3a6ea5', '#6d8fb5'];
    k += cols.map((c, i) => rr(18 + i * 19, 172, 8, 34, 2, c) + rr(15 + i * 19, 190, 14, 7, 2, '#9fb0c4')).join('');
  }
  if (dml) k += damla(70, 236, 0.7) + damla(52, 258, 0.5);
  return g(x, y, k, { s });
}

/** Büyük ekran (kod, sembol veya sıcaklık) */
export function ekran(x, y, { w = 230, h = 124, metin = '', alt = '', semboller = [], renk = '#7fe0a8', s = 1 } = {}) {
  let k = rr(4, 8, w, h, 20, P.navy, ' opacity=".16"') + rr(0, 0, w, h, 20, 'url(#gNavy)') + rr(10, 10, w - 20, h - 20, 12, '#071a33');
  const big = Math.min(54, ((w - 40) / Math.max(metin.length, 2)) * 1.45);
  if (metin) k += yazi(w / 2, h / 2 + big * 0.34 - (alt ? 8 : 0), metin, { size: f(big), fill: renk, ls: 1 });
  if (alt) k += yazi(w / 2, h - 24, alt, { size: 13, fill: '#9fb7d6', w: 700 });
  semboller.forEach((sy, i) => { k += g(30 + i * 34, h - 30, ekranSembol[sy](0, 0, renk), { s: 1.6 }); });
  return g(x, y, k, { s });
}

// ---------------------------------------------------------------- petek, vana, boru
export function petek(x, y, { n = 8, h = 118, durum = 'sicak', dalga: dl, s = 1, vana: vn = true, purjor = true, karlar = false } = {}) {
  const cw = 17, gap = 4, w = n * (cw + gap) - gap;
  const fill = { sicak: 'url(#gHot)', soguk: 'url(#gCold)', kapali: 'url(#gOff)', ustsoguk: 'url(#gTopCold)', altsoguk: 'url(#gBotCold)' }[durum];
  let k = golge(w / 2, h + 18, w / 2 + 14, 7);
  k += rr(-5, 12, w + 10, 9, 4.5, '#b8c6d6') + rr(-5, h - 22, w + 10, 9, 4.5, '#b8c6d6');
  for (let i = 0; i < n; i++) {
    const cf = durum === 'yari' ? (i < Math.ceil(n * 0.5) ? 'url(#gHot)' : 'url(#gCold)') : fill;
    k += rr(i * (cw + gap), 0, cw, h, 8, cf) + rr(i * (cw + gap) + 4, 8, 3.5, h - 16, 1.75, '#fff', ' opacity=".35"');
  }
  k += rr(8, h - 2, 7, 18, 2, '#9fb0c4') + rr(w - 15, h - 2, 7, 18, 2, '#9fb0c4');
  if (vn) k += rr(-30, h - 26, 26, 9, 3, '#9fb0c4') + rr(-24, h - 36, 12, 12, 3, '#fff', ` stroke="#9fb0c4" stroke-width="2"`) + rr(-27, h - 42, 18, 7, 3, P.navy3);
  if (purjor) k += rr(w + 1, 10, 9, 10, 2, '#9fb0c4') + ci(w + 13, 15, 4, '#fff', ` stroke="#9fb0c4" stroke-width="2"`);
  const sic = durum === 'sicak' || dl === true;
  if (sic && dl !== false) k += dalga(w * 0.2, -10, { n: 3, ara: w * 0.28 });
  if (karlar) k += kar(w / 2, -30, 1, P.cold, 2.6);
  return g(x, y, k, { s });
}

export const boru = (d, renk = '#9fb0c4', w = 10) => st(d, renk, w) + st(d, '#fff', w * 0.22, ' opacity=".35"');

export function vana(x, y, { acik = true, s = 1, renk = '#9fb0c4', kol = P.ember } = {}) {
  return g(x, y, rr(-14, -9, 28, 18, 4, renk) + ci(0, 0, 10, '#fff', ` stroke="${renk}" stroke-width="3"`) + (acik ? rr(-22, -16, 44, 8, 4, kol) : rr(-4, -30, 8, 34, 4, kol)) + ci(0, -12 + (acik ? 0 : -6), 4, P.navy), { s });
}

export function trv(x, y, { s = 1, deger = '3' } = {}) {
  return g(x, y, rr(-18, -6, 36, 16, 4, '#9fb0c4') + rr(-16, -62, 32, 58, 12, '#fff', ` stroke="#b8c6d6" stroke-width="2"`) +
    Array.from({ length: 5 }, (_, i) => rr(-12, -56 + i * 10, 24, 3, 1.5, '#d5dde7')).join('') + rr(-9, -34, 18, 14, 3, P.navy) + yazi(0, -23, deger, { size: 12, fill: '#ffd166' }), { s });
}

export function manometre(cx, cy, r = 54, bar = 1.5, { renkli = true, etiketler = false } = {}) {
  const ang = (b) => ((150 + b * 60) * Math.PI) / 180;
  const pt = (b, rad) => [cx + rad * Math.cos(ang(b)), cy + rad * Math.sin(ang(b))];
  const arc = (b1, b2, rad, color, w) => {
    const [x1, y1] = pt(b1, rad), [x2, y2] = pt(b2, rad);
    return `<path d="M${f(x1)} ${f(y1)}A${f(rad)} ${f(rad)} 0 ${(b2 - b1) * 60 > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)}" fill="none" stroke="${color}" stroke-width="${f(w)}"/>`;
  };
  let s = ci(cx + 3, cy + 6, r + 4, P.navy, ' opacity=".14"') + ci(cx, cy, r + 3, '#c3cdda') + ci(cx, cy, r, '#fff', ` stroke="${P.navy}" stroke-width="${f(r * 0.08)}"`);
  if (renkli) s += arc(0, 1, r * 0.76, '#f0b13d', r * 0.13) + arc(1, 2, r * 0.76, P.ok, r * 0.13) + arc(2, 2.5, r * 0.76, '#d5dde7', r * 0.13) + arc(2.5, 4, r * 0.76, P.ember, r * 0.13);
  for (let b = 0; b <= 4; b++) {
    const [tx, ty] = pt(b, r * 0.5);
    s += yazi(tx, ty + r * 0.08, String(b), { size: f(r * 0.2), fill: P.navy, w: 700 });
  }
  if (etiketler) {
    [['DÜŞÜK', 0.35, '#a66a00', 'end'], ['NORMAL', 1.5, P.ok, 'end'], ['YÜKSEK', 3.4, P.ember, 'start']].forEach(([t, b, c, an]) => {
      const [tx, ty] = pt(b, r * 1.16);
      s += yazi(tx + (an === 'end' ? -4 : 4), ty + 5, t, { size: f(Math.max(12, r * 0.13)), fill: c, anchor: an });
    });
  }
  const [nx, ny] = pt(bar, r * 0.7);
  s += `<line x1="${f(cx)}" y1="${f(cy)}" x2="${f(nx)}" y2="${f(ny)}" stroke="${P.ember}" stroke-width="${f(r * 0.07)}" stroke-linecap="round"/>` + ci(cx, cy, r * 0.1, P.navy);
  s += yazi(cx, cy + r * 0.48, 'bar', { size: f(r * 0.18), fill: P.muted, w: 700 });
  return s;
}

export function termostat(x, y, { deger = '21°', s = 1, tip = 'dijital', dalga: dl = false } = {}) {
  let k = rr(4, 6, 78, 100, 16, P.navy, ' opacity=".14"') + rr(0, 0, 78, 100, 16, '#fff', ` stroke="${P.line}" stroke-width="2"`);
  if (tip === 'kadran') {
    k += ci(39, 46, 26, P.porc, ` stroke="${P.navy}" stroke-width="3"`) + ci(39, 46, 18, '#fff') + yazi(39, 52, deger, { size: 15 }) + st('M39 20v6', P.ember, 3);
  } else {
    k += rr(10, 12, 58, 40, 8, P.navy) + yazi(39, 40, deger, { size: 20, fill: '#ffd166' }) + ci(25, 72, 7, P.porc, ` stroke="#b8c6d6" stroke-width="2"`) + ci(53, 72, 7, P.porc, ` stroke="#b8c6d6" stroke-width="2"`) + st('M21 72h8M53 68v8M49 72h8', P.navy, 2);
  }
  if (dl) k += [14, 24].map((r, i) => st(`M${78 + 6} ${50 - r * 0.6}a${r} ${r} 0 0 1 0 ${r * 1.2}`, P.ember, 3, ` opacity="${1 - i * 0.35}"`)).join('');
  return g(x, y, k, { s });
}

export function musluk(x, y, { sicak = true, akis = true, s = 1, buhar } = {}) {
  let k = rr(-10, -18, 20, 36, 6, '#cfd8e3') + pa('M0-8h52a14 14 0 0 1 14 14v14h-14V8a2 2 0 0 0-2-2H0Z', 'url(#gMetal)', ` stroke="#9fb0c4" stroke-width="2"`) + rr(16, -26, 20, 10, 4, sicak ? P.ember : P.cold) + rr(24, -18, 4, 10, 1, '#9fb0c4');
  if (akis) k += rr(54, 20, 10, 74, 5, sicak ? '#ffd2bf' : '#bcdaf5', ' opacity=".9"') + rr(57, 24, 3, 66, 1.5, '#fff', ' opacity=".7"');
  if (buhar ?? (sicak && akis)) k += [0, 16].map((dx) => st(`M${70 + dx} 70q-8-10 0-20t0-20`, '#9fb0c4', 3, ' opacity=".7"')).join('');
  if (!sicak && akis) k += kar(84, 30, 0.8, P.cold);
  return g(x, y, k, { s });
}

export function dus(x, y, { sicak = true, s = 1 } = {}) {
  let k = st('M0 0v-30h50', '#9fb0c4', 7) + pa('M38-38h46l-6 16H44Z', 'url(#gMetal)', ` stroke="#9fb0c4" stroke-width="2"`);
  for (let i = 0; i < 6; i++) k += st(`M${48 + i * 6} -16l${-4 + i * 1.6} ${36 + (i % 2) * 10}`, sicak ? '#ffb796' : '#8fc0ee', 2.6, ' stroke-dasharray="6 6"');
  if (sicak) k += [0, 18].map((dx) => st(`M${44 + dx} 70q-8-10 0-20t0-20`, '#c3cdd9', 3, ' opacity=".7"')).join('');
  return g(x, y, k, { s });
}

export function pompa(x, y, { s = 1, ses: sesli = false, oklar = true } = {}) {
  let k = boru('M-90 0H90', '#9fb0c4', 14) + golge(0, 56, 58, 6) + rr(-22, -30, 44, 60, 10, '#5a7aa0') + ci(0, 0, 44, 'url(#gNavy)') + ci(0, 0, 30, '#2c5a8f') +
    Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return st(`M0 0L${f(24 * Math.cos(a))} ${f(24 * Math.sin(a))}`, '#9fc0e6', 4); }).join('') + ci(0, 0, 7, '#fff') + rr(-18, -62, 36, 22, 5, '#33547d') + rr(-10, -56, 20, 8, 3, '#7fe0a8');
  if (oklar) k += ok(-86, -28, -54, -28, { renk: P.ember, kalin: 4 }) + ok(56, -28, 88, -28, { renk: P.ember, kalin: 4 });
  if (sesli) k += ses(52, 26, { s: 1.1 }) + ses(-52, 26, { s: 1.1, ters: true });
  return g(x, y, k, { s });
}

export function tank(x, y, { s = 1 } = {}) {
  return g(x, y, golge(30, 150, 36, 6) + rr(0, 0, 60, 140, 28, 'url(#gTank)') + rr(10, 14, 8, 112, 4, '#fff', ' opacity=".3"') + rr(24, 140, 12, 12, 2, '#9fb0c4') + st('M4 70h52', '#fff', 2, ' stroke-dasharray="5 4" opacity=".6"'), { s });
}

export function filtre(x, y, { s = 1 } = {}) {
  return g(x, y, boru('M-60 -50H60', '#9fb0c4', 12) + rr(-26, -64, 52, 120, 14, '#e6ecf2', ` stroke="#9fb0c4" stroke-width="3"`) + rr(-18, -30, 36, 76, 10, '#cfe2f6') +
    Array.from({ length: 7 }, (_, i) => ci(-8 + (i % 3) * 8, -14 + i * 9, 2.4, '#5d4325')).join('') + rr(-6, -40, 12, 82, 5, '#5a6b85') + pa('M-10-84h20v12a10 10 0 0 1-20 0Z', P.ember) + rr(-10, -84, 8, 12, 0, '#9fb0c4'), { s });
}

export function sayac(x, y, { s = 1, akis = false } = {}) {
  let k = golge(60, 150, 64, 7) + rr(0, 0, 120, 140, 12, 'url(#gGas)', ` stroke="#b8860b" stroke-width="2"`) + rr(14, 18, 92, 34, 6, '#fff') +
    ['0', '4', '2', '7', '1'].map((d, i) => rr(20 + i * 17, 24, 14, 22, 3, i === 4 ? P.ember : P.navy) + yazi(27 + i * 17, 41, d, { size: 15, fill: '#fff' })).join('') +
    ci(60, 92, 22, '#fff', ` stroke="#b8860b" stroke-width="2"`) + st('M60 92l12-10', P.navy, 3) + rr(20, 140, 12, 16, 2, '#9fb0c4') + rr(88, 140, 12, 16, 2, '#9fb0c4');
  if (akis) k += ok(130, 90, 170, 60, { renk: P.ember, kalin: 3.5, egri: 0.2 });
  return g(x, y, k, { s });
}

// ---------------------------------------------------------------- insanlar
function govde({ ust, alt, ayakkabi, ten, sac, sacTip, kep, serit, poz, alet }) {
  let k = golge(0, 0, 40, 7);
  k += rr(-22, -90, 19, 86, 7, alt) + rr(3, -90, 19, 86, 7, alt);
  if (serit) k += rr(-22, -44, 19, 5, 0, serit) + rr(3, -44, 19, 5, 0, serit);
  k += rr(-26, -10, 25, 11, 5, ayakkabi) + rr(1, -10, 25, 11, 5, ayakkabi);
  // kollar (arkadaki kol önce)
  const kol = (d, hx, hy) => st(d, ust, 15) + ci(hx, hy, 7, ten);
  const arms = {
    yan: kol('M-30-142L-37-98', -37, -94) + kol('M30-142L37-98', 37, -94),
    isaret: kol('M-30-142L-37-98', -37, -94) + kol('M30-142L58-170', 62, -174),
    alet: kol('M-30-142L-37-98', -37, -94) + kol('M30-142L40-112L60-118', 64, -119),
    tablet: kol('M-30-142L-30-112L-10-114', -8, -114) + kol('M30-142L30-112L10-114', 8, -114),
    uzan: kol('M-30-142L-58-166', -62, -170) + kol('M30-142L37-98', 37, -94),
    el: kol('M-30-142L-37-98', -37, -94) + kol('M30-142L50-128L56-152', 57, -156),
  };
  k += rr(-30, -154, 60, 74, 18, ust);
  k += rr(-30, -94, 60, 7, 0, '#000', ' opacity=".18"');
  if (serit) k += rr(-30, -128, 60, 6, 0, serit) + rr(9, -146, 14, 9, 2, '#fff', ' opacity=".92"');
  k += pa('M-11-154 0-140 11-154Z', serit ? '#2c5a8f' : '#fff', serit ? '' : ' opacity=".5"');
  k += arms[poz] || arms.yan;
  if (poz === 'tablet') k += rr(-20, -134, 40, 28, 4, '#e6ecf2', ` stroke="${P.navy}" stroke-width="2.5"`) + rr(-14, -128, 18, 3, 1, P.ember) + rr(-14, -121, 26, 3, 1, '#9fb0c4') + rr(-14, -114, 22, 3, 1, '#9fb0c4');
  if (alet === 'anahtar' && (poz === 'alet' || poz === 'el')) k += g(poz === 'el' ? 57 : 64, poz === 'el' ? -156 : -119, st('M0 0l20-14M18-20a6 6 0 1 0 8 4', '#5a6b85', 5), {});
  if (alet === 'tornavida' && poz === 'uzan') k += g(-62, -170, rr(-3, -26, 6, 18, 2, P.ember) + rr(-1.5, -40, 3, 16, 1, '#9fb0c4'), { r: -30 });
  if (alet === 'telefon' && (poz === 'el' || poz === 'isaret')) k += g(poz === 'el' ? 57 : 62, poz === 'el' ? -160 : -178, rr(-8, -14, 16, 26, 3, P.navy) + rr(-6, -11, 12, 18, 2, '#9fc0e6'));
  // baş
  k += rr(-6, -164, 12, 12, 3, P.skin2) + ci(-18, -177, 4.5, ten) + ci(18, -177, 4.5, ten) + ci(0, -178, 19, ten);
  if (kep) {
    k += pa('M-20-180q0-22 20-22t20 22Z', kep) + rr(-21, -184, 42, 6, 3, kep) + pa('M2-184q20-3 30 5-12 3-30 0Z', P.ember);
  } else if (sacTip === 'uzun') {
    k += pa('M-21-176q-2-26 21-26t21 26v30q-6 4-9 0v-24q-12-6-24-16-1 10-6 16v24q-3 4-9 0Z', sac);
  } else if (sacTip === 'topuz') {
    k += ci(0, -202, 9, sac) + pa('M-20-178q0-22 20-22t20 22q-10-10-20-10t-20 10Z', sac);
  } else {
    k += pa('M-20-176q-2-26 20-26t20 22q-8-10-20-10t-20 14Z', sac);
  }
  k += ci(-7, -177, 2.2, P.hair) + ci(7, -177, 2.2, P.hair) + st('M-6-168q6 5 12 0', P.hair, 2);
  return k;
}

/** Teknisyen: lacivert iş kıyafeti, turuncu şerit, kep. Ayak ortası (x, y). */
export const teknisyen = (x, y, { s = 1, poz = 'yan', ters = false, alet, ten = P.skin } = {}) =>
  g(x, y, govde({ ust: 'url(#gNavy)', alt: P.navy2, ayakkabi: '#1d2633', ten, sac: P.hair, kep: P.navy, serit: P.ember, poz, alet }), { s, sx: ters ? -s : undefined });

/** Ev sahibi / kullanıcı */
export const kisi = (x, y, { s = 1, poz = 'yan', ters = false, ust = '#2f8f8a', alt = '#3d5a80', sac = '#4a2f1d', sacTip = 'kisa', ten = P.skin3, alet } = {}) =>
  g(x, y, govde({ ust, alt, ayakkabi: '#e6ecf2', ten, sac, sacTip, poz, alet }), { s, sx: ters ? -s : undefined });

// ---------------------------------------------------------------- nesneler
export function takvim(x, y, { s = 1, ay: ayAdi = 'EKİM', isaret = [9], renk = P.ember } = {}) {
  let k = rr(4, 8, 150, 140, 14, P.navy, ' opacity=".14"') + rr(0, 0, 150, 140, 14, '#fff', ` stroke="${P.line}" stroke-width="2"`) + pa('M0 14a14 14 0 0 1 14-14h122a14 14 0 0 1 14 14v22H0Z', renk) + yazi(75, 25, ayAdi, { size: 14, fill: '#fff', ls: 1 }) + rr(30, -8, 8, 18, 4, P.navy3) + rr(112, -8, 8, 18, 4, P.navy3);
  for (let i = 0; i < 20; i++) {
    const cx = 18 + (i % 5) * 28.5, cy = 52 + Math.floor(i / 5) * 22;
    k += isaret.includes(i) ? ci(cx, cy, 10, renk) + ci(cx, cy, 3.5, '#fff') : rr(cx - 6, cy - 3, 12, 6, 3, '#d5dde7');
  }
  return g(x, y, k, { s });
}

export function saat(x, y, r = 34, { yelkovan = 0, akrep = 300, renk = P.navy } = {}) {
  const h = (a, l) => `M${f(x)} ${f(y)}L${f(x + l * Math.sin((a * Math.PI) / 180))} ${f(y - l * Math.cos((a * Math.PI) / 180))}`;
  return ci(x + 2, y + 4, r, P.navy, ' opacity=".14"') + ci(x, y, r, '#fff', ` stroke="${renk}" stroke-width="${f(r * 0.12)}"`) +
    Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return ci(x + r * 0.74 * Math.sin(a), y - r * 0.74 * Math.cos(a), i % 3 === 0 ? r * 0.06 : r * 0.035, P.muted); }).join('') +
    st(h(akrep, r * 0.45), renk, r * 0.1) + st(h(yelkovan, r * 0.65), P.ember, r * 0.07) + ci(x, y, r * 0.08, renk);
}

export function telefon(x, y, { s = 1, ekran: ek = 'wa' } = {}) {
  let k = rr(4, 8, 78, 146, 16, P.navy, ' opacity=".16"') + rr(0, 0, 78, 146, 16, P.navy) + rr(6, 14, 66, 118, 6, '#f3f6f9') + rr(30, 6, 18, 3, 1.5, '#33547d');
  if (ek === 'wa') k += rr(6, 14, 66, 18, 0, P.wa) + rr(12, 40, 40, 16, 6, '#fff') + rr(26, 62, 40, 16, 6, '#d9fdd3') + rr(12, 84, 34, 16, 6, '#fff') + rr(30, 106, 36, 16, 6, '#d9fdd3');
  if (ek === 'ara') k += ci(39, 60, 18, P.ok) + ik('phone', 29, 50, 20, '#fff', 2.4) + rr(18, 96, 42, 6, 3, '#9fb0c4') + rr(24, 108, 30, 6, 3, '#c3cdd9');
  if (ek === 'form') k += rr(12, 24, 54, 8, 3, P.navy) + [40, 58, 76].map((yy) => rr(12, yy, 54, 12, 3, '#fff', ` stroke="#c3cdd9" stroke-width="1.5"`)).join('') + rr(12, 100, 54, 16, 5, P.ember);
  if (ek === 'kamera') k += rr(6, 14, 66, 118, 6, '#26405f') + rr(20, 40, 38, 56, 6, '#e2e9f1') + rr(30, 70, 18, 10, 2, P.navy) + ci(39, 118, 8, '#fff');
  return g(x, y, k, { s });
}

export function balon(x, y, { w = 150, h = 64, renk = P.wa, satir = 2, ters = false, metin, fg = '#fff', size = 15 } = {}) {
  const tail = ters ? `M${w - 30} ${h - 2}l18 18-2-18Z` : 'M30 ' + (h - 2) + 'l-18 18 2-18Z';
  let k = rr(3, 6, w, h, 16, P.navy, ' opacity=".12"') + rr(0, 0, w, h, 16, renk) + pa(tail, renk);
  if (metin) k += yazi(w / 2, h / 2 + size * 0.36, metin, { size, fill: fg });
  else for (let i = 0; i < satir; i++) k += rr(16, 16 + i * 14, (w - 32) * (i === satir - 1 ? 0.6 : 1), 7, 3.5, fg, ' opacity=".85"');
  return g(x, y, k);
}

export function pano(x, y, { s = 1, n = 4, isaretli = 3, baslik } = {}) {
  let k = rr(5, 8, 130, 168, 12, P.navy, ' opacity=".14"') + rr(0, 0, 130, 168, 12, '#c8965f') + rr(10, 16, 110, 144, 6, '#fff') + rr(40, -8, 50, 22, 6, '#5a6b85') + rr(52, -14, 26, 10, 5, '#5a6b85');
  if (baslik) k += yazi(65, 38, baslik, { size: 12, fill: P.navy });
  for (let i = 0; i < n; i++) {
    const yy = (baslik ? 52 : 34) + i * 26;
    k += (i < isaretli ? rr(20, yy - 8, 16, 16, 4, P.ok) + st(`M23.5 ${yy}l3.5 3.5 6-7`, '#fff', 2.4) : rr(20, yy - 8, 16, 16, 4, '#fff', ` stroke="#b8c6d6" stroke-width="2"`)) + rr(44, yy - 3, 60 - (i % 2) * 14, 6, 3, '#c3cdd9');
  }
  return g(x, y, k, { s });
}

export function canta(x, y, { s = 1 } = {}) {
  return g(x, y, golge(70, 82, 78, 7) + pa('M44 4h52v18h-10V14H54v8H44Z', '#33547d') + rr(0, 20, 140, 60, 10, P.ember) + rr(0, 20, 140, 16, 8, '#bd2e0a') + rr(58, 30, 24, 12, 3, '#ffd2bf') + rr(8, 56, 124, 4, 2, '#000', ' opacity=".12"'), { s });
}

export function buyutec(x, y, { s = 1, r = 40, ic = '' } = {}) {
  return g(x, y, st(`M${f(r * 0.7)} ${f(r * 0.7)}l${f(r * 0.75)} ${f(r * 0.75)}`, P.navy, r * 0.28) + ci(0, 0, r, '#e8f4ff', ' opacity=".85"') + ic + ci(0, 0, r, 'none', ` stroke="${P.navy}" stroke-width="${f(r * 0.16)}"`) + pa(`M${f(-r * 0.55)} ${f(-r * 0.2)}a${f(r * 0.6)} ${f(r * 0.6)} 0 0 1 ${f(r * 0.4)}-${f(r * 0.38)}`, 'none', ` stroke="#fff" stroke-width="${f(r * 0.1)}" stroke-linecap="round"`), { s });
}

export function grafik(x, y, { s = 1, degerler = [90, 76, 62, 50], renk = P.ok, yon = 'asagi', w = 180, h = 130 } = {}) {
  let k = rr(4, 8, w, h, 14, P.navy, ' opacity=".12"') + rr(0, 0, w, h, 14, '#fff', ` stroke="${P.line}" stroke-width="2"`) + rr(18, h - 20, w - 36, 2, 1, '#c3cdd9');
  const bw = (w - 36) / degerler.length;
  degerler.forEach((v, i) => { const bh = (v / 100) * (h - 44); k += rr(24 + i * bw, h - 20 - bh, bw - 12, bh, 4, i === degerler.length - 1 ? renk : '#c3cdd9'); });
  k += yon === 'asagi' ? ok(28, 26, w - 26, h - 52, { renk, kalin: 3.5, egri: -0.1 }) : ok(28, h - 40, w - 26, 24, { renk, kalin: 3.5, egri: 0.1 });
  return g(x, y, k, { s });
}

export function ev(x, y, { s = 1, kayip = false, ic = true, renk = '#fff' } = {}) {
  let k = golge(110, 186, 130, 8) + pa('M-10 74 110 0l120 74Z', P.navy3) + rr(4, 70, 212, 116, 6, renk, ` stroke="${P.line}" stroke-width="2"`) + rr(160, 18, 22, 40, 2, '#9fb0c4');
  if (ic) {
    k += rr(4, 126, 212, 4, 0, P.line) + rr(108, 70, 4, 116, 0, P.line);
    k += [[18, 84], [124, 84], [18, 140], [124, 140]].map(([px, py]) => rr(px, py, 74, 32, 4, '#cfe5f9')).join('');
  }
  if (kayip) {
    k += ok(110, 20, 110, -34, { renk: P.ember, kalin: 5 }) + ok(-6, 110, -56, 110, { renk: P.ember, kalin: 5 }) + ok(226, 150, 276, 150, { renk: P.ember, kalin: 5 }) + ok(160, 196, 160, 236, { renk: '#ef8a5a', kalin: 4 });
  }
  return g(x, y, k, { s });
}

export function apartman(x, y, { w = 120, h = 180, renk = '#d9e2ec', isik = [], pencereRenk = '#ffffff', cati = true, kapi = true } = {}) {
  let k = rr(0, 0, w, h, 4, renk);
  if (cati) k += rr(-4, -8, w + 8, 10, 3, '#9fb0c4');
  const cols = Math.max(2, Math.floor((w - 16) / 26)), rows = Math.max(2, Math.floor((h - 30) / 30));
  const cw = (w - 16) / cols;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c;
    k += rr(8 + c * cw + 3, 12 + r * 30, cw - 6, 18, 2, isik.includes(i) ? '#ffd166' : pencereRenk, isik.includes(i) ? '' : ' opacity=".8"');
  }
  if (kapi) k += rr(w / 2 - 10, h - 24, 20, 24, 2, P.navy3);
  return g(x, y, k);
}

export function arac(x, y, { s = 1, ters = false } = {}) {
  const k = golge(110, 92, 120, 8) + pa('M0 20q0-16 16-16h120q14 0 22 10l28 30q8 4 8 14v14q0 10-10 10H10Q0 82 0 72Z', '#fff', ` stroke="${P.line}" stroke-width="2"`) +
    pa('M148 16h8q8 0 14 8l20 22h-42Z', '#9fc6ea') + rr(0, 48, 194, 12, 0, P.ember) + rr(0, 60, 194, 6, 0, P.navy) + pa('M14 16h124v26H14Z', P.navy) + yazi(76, 36, '7/24', { size: 18, fill: '#fff' }) +
    ci(44, 84, 16, '#26303d') + ci(44, 84, 7, '#c3cdd9') + ci(158, 84, 16, '#26303d') + ci(158, 84, 7, '#c3cdd9') + rr(184, 60, 10, 6, 2, '#ffd166');
  return g(x, y, k, { s, sx: ters ? -s : undefined });
}

export function kilavuz(x, y, { s = 1, renk = P.navy3 } = {}) {
  return g(x, y, rr(6, 8, 110, 140, 8, P.navy, ' opacity=".14"') + rr(0, 0, 110, 140, 8, renk) + rr(10, 0, 100, 140, 6, '#fff') + rr(10, 0, 6, 140, 0, '#000', ' opacity=".08"') +
    rr(26, 18, 70, 10, 3, renk) + [40, 52, 64, 76].map((yy, i) => rr(26, yy, 70 - (i % 2) * 18, 5, 2.5, '#c3cdd9')).join('') + rr(26, 92, 34, 30, 4, '#e6ecf2') + st('M32 112l8-8 6 6 8-10', P.ember, 2.4), { s });
}

export function sigortaKutusu(x, y, { s = 1, atik = 1 } = {}) {
  let k = rr(4, 8, 140, 150, 12, P.navy, ' opacity=".14"') + rr(0, 0, 140, 150, 12, '#e6ecf2', ` stroke="#b8c6d6" stroke-width="2"`) + rr(12, 14, 116, 122, 6, '#fff');
  for (let i = 0; i < 5; i++) {
    const down = i === atik;
    k += rr(20 + i * 22, 40, 16, 60, 3, '#d5dde7') + rr(22 + i * 22, down ? 74 : 44, 12, 22, 3, down ? P.ember : P.navy3);
  }
  return g(x, y, k, { s });
}

export function fis(x, y, { s = 1, takili = false } = {}) {
  let k = rr(0, 0, 60, 60, 12, '#fff', ` stroke="#b8c6d6" stroke-width="2"`) + ci(30, 30, 18, '#e6ecf2') + ci(23, 30, 3.5, P.navy) + ci(37, 30, 3.5, P.navy);
  const px = takili ? 30 : 92;
  k += st(`M${px + 18} 30c40 0 40 60 80 60`, '#33475f', 6) + rr(px - 6, 14, 26, 32, 8, '#e6ecf2', ` stroke="#9fb0c4" stroke-width="2"`) + (takili ? '' : rr(px - 16, 24, 10, 4, 1, '#9fb0c4') + rr(px - 16, 32, 10, 4, 1, '#9fb0c4'));
  return g(x, y, k, { s });
}

export function kova(x, y, { s = 1, kirli = true, w = 90, h = 100 } = {}) {
  return g(x, y, golge(w / 2, h + 4, w / 2 + 8, 6) + pa(`M0 0h${w}l-8 ${h}H8Z`, '#e8f1fb', ` stroke="#9fb0c4" stroke-width="3" opacity=".95"`) + pa(`M3 ${h * 0.35}h${w - 6}l-6 ${h * 0.65 - 3}H9Z`, kirli ? 'url(#gDirty)' : 'url(#gClean)') +
    (kirli ? Array.from({ length: 6 }, (_, i) => ci(16 + i * 11, h * 0.5 + (i % 3) * 12, 2.6, '#3c2a15')).join('') : '') + rr(-4, -4, w + 8, 8, 4, '#9fb0c4'), { s });
}

export function makine(x, y, { s = 1 } = {}) {
  return g(x, y, golge(70, 132, 84, 7) + rr(0, 20, 140, 96, 12, P.navy3) + rr(10, 30, 120, 40, 8, '#2c5a8f') + rr(18, 38, 50, 24, 4, '#7fe0a8') + yazi(43, 55, '45°', { size: 14, fill: P.navy }) + ci(100, 50, 12, '#fff', ` stroke="#9fb0c4" stroke-width="3"`) +
    rr(10, 80, 120, 26, 6, '#e6ecf2') + ci(28, 120, 12, '#26303d') + ci(112, 120, 12, '#26303d') + st('M120 0v20', '#5a6b85', 6) + st('M110 0h22', '#5a6b85', 6), { s });
}

export const kilit = (x, y, s = 1, renk = P.navy) => g(x, y, st('M-10-6v-8a10 10 0 0 1 20 0v8', renk, 5) + rr(-16, -6, 32, 26, 6, renk) + ci(0, 6, 4, '#fff'), { s });
export const cark = (x, y, r = 30, renk = P.navy3) => {
  let d = '';
  for (let i = 0; i < 16; i++) {
    const a1 = (i * Math.PI) / 8, a2 = ((i + 1) * Math.PI) / 8, R = i % 2 ? r * 0.82 : r;
    d += `${i ? 'L' : 'M'}${f(x + R * Math.cos(a1))} ${f(y + R * Math.sin(a1))}L${f(x + R * Math.cos(a2))} ${f(y + R * Math.sin(a2))}`;
  }
  return pa(d + 'Z', renk) + ci(x, y, r * 0.36, '#fff');
};
export const kalkan = (x, y, s = 1, renk = P.ok) => g(x, y, pa('M0-34 28-24v18C28 14 12 28 0 34-12 28-28 14-28-6v-18Z', renk) + st('M-11 0l8 8 15-15', '#fff', 5), { s });
export const tik = (x, y, s = 1) => rozet(x, y, 'ok', 18 * s);


// ---------------------------------------------------------------- ek parçalar
export const sembol = (name, x, y, s = 1, renk = '#7fe0a8') => g(x, y, ekranSembol[name](0, 0, renk), { s });

/** Beyaz kart (panel) */
export const kart = (x, y, w, h, { renk = '#fff', rx = 18, golgeli = true, cizgi = P.line } = {}) =>
  (golgeli ? rr(x + 4, y + 8, w, h, rx, P.navy, ' opacity=".1"') : '') + rr(x, y, w, h, rx, renk, cizgi ? ` stroke="${cizgi}" stroke-width="2"` : '');

/** Yakınlaştırma dairesi: hedef noktaya çizgiyle bağlı büyüteç penceresi */
export function yakin(cx, cy, r, inner, { hedef, renk = P.navy } = {}) {
  const id = `y${Math.round(cx)}${Math.round(cy)}`;
  let k = '';
  if (hedef) k += st(`M${f(hedef[0])} ${f(hedef[1])}L${f(cx)} ${f(cy)}`, renk, 2.5, ' stroke-dasharray="5 5"') + ci(hedef[0], hedef[1], 7, 'none', ` stroke="${renk}" stroke-width="3"`);
  k += ci(cx + 3, cy + 6, r, P.navy, ' opacity=".14"') + `<clipPath id="${id}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/></clipPath>` + ci(cx, cy, r, '#fff') + `<g clip-path="url(#${id})">${inner}</g>` + ci(cx, cy, r, 'none', ` stroke="${renk}" stroke-width="5"`);
  return k;
}

/** Termometre; seviye 0–1 */
export function termometre(x, y, { seviye = 0.5, renk, s = 1 } = {}) {
  const c = renk || (seviye > 0.66 ? P.ember : seviye < 0.3 ? P.cold : P.warn);
  const h = 120, fill = 14 + seviye * (h - 30);
  return g(x, y, rr(-14, -4, 28, h + 4, 14, P.navy, ' opacity=".12"') + rr(-12, -h + 8, 24, h, 12, '#fff', ` stroke="${P.navy}" stroke-width="3"`) + rr(-5, 6 - fill, 10, fill, 5, c) + ci(0, 14, 17, '#fff', ` stroke="${P.navy}" stroke-width="3"`) + ci(0, 14, 11, c) +
    [0, 1, 2, 3, 4].map((i) => rr(6, -h + 24 + i * 18, 8, 2.5, 1, P.navy)).join(''), { s });
}

export function bavul(x, y, { s = 1, renk = P.ember } = {}) {
  return g(x, y, golge(50, 4, 56, 6) + pa('M34-118h32v14h-8v-6H42v6h-8Z', P.navy3) + rr(0, -106, 100, 104, 14, renk) + rr(14, -106, 8, 104, 0, '#000', ' opacity=".14"') + rr(78, -106, 8, 104, 0, '#000', ' opacity=".14"') + ci(18, 2, 7, '#26303d') + ci(82, 2, 7, '#26303d'), { s });
}

export function evKucuk(x, y, { s = 1, renk = '#f4efe6', cati = '#b2563a', isik = false } = {}) {
  return g(x, y, pa('M-6-60 40-96l46 36Z', cati) + rr(0, -62, 80, 62, 2, renk) + rr(12, -48, 20, 18, 2, isik ? '#ffd166' : '#cfe5f9') + rr(48, -48, 20, 18, 2, isik ? '#ffd166' : '#cfe5f9') + rr(30, -26, 20, 26, 2, P.navy3), { s });
}

export const kabarcik = (x, y, r = 6, renk = '#fff') => ci(x, y, r, 'none', ` stroke="${renk}" stroke-width="2.4"`) + ci(x - r * 0.3, y - r * 0.3, r * 0.25, renk);

/** Brülör yakın görünümü (alevli veya alevsiz) */
export function brulor(x, y, { alevli = true, kivilcimli = false, s = 1, renk = 'mavi', n = 7 } = {}) {
  let k = rr(0, 0, n * 30 + 10, 26, 6, '#9fb0c4') + rr(0, 26, n * 30 + 10, 16, 4, '#5a6b85') + Array.from({ length: n }, (_, i) => ci(20 + i * 30, 13, 4, '#33475f')).join('');
  if (alevli) k += Array.from({ length: n }, (_, i) => alev(20 + i * 30, 4, 0.8 + (i % 2) * 0.12, renk)).join('');
  if (kivilcimli) k += kivilcim(n * 15 - 4, -26, 1.4) + st(`M${n * 15 - 10} 0v-22l10-8`, '#5a6b85', 4);
  return g(x, y, k, { s });
}

/** Isıtma/su için düz çizgi grafik (dalgalı ya da düz) */
export function cizgi(x, y, { w = 220, h = 90, tip = 'dalgali', renk = P.ember } = {}) {
  let d = `M0 ${h / 2}`;
  if (tip === 'dalgali') for (let i = 0; i < 6; i++) d += `q${w / 12} ${i % 2 ? h * 0.8 : -h * 0.8} ${w / 6} 0`;
  else if (tip === 'nabiz') for (let i = 0; i < 6; i++) d += `h${w / 24}v${-h * 0.4}h${w / 24}v${h * 0.4}h${w / 12}`;
  else if (tip === 'sabit') d += `C${w * 0.15} ${h * 0.1} ${w * 0.25} ${h * 0.1} ${w * 0.35} ${h * 0.1}H${w}`;
  else d += `C${w * 0.3} ${h * 0.1} ${w * 0.6} 0 ${w} 0`;
  return g(x, y, kart(-16, -16, w + 32, h + 32, {}) + rr(0, h + 2, w, 2, 1, '#c3cdd9') + st(d, renk, 4));
}

// ---------------------------------------------------------------- şehir, semt ve doğa
export const agac = (x, y, s = 1, renk = '#5fae74') => g(x, y, rr(-4, -26, 8, 26, 3, '#8b6a4a') + ci(0, -40, 22, renk) + ci(-12, -30, 14, renk) + ci(12, -30, 14, renk) + ci(-6, -46, 8, '#fff', ' opacity=".15"'), { s });
export const tepe = (y, renk = 'url(#gHill)', dalgaH = 40) => pa(`M0 ${y}q160-${dalgaH} 320-10t320-20V400H0Z`, renk);
export const sehirDokusu = (y, { renk = '#c3d0de', isik = false, ton = 0 } = {}) => {
  const b = [[0, 70, 90], [56, 50, 130], [96, 64, 100], [150, 44, 150], [184, 80, 110], [250, 54, 140], [296, 70, 96], [356, 48, 160], [396, 84, 112], [470, 56, 136], [516, 72, 104], [578, 62, 140]];
  return b.map(([bx, bw, bh], i) => apartman(bx, y - bh, { w: bw, h: bh, renk: i % 2 ? renk : '#d3dde8', isik: isik ? [(i * 3) % 7, (i * 5) % 9] : [], cati: false, kapi: false, pencereRenk: ton ? '#9fb7d6' : '#fff' })).join('');
};

/** Ankara Kalesi (Altındağ): tepe üzerinde mazgallı surlar ve kuleler */
export function kale(x, y, { s = 1, renk = '#8c6f57' } = {}) {
  let k = pa('M-170 60Q-80-10 0-14T170 60Z', 'url(#gHill)');
  const crenel = (bx, by, bw) => Array.from({ length: Math.floor(bw / 12) }, (_, i) => rr(bx + i * 12, by - 8, 7, 9, 0, renk)).join('');
  k += rr(-120, -40, 240, 50, 0, renk) + crenel(-120, -40, 240);
  for (const [tx, tw, th] of [[-120, 34, 86], [-30, 40, 110], [80, 36, 92]]) k += rr(tx, -th + 10, tw, th, 0, '#7a5e48') + crenel(tx, -th + 10, tw) + rr(tx + tw / 2 - 4, -th + 30, 8, 14, 4, '#3d2e22');
  k += pa('M-12-6h24v16h-24Z', '#3d2e22') + rr(-2, -150, 3, 48, 0, '#5a6b85') + pa('M1-150h26l-6 8 6 8H1Z', P.ember);
  return g(x, y, k, { s });
}

/** Atakule (Çankaya): ince gövde, üstte kubbeli gözlem bölümü */
export function atakule(x, y, { s = 1 } = {}) {
  let k = rr(-10, -250, 20, 250, 3, '#e6ecf2', ` stroke="#b8c6d6" stroke-width="2"`) + rr(-3, -250, 6, 250, 0, '#c3cdd9');
  k += pa('M-38-262q0-30 38-34t38 34v8q-38 12-76 0Z', '#dfe7f1', ` stroke="#9fb0c4" stroke-width="2"`) + rr(-38, -268, 76, 10, 4, '#7fa7d3') + pa('M-26-296q26-30 52 0Z', '#c3cdd9') + rr(-2, -340, 4, 46, 0, '#9fb0c4') + ci(0, -340, 4, P.ember);
  k += pa('M-40 0h80l-10-24h-60Z', '#c3cdd9');
  return g(x, y, k, { s });
}

/** Estergon Kalesi (Keçiören): surlar ve konik çatılı kuleler */
export function estergon(x, y, { s = 1 } = {}) {
  let k = pa('M-180 50Q-90-10 0-12T180 50Z', 'url(#gHill)') + rr(-130, -46, 260, 56, 0, '#cbb796') + Array.from({ length: 21 }, (_, i) => rr(-130 + i * 12.5, -54, 7, 9, 0, '#cbb796')).join('');
  for (const [tx, th] of [[-130, 104], [-40, 132], [60, 116], [114, 92]]) k += rr(tx - 4, -th + 10, 34, th, 0, '#bca37f') + pa(`M${tx - 8} ${-th + 12}l21-36 21 36Z`, '#9a3b22') + rr(tx + 9, -th + 30, 8, 14, 4, '#4a3a28');
  k += pa('M-14-6q14-20 28 0v16h-28Z', '#4a3a28');
  return g(x, y, k, { s });
}

/** Mogan Gölü (Gölbaşı): göl, sazlık ve kuşlar */
export function gol(y, { kus = true } = {}) {
  let k = pa(`M0 ${y}q160-30 320-6t320-10V400H0Z`, 'url(#gHill)') + pa(`M40 ${y + 40}q260-40 560-8q-40 70-300 70T40 ${y + 40}Z`, 'url(#gLake)') + pa(`M120 ${y + 58}h160M360 ${y + 66}h120`, 'none', ' stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"');
  for (let i = 0; i < 9; i++) k += st(`M${60 + i * 9} ${y + 70}q${(i % 2) * 6 - 3}-26 ${(i % 3) * 3} ${-40 - (i % 3) * 8}`, '#5f8f4e', 3);
  if (kus) k += st('M430 110q8-8 16 0 8-8 16 0M480 140q6-6 12 0 6-6 12 0M380 130q6-6 12 0 6-6 12 0', P.navy3, 2.6);
  return k;
}

// ---------------------------------------------------------------- birleştirme
/**
 * Sahne SVG'si üretir.
 * @param {{key:string, alt:string, ton?:string, ciz:Function}} spec
 */
export function sahneSvg(spec, ciz) {
  const ton = TON[spec.ton || 'notr'] || TON.notr;
  const parts = [].concat(ciz).flat(Infinity).filter(Boolean).join('');
  const body = arkaplan(spec.ton) + parts;
  const used = new Set([...body.matchAll(/url\(#(\w+)\)/g)].map((m) => m[1]));
  const defs = lin('gBg', [[0, ton[0]], [1, ton[1]]]) + [...used].filter((id) => DEFS[id]).map((id) => DEFS[id]).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" font-family="Archivo,'Helvetica Neue',Arial,sans-serif"><title>${xe(spec.alt)}</title><defs>${defs}</defs>${body}</svg>`;
}
