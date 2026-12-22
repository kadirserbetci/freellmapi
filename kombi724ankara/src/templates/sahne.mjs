// Özgün teknik çizimler (vektör, 640×400): beyaz zemin, lacivert çizgi, metal ve termal renk geçişleri.
// Turuncu yalnızca sıcak devreyi ve dikkat noktasını, mavi soğuk devreyi gösterir.
// Gerçek bir marka veya modelin çizimi değildir; logo, marka taklidi, insan figürü ve fiyat içermez.
// Bileşenler SVG metni döndürür; sahne tanımları content/sahneler.mjs dosyasındadır.
import { sprite } from './icons.mjs';

export const W = 640;
export const H = 400;

/** Sitenin renkleri: lacivert çizgi ve yazı, turuncu sıcak devre ve vurgu, mavi soğuk devre */
export const P = {
  navy: '#0b2545', navy2: '#1f4472', navy3: '#5a6b85', ink: '#13223a',
  ember: '#e03400', emberL: '#ff7a45', emberS: '#fde9e1',
  porc: '#f3f6f9', mist: '#e6ecf2', line: '#c3cedb', muted: '#4d5b70', steel: '#8796ab',
  ok: '#1d7a4a', okL: '#1d7a4a',
  cold: '#3a6ea5', coldL: '#7fb0e6',
  warn: '#c98a00', danger: '#c62f22', gas: '#d99a10', wa: '#0e7a3e', white: '#ffffff',
};
const YAZI = P.navy, PANEL = '#ffffff', KENAR = '#c3cedb', KOYU = '#ffffff', GOLGE = '#0b2545';

// Simge seti (icons.mjs) yeniden kullanılır: 24×24 çizgi simgeler
const ICONS = {};
for (const m of sprite.matchAll(/<symbol id="i-([\w-]+)" viewBox="([^"]+)">([\s\S]*?)<\/symbol>/g)) ICONS[m[1]] = { vb: m[2], body: m[3] };

const f = (v) => Math.round(v * 10) / 10, f2 = (v) => Math.round(v * 100) / 100;
const xe = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const g = (x, y, inner, { s = 1, r = 0, op, sx } = {}) =>
  `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${sx ? ` scale(${sx} ${s})` : s !== 1 ? ` scale(${s})` : ''}"${op != null ? ` opacity="${op}"` : ''}>${inner}</g>`;
export const rr = (x, y, w, h, rx, fill, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${rx ? ` rx="${f(rx)}"` : ''} fill="${fill}"${extra}/>`;
export const ci = (cx, cy, r, fill, extra = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}"${extra}/>`;
export const pa = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
export const st = (d, color, w, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const cerceve = (x, y, w, h, rx, renk, sw = 1.5, op) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(rx)}" fill="none" stroke="${renk}" stroke-width="${sw}"${op ? ` stroke-opacity="${op}"` : ''}/>`;

/** Büyük harfle yazılmış etiketleri cümle düzenine çevirir; ekranda görünen kodlar (OFF, RESET) olduğu gibi kalır. */
const AYNEN = new Set(['OFF', 'RESET']);
export const cumle = (t) => {
  const s = String(t);
  if (AYNEN.has(s) || !/\p{Lu}{3}/u.test(s) || s !== s.toLocaleUpperCase('tr').replace(/ BAR/g, ' BAR')) return s;
  const k = s.toLocaleLowerCase('tr');
  return k.charAt(0).toLocaleUpperCase('tr') + k.slice(1);
};
export const yazi = (x, y, t, { size = 16, fill = YAZI, w = 650, anchor = 'middle', ls } = {}) =>
  `<text x="${f(x)}" y="${f(y)}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}" fill="${fill}"${ls ? ` letter-spacing="${ls}"` : ''}>${xe(cumle(t))}</text>`;

/** Simge setinden çizgi simge */
export const ik = (name, x, y, size = 24, color = P.navy, sw = 2) => {
  const i = ICONS[name];
  if (!i) throw new Error(`Simge yok: ${name}`);
  return `<svg x="${f(x)}" y="${f(y)}" width="${f(size)}" height="${f(size)}" viewBox="${i.vb}" overflow="visible"><g fill="none" stroke="${color}" color="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${i.body}</g></svg>`;
};

// ---------------------------------------------------------------- tanımlar (yalnızca kullanılanlar eklenir)
const lin = (id, stops, vertical = true) => `<linearGradient id="${id}"${vertical ? ' x1="0" y1="0" x2="0" y2="1"' : ''}>${stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>`;
const rad = (id, c, op) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const METAL = [[0, '#7f8ea3'], [0.28, '#f4f7fa'], [0.52, '#c3cedb'], [0.78, '#94a4b8'], [1, '#66768c']];
const BAKIR = [[0, '#8a4a22'], [0.32, '#f3bd93'], [0.58, '#d07f4a'], [1, '#7c401d']];
const DEFS = {
  gGovde: lin('gGovde', [[0, '#d3dce6'], [0.09, '#ffffff'], [0.6, '#f4f7fa'], [1, '#c6d1de']], false),
  gGolge: lin('gGolge', [[0, GOLGE, 0], [0.62, GOLGE, 0], [1, GOLGE, 0.12]]),
  gCam: lin('gCam', [[0, '#28497a'], [0.42, '#0f2c52'], [1, '#081c38']]),
  gMetal: lin('gMetal', METAL, false),
  gMetalY: lin('gMetalY', METAL),
  gBakir: lin('gBakir', BAKIR, false),
  gCopper: lin('gCopper', BAKIR),
  gPirinc: lin('gPirinc', [[0, '#8a6a28'], [0.32, '#f7e5b2'], [0.6, '#d3ae58'], [1, '#7a5d22']], false),
  gHot: lin('gHot', [[0, '#ffb08a'], [0.4, '#f0622f'], [1, '#cf3c0d']]),
  gCold: lin('gCold', [[0, '#d3e5f7'], [0.5, '#a6c4e4'], [1, '#7ba4d1']]),
  gOff: lin('gOff', [[0, '#ffffff'], [1, '#d3dce6']]),
  gTopCold: lin('gTopCold', [[0, '#cfe2f6'], [0.38, '#a9c7e8'], [0.58, '#ff9a70'], [1, '#d9471d']]),
  gBotCold: lin('gBotCold', [[0, '#ffa27a'], [0.4, '#e8602f'], [0.6, '#a9c7e8'], [1, '#7ba4d1']]),
  gSide: lin('gSide', [[0, '#d9471d'], [0.42, '#ff9a70'], [0.6, '#b9d3ee'], [1, '#7ba4d1']], false),
  gNavy: lin('gNavy', [[0, '#1f4472'], [1, '#0b2545']]),
  gSkyGun: lin('gSkyGun', [[0, '#a9d2fb'], [1, '#e6f2ff']]),
  gSkyGece: lin('gSkyGece', [[0, '#0b2545'], [1, '#2b558a']]),
  gSkyKar: lin('gSkyKar', [[0, '#b0c4da'], [1, '#e6edf5']]),
  gSkyGunes: lin('gSkyGunes', [[0, '#ffd58a'], [1, '#fff1d3']]),
  gDirty: lin('gDirty', [[0, '#a07a45'], [1, '#5d4325']]),
  gClean: lin('gClean', [[0, '#d8ecfb'], [1, '#9cc7ec']]),
  gLeaf: lin('gLeaf', [[0, '#7fd3a4'], [1, '#2f8f5b']]),
  gTank: lin('gTank', [[0, '#7d1a10'], [0.3, '#ee6a55'], [0.56, '#c9301f'], [1, '#6b140b']], false),
  gAlev: lin('gAlev', [[0, '#ffd9a1'], [0.35, '#ff9a4d'], [0.8, '#e8490f'], [1, '#4a86c9']]),
  gAlevM: lin('gAlevM', [[0, '#ffb27a'], [0.3, '#7db4ea'], [1, '#2f6db3']]),
  rGlow: rad('rGlow', '#ff7a45', 0.34),
  rCold: rad('rCold', '#7fb0e6', 0.34),
};

/** Işık tonu: beyaz zeminin ortasındaki çok hafif renk */
const TON = { notr: '#eaf0f7', sicak: '#ffe9df', soguk: '#dfecf9', yesil: '#e0f1e7', gunes: '#fff0d2', gece: '#e2e9f3', lacivert: '#e6edf6', mor: '#ece9f7' };

// ---------------------------------------------------------------- temel parçalar
export const golge = (cx, cy, rx, ry = 8, op = 0.42) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${GOLGE}" opacity="${f2(op * 0.3)}"/>`;
/** Cisim gölgesi: iki kademeli ötelenmiş kutu */
const kutuGolge = (x, y, w, h, rx) => rr(x + 7, y + 11, w, h, rx + 2, GOLGE, ' opacity=".07"') + rr(x + 3, y + 5, w, h, rx + 1, GOLGE, ' opacity=".1"');

export function ok(x1, y1, x2, y2, { renk = P.ember, kalin = 4, egri = 0, kesik = false } = {}) {
  const mx = (x1 + x2) / 2 - (y2 - y1) * egri, my = (y1 + y2) / 2 + (x2 - x1) * egri;
  const a = Math.atan2(y2 - my, x2 - mx), kl = Math.max(2.2, kalin * 0.72);
  const L = kl * 3.6, uc = (d) => `${f(x2 - L * Math.cos(a + d))} ${f(y2 - L * Math.sin(a + d))}`;
  return st(`M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`, renk, kl, kesik ? ` stroke-dasharray="${f(kl * 2.4)} ${f(kl * 2.4)}"` : '') + st(`M${uc(0.55)}L${f(x2)} ${f(y2)}L${uc(-0.55)}`, renk, kl);
}

/** Bilgi etiketi: beyaz plaka, solda renkli nokta ya da simge */
export function etiket(x, y, t, { bg = P.navy3, fg = YAZI, size = 15, ikon, op } = {}) {
  const m = cumle(t), sz = Math.max(13, size), h = Math.round(sz * 2.1), bas = sz * (ikon ? 2.1 : 1.65);
  const w = Math.round([...m].reduce((a, c) => a + (/[ıiljtfr.,·:’ ]/.test(c) ? 0.33 : /[mwMWÇĞŞÖÜ]/.test(c) ? 0.78 : 0.575), 0) * sz + bas + sz * 0.95);
  return g(x - w / 2, y - h / 2, rr(0, 0, w, h, h / 2, KOYU, ` stroke="${KENAR}" stroke-width="1.4"${op != null ? ` opacity="${op}"` : ''}`) +
    (ikon ? ik(ikon, sz * 0.6, (h - sz * 1.15) / 2, sz * 1.15, bg, 2.2) : ci(sz * 0.95, h / 2, sz * 0.27, bg)) +
    yazi(bas, h / 2 + sz * 0.35, m, { size: sz, fill: fg, anchor: 'start', w: 600 }));
}

export function rozet(x, y, tip = 'ok', r = 18) {
  const c = { ok: P.ok, hayir: P.danger, uyari: P.warn, soru: P.navy, bilgi: P.cold }[tip];
  const sym = {
    ok: st('M-6 0.5l4 4 8-8.5', c, 2.6), hayir: st('M-5 -5l10 10M5 -5l-10 10', c, 2.6), uyari: st('M0 -6.5v7M0 5.6v.4', c, 2.9),
    soru: st('M-3.6 -3.4a3.8 3.8 0 1 1 5.4 3.4c-1.2.6-1.8 1.4-1.8 2.6M0 6v.3', c, 2.5), bilgi: st('M0 -1v7M0 -6v.3', c, 2.7),
  }[tip];
  return ci(x, y, r, KOYU, ` stroke="${c}" stroke-width="2.4"`) + g(x, y, sym, { s: r / 12 });
}

export const alev = (x, y, s = 1, renk = 'mavi') =>
  g(x, y, (renk === 'mavi' ? '' : `<ellipse cx="0" cy="-20" rx="44" ry="46" fill="url(#rGlow)"/>`) +
    pa('M0 0C-13 0-19-12-13-26c3 7 7 8 8 4 2-10 4-18 11-28 1 12 13 20 13 34C19-6 12 0 0 0Z', renk === 'mavi' ? 'url(#gAlevM)' : 'url(#gAlev)') +
    pa('M0-2c-5 0-8-5-5-11 2 2.500 3.500 2.500 3.500 1 1-5 2.500-7 4.500-10 1 5 4.500 8 4.500 13 0 4-3 7-7.500 7Z', renk === 'mavi' ? '#d8ecff' : '#ffe9c4', ' opacity=".9"'), { s });
export const kar = (x, y, s = 1, renk = '#5b8ec4', sw = 2.6) =>
  g(x, y, st('M0-12V12M-10.4-6 10.4 6M-10.4 6 10.4-6M-3-10l3 3 3-3M-3 10l3-3 3 3M-11.5-1.5l3 1.500-1 3.300M11.5 1.5l-3-1.500 1-3.300', renk, Math.min(sw, 2.2)), { s });
export const damla = (x, y, s = 1, renk = '#5aa0e6') => g(x, y, pa('M0-16C6-6 10-1 10 5A10 10 0 0 1-10 5C-10-1-6-6 0-16Z', renk) + st('M-4 4a5 5 0 0 0 4 5', '#fff', 1.8, ' opacity=".75"'), { s });
export const ay = (x, y, r = 22) => pa(`M${f(x + r * 0.3)} ${f(y - r)}a${r} ${r} 0 1 0 ${f(r * 0.7)} ${f(r * 1.7)}a${f(r * 0.85)} ${f(r * 0.85)} 0 1 1-${f(r * 0.7)}-${f(r * 1.7)}Z`, '#e8e4d6');
export const kivilcim = (x, y, s = 1, renk = '#f0a010') => g(x, y, st('M0 0l6-8 2 6 8-9M3 6l5 2', renk, 2.6), { s });
export const dalga = (x, y, { n = 3, renk = P.ember, ara = 18, boy = 1, op = 0.75 } = {}) =>
  st(Array.from({ length: n }, (_, i) => `M${f(x + i * ara)} ${f(y)}q7 ${-9 * boy} 0 ${-18 * boy}q-7 ${-9 * boy} 0 ${-18 * boy}`).join(''), renk, 2.4, ` opacity="${op}"`);
export const ses = (x, y, { renk = P.ember, s = 1, ters = false } = {}) =>
  g(x, y, [10, 20, 30].map((r, i) => st(`M${r * 0.5} ${f(-r * 0.87)}A${r} ${r} 0 0 1 ${r * 0.5} ${f(r * 0.87)}`, renk, 2.4, ` opacity="${1 - i * 0.28}"`)).join(''), { s, sx: ters ? -s : undefined });
export const yaprak = (x, y, s = 1, r = 0, renk = 'url(#gLeaf)') => g(x, y, pa('M0 0C-2-18 10-32 30-34 30-14 18 0 0 0Z', renk) + st('M2-2C8-12 16-20 24-28', KOYU, 1.4, ' opacity=".5"'), { s, r });
export const kabarcik = (x, y, r = 6, renk = '#5b8ec4') => ci(x, y, r, 'none', ` stroke="${renk}" stroke-width="1.8"`) + ci(x - r * 0.3, y - r * 0.3, r * 0.22, renk);

// ---------------------------------------------------------------- zemin ve oda
export function arkaplan(ton = 'notr') {
  return rr(0, 0, W, H, 0, '#ffffff') + `<ellipse cx="320" cy="190" rx="430" ry="290" fill="url(#gBg)"/>` + rr(0, 0, W, H, 0, 'url(#pIzgara)');
}

/** Dış hava göstergesi: ince çerçeveli pencere */
export function pencere(x, y, { tip = 'gun', w = 128, h = 150 } = {}) {
  const sky = { gun: 'gSkyGun', gece: 'gSkyGece', kar: 'gSkyKar', gunes: 'gSkyGunes' }[tip] || 'gSkyGun';
  let s = rr(x, y, w, h, 3, `url(#${sky})`);
  if (tip === 'gunes' || tip === 'gun') s += ci(x + w - 36, y + 38, tip === 'gunes' ? 15 : 10, '#ffc23a') + (tip === 'gunes' ? ci(x + w - 36, y + 38, 25, '#ffd166', ' opacity=".35"') : '');
  if (tip === 'gece') s += ay(x + w - 42, y + 42, 12) + [[28, 30], [52, 52], [26, 82], [88, 96]].map(([a, b]) => ci(x + a, y + b, 1.5, '#dfe5ea')).join('');
  if (tip === 'kar') s += [[22, 24], [46, 40], [82, 22], [104, 50], [28, 62], [84, 72], [98, 94], [40, 98], [76, 112], [20, 122], [110, 128], [50, 132]].filter(([a, b]) => a < w - 8 && b < h - 8).map(([a, b], i) => ci(x + a, y + b, i % 3 ? 1.9 : 2.7, '#ffffff')).join('');
  s += st(`M${x + w / 2} ${y}v${h}M${x} ${f(y + h * 0.46)}h${w}`, '#ffffff', 5) + cerceve(x, y, w, h, 3, '#ffffff', 8) + cerceve(x - 4, y - 4, w + 8, h + 8, 5, KENAR, 1.6) + st(`M${x - 10} ${y + h + 7}h${w + 20}`, '#b9c6d6', 4);
  return s;
}

export function oda({ pencere: pt, px = 462, py = 58 } = {}) {
  return rr(0, 322, W, 78, 0, '#eef2f7') + st('M0 322H640', KENAR, 1.6) + (pt ? pencere(px, py, { tip: pt }) : '');
}

// ---------------------------------------------------------------- kombi ve ekran
export const ekranSembol = {
  alev: (x, y, c) => g(x, y, pa('M0 6c-4 0-6-3-4-8 1 2 2 2 2 1 0-3 1-5 3-8 0 4 4 6 4 10 0 3-2 5-5 5Z', c)),
  petek: (x, y, c) => g(x, y, st('M-6-5v10M-2-5v10M2-5v10M6-5v10M-8-3h16M-8 3h16', c, 1.8)),
  musluk: (x, y, c) => g(x, y, st('M-7-3h7a3 3 0 0 1 3 3v2M-7-6v6', c, 1.8) + ci(3, 6, 1.6, c)),
  kar: (x, y, c) => kar(x, y, 0.45, c, 2.2),
  anahtar: (x, y, c) => g(x, y, st('M-5 5l6-6M2-6a3 3 0 1 0 4 4', c, 2)),
  uyari: (x, y, c) => g(x, y, st('M0-6 7 6H-7ZM0-2v3', c, 1.7)),
  reset: (x, y, c) => g(x, y, st('M5-3a6 6 0 1 0 1 5M5-7v4H1', c, 1.8)),
};

export function kombi({ x = 90, y = 92, s = 1, ekran = '', durum = 'on', semboller = [], baca = true, acik = false, damla: dml = false, boru = true, isaret = false } = {}) {
  const scr = { on: '#ffffff', hata: '#ff8a4b', off: '#7f93b0', uyari: '#ffc46b', kapali: '#5a7299' }[durum] || '#ffffff';
  let k = '';
  if (baca) k += rr(47, -52, 26, 56, 1, 'url(#gMetal)') + rr(42, -13, 36, 14, 2, 'url(#gMetal)') + st('M47-40h26', '#66768c', 1.2);
  if (boru) {
    const cols = [P.ember, P.emberL, P.gas, P.cold, '#6d8fb5'];
    k += cols.map((c, i) => rr(19 + i * 19, 168, 7, 42, 1, 'url(#gBakir)') + rr(16 + i * 19, 178, 13, 9, 1.5, 'url(#gPirinc)') + rr(18 + i * 19, 197, 9, 5, 1, c)).join('');
  }
  k += kutuGolge(0, 0, 120, 172, 9) + rr(0, 0, 120, 172, 9, 'url(#gGovde)') + rr(0, 0, 120, 172, 9, 'url(#gGolge)');
  if (acik) {
    k += rr(8, 8, 104, 108, 4, '#17315a', ' stroke="#8796ab" stroke-width="1.4"') + rr(13, 18, 15, 66, 7.5, 'url(#gTank)') +
      rr(46, 13, 32, 17, 4, '#9fb0c5') + ci(62, 21.5, 5.5, '#8796ab') + ci(62, 21.5, 2, '#0b2545') +
      rr(36, 32, 52, 42, 5, 'url(#gMetalY)') + st('M42 39h40M42 46h40M42 60h40M42 67h40', '#66768c', 1.3) + ci(62, 53, 7.5, '#0b2545', ' stroke="#8796ab" stroke-width="1.5"') + ci(62, 53, 4, P.ember) +
      st('M46 74v14H33v16M78 74v18M62 74v30', '#c67a48', 3.2) + st('M46 74v14H33v16M78 74v18M62 74v30', '#f0b98f', 1) +
      rr(38, 97, 27, 11, 1.5, 'url(#gMetalY)') + st('M38 100.5h27M38 104h27', '#66768c', 0.8) + ci(82, 100, 10, '#0b2545', ' stroke="#8796ab" stroke-width="1.6"') + ci(82, 100, 3.4, '#c3cedb') +
      rr(94, 34, 13, 42, 1.5, '#1c6f47') + rr(97, 39, 7, 8, 0.8, '#0c0f11') + rr(97, 52, 7, 4, 0.8, '#d9c27a') + st('M97 62h7M97 67h7', '#8fe0b4', 1);
  } else {
    k += st('M12 14h96', '#fff', 1.4, ' opacity=".9"') + rr(46, 24, 28, 2.4, 1.2, '#c3cedb');
  }
  k += cerceve(0.7, 0.7, 118.6, 170.6, 8.4, '#9fb0c5', 1.5) + st('M1.500 120.500h117', '#9fb0c5', 1.2) + st('M1.500 122h117', '#fff', 1);
  // kumanda ekranı
  k += rr(18, 127, 84, 27, 4, 'url(#gCam)');
  const syms = semboller.slice(0, 3), tx = syms.length ? 60 + syms.length * 6 : 60;
  if (ekran) k += yazi(tx, 146, ekran, { size: ekran.length > 4 ? 13 : 16, fill: scr, w: 600 });
  syms.forEach((sy, i) => { k += ekranSembol[sy](31 + i * 14, 140.500, scr); });
  k += ci(60, 163, 3.6, '#e6ecf2', ' stroke="#9fb0c5" stroke-width="1"') + (durum === 'kapali' ? '' : ci(60, 163, 1.5, durum === 'hata' ? P.ember : durum === 'uyari' ? '#d18a12' : '#2f8f5b'));
  if (isaret) k += ci(60, 163, 10, 'none', ` stroke="${P.ember}" stroke-width="2.6"`) + ci(60, 163, 17, 'none', ` stroke="${P.ember}" stroke-width="1.8" opacity=".5"`);
  if (dml) k += damla(70, 236, 0.7) + damla(52, 258, 0.5);
  return g(x, y, k, { s });
}

/** Büyük ekran (kod, sembol veya sıcaklık) */
export function ekran(x, y, { w = 230, h = 124, metin = '', alt = '', semboller = [], renk = '#ffffff', s = 1 } = {}) {
  let k = kutuGolge(0, 0, w, h, 12) + rr(0, 0, w, h, 12, 'url(#gMetalY)') + rr(3, 3, w - 6, h - 6, 10, 'url(#gCam)');
  const big = Math.min(58, ((w - 40) / Math.max(metin.length, 2)) * 1.5);
  if (metin) k += `<ellipse cx="${f(w / 2)}" cy="${f(h / 2)}" rx="${f(w * 0.4)}" ry="${f(h * 0.36)}" fill="url(#rGlow)" opacity=".5"/>` + yazi(w / 2, h / 2 + big * 0.35 - (alt ? 9 : 0), metin, { size: f(big), fill: renk, w: 600 });
  if (alt) k += yazi(w / 2, h - 22, alt, { size: 14, fill: '#c9d4e5', w: 500 });
  semboller.forEach((sy, i) => { k += g(30 + i * 34, h - 28, ekranSembol[sy](0, 0, renk), { s: 1.5 }); });
  return g(x, y, k, { s });
}

// ---------------------------------------------------------------- petek, vana, boru
export function petek(x, y, { n = 8, h = 118, durum = 'sicak', dalga: dl, s = 1, vana: vn = true, purjor = true, karlar = false } = {}) {
  const w = n * 21 - 4;
  const fill = { sicak: 'gHot', soguk: 'gCold', kapali: 'gOff', ustsoguk: 'gTopCold', altsoguk: 'gBotCold', yari: 'gSide' }[durum];
  let k = '';
  if (durum === 'sicak') k += `<ellipse cx="${f(w / 2)}" cy="${f(h * 0.45)}" rx="${f(w * 0.78)}" ry="${f(h * 1.05)}" fill="url(#rGlow)"/>`;
  if (vn) k += rr(-20, h - 24, 24, 8, 2, 'url(#gMetalY)') + rr(-27, h - 46, 16, 27, 4, 'url(#gOff)') + st(`M-24 ${h - 40}h10M-24 ${h - 35}h10M-24 ${h - 30}h10`, '#9fb0c5', 1.1) + rr(-23, h - 16, 8, 22, 1, 'url(#gMetal)');
  if (purjor) k += rr(w - 1, 11, 9, 8, 1, 'url(#gMetalY)') + ci(w + 11, 15, 4, '#ffffff', ' stroke="#9fb0c5" stroke-width="1.2"');
  k += kutuGolge(0, 0, w, h, 3) + rr(0, 0, w, h, 4, `url(#${fill})`);
  const kanal = Array.from({ length: n - 1 }, (_, i) => f(((i + 1) * w) / n));
  k += st(kanal.map((c) => `M${c} 10V${h - 8}`).join(''), GOLGE, 2, ' opacity=".2"') + st(kanal.map((c) => `M${f(c + 2)} 10V${h - 8}`).join(''), '#fff', 1.2, ' opacity=".34"');
  k += rr(1, 1, w - 2, 5, 2, '#fff', ' opacity=".34"') + cerceve(0.6, 0.6, w - 1.2, h - 1.2, 3.6, GOLGE, 1.2, 0.22);
  if ((durum === 'sicak' || dl === true) && dl !== false) k += dalga(w * 0.2, -10, { n: 3, ara: w * 0.28 });
  if (karlar) k += kar(w / 2, -28, 1, P.cold, 2.4);
  return g(x, y, k, { s });
}

export const boru = (d, renk = '#aebccc', w = 10) => st(d, GOLGE, w + 3, ' opacity=".28"') + st(d, renk, w) + st(d, '#fff', Math.max(1, w * 0.2), ' opacity=".45"');

export function vana(x, y, { acik = true, s = 1, kol = P.ember } = {}) {
  return g(x, y, rr(-15, -8, 30, 16, 2, 'url(#gPirinc)') + rr(-19, -10.500, 7, 21, 1.5, 'url(#gPirinc)') + rr(12, -10.500, 7, 21, 1.5, 'url(#gPirinc)') + rr(-4, -17, 8, 12, 1, 'url(#gMetal)') +
    (acik ? rr(-21, -23, 42, 8, 3, kol) : rr(-4, -44, 8, 31, 3, kol)) + ci(0, -19, 2.6, P.navy), { s });
}

export function trv(x, y, { s = 1, deger = '3' } = {}) {
  return g(x, y, rr(-18, -6, 36, 16, 2, 'url(#gMetalY)') + rr(-11, -12, 22, 8, 1.5, 'url(#gMetal)') + rr(-15, -62, 30, 51, 7, 'url(#gGovde)') + rr(-15, -62, 30, 51, 7, 'url(#gGolge)') +
    st('M-10-55h20M-10-49h20M-10-43h20M-10-37h20', '#9fb0c5', 1.4) + rr(-15, -30, 30, 14, 0, '#e6ecf2') + yazi(0, -19.500, deger, { size: 12, fill: '#0b2545', w: 700 }) + pa('M-3-13h6l-3-4Z', P.ember), { s });
}

export function manometre(cx, cy, r = 54, bar = 1.5, { renkli = true, etiketler = false } = {}) {
  const ang = (b) => ((150 + b * 60) * Math.PI) / 180;
  const pt = (b, d) => [cx + d * Math.cos(ang(b)), cy + d * Math.sin(ang(b))];
  const arc = (b1, b2, d, color, w) => {
    const [x1, y1] = pt(b1, d), [x2, y2] = pt(b2, d);
    return `<path d="M${f(x1)} ${f(y1)}A${f(d)} ${f(d)} 0 ${(b2 - b1) * 60 > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)}" fill="none" stroke="${color}" stroke-width="${f(w)}"/>`;
  };
  let s = ci(cx + 4, cy + 8, r + 7, GOLGE, ' opacity=".12"') + ci(cx, cy, r + 6, 'url(#gMetal)') + ci(cx, cy, r, '#ffffff', ' stroke="#8796ab" stroke-width="1.5"');
  if (renkli) s += arc(0, 1, r * 0.86, '#eaa83a', r * 0.075) + arc(1, 2, r * 0.86, '#2f8f5b', r * 0.075) + arc(2.5, 4, r * 0.86, P.ember, r * 0.075);
  const adim = r > 80 ? 0.2 : 0.5;
  let ince = '', kalin = '';
  for (let b = 0; b <= 4.001; b += adim) {
    const tam = Math.abs(b - Math.round(b)) < 0.01, [a1, a2] = pt(b, r * 0.8), [b1, b2] = pt(b, r * (tam ? 0.68 : 0.74));
    const yol = `M${f(a1)} ${f(a2)}L${f(b1)} ${f(b2)}`;
    if (tam) kalin += yol; else ince += yol;
  }
  s += st(ince, '#4d5b70', Math.max(0.8, r * 0.012)) + st(kalin, '#0b2545', Math.max(1.4, r * 0.026));
  for (let b = 0; b <= 4; b++) { const [tx, ty] = pt(b, r * 0.54); s += yazi(tx, ty + r * 0.07, String(b), { size: f(r * 0.19), fill: '#0b2545', w: 600 }); }
  s += yazi(cx, cy + r * 0.46, 'bar', { size: f(Math.max(9, r * 0.15)), fill: '#4d5b70', w: 500 });
  const a = ang(bar), nx = Math.cos(a), ny = Math.sin(a), g1 = r * 0.045;
  s += pa(`M${f(cx + nx * r * 0.76)} ${f(cy + ny * r * 0.76)}L${f(cx - ny * g1 - nx * r * 0.2)} ${f(cy + nx * g1 - ny * r * 0.2)}L${f(cx + ny * g1 - nx * r * 0.2)} ${f(cy - nx * g1 - ny * r * 0.2)}Z`, P.ember) + ci(cx, cy, r * 0.085, '#0b2545') + ci(cx, cy, r * 0.03, '#8796ab');
  if (etiketler) {
    [['Düşük', 0.35, '#8a5c00', 'end'], ['Normal', 1.35, '#1d7a4a', 'end'], ['Yüksek', 3.4, '#bd2e0a', 'start']].forEach(([t, b, c, an]) => {
      const [tx, ty] = pt(b, r * 1.2);
      s += yazi(tx + (an === 'end' ? -3 : 3), ty + 5, t, { size: f(Math.max(14, r * 0.14)), fill: c, anchor: an, w: 600 });
    });
  }
  return s;
}

export function termostat(x, y, { deger = '21°', s = 1, dalga: dl = false } = {}) {
  let k = kutuGolge(0, 0, 78, 100, 9) + rr(0, 0, 78, 100, 9, 'url(#gGovde)') + rr(0, 0, 78, 100, 9, 'url(#gGolge)') + cerceve(0.7, 0.7, 76.6, 98.6, 8.4, '#9fb0c5', 1.4) +
    rr(9, 11, 60, 46, 5, 'url(#gCam)') + yazi(39, 41, deger, { size: 21, fill: '#ff9a5c', w: 600 }) + st('M20 79h10M53 74v10M48 79h10', '#4d5b70', 2);
  if (dl) k += [14, 24].map((r, i) => st(`M${78 + 6} ${50 - r * 0.6}a${r} ${r} 0 0 1 0 ${r * 1.2}`, P.ember, 2.4, ` opacity="${1 - i * 0.35}"`)).join('');
  return g(x, y, k, { s });
}

export function musluk(x, y, { sicak = true, akis = true, s = 1, buhar } = {}) {
  let k = rr(-12, -19, 14, 38, 2, 'url(#gMetalY)');
  if (akis) k += rr(54.500, 20, 9, 78, 3, sicak ? '#ffab7c' : '#7db4ea', ' opacity=".85"') + rr(57, 22, 2.4, 72, 1.2, '#fff', ' opacity=".6"');
  k += pa('M0-9h50a17 17 0 0 1 17 17v15h-16V11a4 4 0 0 0-4-4H0Z', 'url(#gMetalY)') + rr(49, 21, 20, 5, 1.5, '#66768c') + rr(20, -21, 12, 13, 1.5, 'url(#gMetal)') + rr(10, -28, 38, 8, 4, 'url(#gMetalY)') + ci(44, -24, 2.4, sicak ? P.ember : P.cold);
  if (buhar ?? (sicak && akis)) k += st('M76 74q-8-10 0-20t0-20M92 74q-8-10 0-20t0-20', '#9fb0c5', 2.2, ' opacity=".8"');
  if (!sicak && akis) k += kar(88, 34, 0.8, P.cold);
  return g(x, y, k, { s });
}

export function dus(x, y, { sicak = true, s = 1 } = {}) {
  let k = st('M0 0v-30h50', '#66768c', 9) + st('M0 0v-30h50', '#d3dce6', 4.500) + pa('M40-38h42l-4 14H44Z', 'url(#gMetal)') + rr(41, -24, 40, 4, 1, '#66768c');
  for (let i = 0; i < 6; i++) k += st(`M${46 + i * 6} -14l${f(-4 + i * 1.6)} ${36 + (i % 2) * 10}`, sicak ? '#ffab7c' : '#7db4ea', 2.2, ' stroke-dasharray="6 6"');
  if (sicak) k += st('M44 74q-8-10 0-20t0-20M66 74q-8-10 0-20t0-20', '#9fb0c5', 2.2, ' opacity=".8"');
  return g(x, y, k, { s });
}

export function pompa(x, y, { s = 1, ses: sesli = false, oklar = true } = {}) {
  let k = boru('M-90 0H90', '#aebccc', 14) + rr(-56, -14, 12, 28, 2, 'url(#gPirinc)') + rr(44, -14, 12, 28, 2, 'url(#gPirinc)') + ci(4, 8, 46, GOLGE, ' opacity=".14"') + ci(0, 0, 45, 'url(#gMetal)') + ci(0, 0, 40, 'url(#gNavy)') +
    st(Array.from({ length: 7 }, (_, i) => { const a = (i * 2 * Math.PI) / 7, b = a + 0.7; return `M${f(9 * Math.cos(a))} ${f(9 * Math.sin(a))}Q${f(24 * Math.cos(a))} ${f(24 * Math.sin(a))} ${f(31 * Math.cos(b))} ${f(31 * Math.sin(b))}`; }).join(''), '#c3cedb', 3) + ci(0, 0, 8, 'url(#gMetal)') + ci(0, 0, 35, 'none', ' stroke="#5a6b85" stroke-width="1.5"') + rr(-17, -63, 34, 20, 3, '#13315c') + ci(-8, -53, 2.6, '#7fd6a3') + st('M0-53h11', '#c9d4e5', 2);
  if (oklar) k += ok(-88, -26, -58, -26, { renk: P.ember, kalin: 3.6 }) + ok(58, -26, 88, -26, { renk: P.ember, kalin: 3.6 });
  if (sesli) k += ses(52, 26, { s: 1.1 }) + ses(-52, 26, { s: 1.1, ters: true });
  return g(x, y, k, { s });
}

export function tank(x, y, { s = 1 } = {}) {
  return g(x, y, kutuGolge(0, 0, 60, 140, 24) + rr(24, 138, 12, 16, 1, 'url(#gPirinc)') + rr(0, 0, 60, 140, 24, 'url(#gTank)') + st('M1 70h58', '#4a0d06', 2.4, ' opacity=".7"') + st('M1 72.500h58', '#ff9a86', 1, ' opacity=".6"') + rr(26, -6, 8, 8, 1.5, 'url(#gMetal)'), { s });
}

export function sayac(x, y, { s = 1, akis = false } = {}) {
  let k = kutuGolge(0, 0, 120, 140, 8) + rr(20, -14, 14, 18, 1, 'url(#gMetal)') + rr(86, -14, 14, 18, 1, 'url(#gMetal)') + rr(0, 0, 120, 140, 8, 'url(#gGovde)') + rr(0, 0, 120, 140, 8, 'url(#gGolge)') +
    rr(12, 20, 96, 34, 4, 'url(#gCam)') + ['0', '4', '2', '7', '1'].map((d, i) => rr(18 + i * 17.500, 25, 14.500, 24, 2, i === 4 ? P.ember : '#13315c') + yazi(25.200 + i * 17.500, 43, d, { size: 16, fill: '#fff', w: 600 })).join('') +
    yazi(60, 72, 'm³', { size: 12, fill: '#4d5b70', w: 500 }) + ci(60, 102, 21, '#ffffff', ' stroke="#9fb0c5" stroke-width="1.5"') + st('M60 85v4M60 115v4M43 102h4M73 102h4', '#4d5b70', 1.4) + st('M60 102l11-10', P.ember, 2.8) + ci(60, 102, 3, '#0b2545');
  if (akis) k += ok(130, 90, 170, 60, { renk: P.ember, kalin: 3.5, egri: 0.2 });
  return g(x, y, k, { s });
}

// ---------------------------------------------------------------- nesneler
/** Beyaz bilgi kartı: grafik, takvim ve listelerin zemini */
export const kart = (x, y, w, h, { renk = PANEL, rx = 10, golgeli = true, cizgi = KENAR } = {}) =>
  (golgeli ? rr(x + 4, y + 8, w, h, rx, GOLGE, ' opacity=".09"') : '') + rr(x, y, w, h, rx, renk, cizgi ? ` stroke="${cizgi}" stroke-width="1.4"` : '');

export function takvim(x, y, { s = 1, ay: ayAdi = 'EKİM', isaret = [9], renk = P.ember } = {}) {
  let k = kart(0, 0, 150, 140) + yazi(16, 26, ayAdi, { size: 15, anchor: 'start', w: 650 }) + st('M0 38h150', KENAR, 1.2);
  for (let i = 0; i < 20; i++) {
    const cx = 18 + (i % 5) * 28.5, cy = 55 + Math.floor(i / 5) * 22;
    k += isaret.includes(i) ? rr(cx - 11, cy - 9, 22, 18, 4, renk) + ci(cx, cy, 2.6, KOYU) : rr(cx - 5.500, cy - 1.200, 11, 2.4, 1.2, '#b9c6d6');
  }
  return g(x, y, k, { s });
}

export function saat(x, y, r = 34, { yelkovan = 0, akrep = 300 } = {}) {
  const el = (a, l) => `M${f(x)} ${f(y)}L${f(x + l * Math.sin((a * Math.PI) / 180))} ${f(y - l * Math.cos((a * Math.PI) / 180))}`;
  const cizik = (i, a, b) => { const t = (i * Math.PI) / 6; return `M${f(x + a * Math.sin(t))} ${f(y - a * Math.cos(t))}L${f(x + b * Math.sin(t))} ${f(y - b * Math.cos(t))}`; };
  const hep = [...Array(12).keys()];
  return ci(x + 3, y + 7, r + 3, GOLGE, ' opacity=".12"') + ci(x, y, r + 3, 'url(#gMetal)') + ci(x, y, r, '#ffffff') + st(hep.map((i) => cizik(i, r * 0.88, r * (i % 3 ? 0.8 : 0.7))).join(''), '#0b2545', Math.max(1.2, r * 0.035)) +
    st(el(akrep, r * 0.44), '#0b2545', Math.max(2, r * 0.08)) + st(el(yelkovan, r * 0.66), P.ember, Math.max(1.6, r * 0.055)) + ci(x, y, Math.max(2, r * 0.07), '#0b2545');
}

export function telefon(x, y, { s = 1, ekran: ek = 'wa' } = {}) {
  let k = kutuGolge(0, 0, 78, 146, 12) + rr(0, 0, 78, 146, 13, '#0b2545') + rr(4, 5, 70, 136, 9, '#ffffff');
  if (ek === 'wa') k += rr(4, 14, 70, 17, 0, '#0e7a3e') + rr(11, 40, 42, 15, 5, '#e6ecf2') + rr(25, 61, 42, 15, 5, '#bfe8cd') + rr(11, 82, 36, 15, 5, '#e6ecf2') + rr(29, 103, 38, 15, 5, '#bfe8cd');
  if (ek === 'form') k += rr(11, 18, 34, 5, 2, '#0b2545') + [34, 54, 74].map((yy) => rr(11, yy, 56, 14, 3, '#ffffff', ' stroke="#8796ab" stroke-width="1"')).join('') + rr(11, 102, 56, 17, 4, P.ember);
  if (ek === 'kamera') k += rr(12, 26, 54, 72, 3, '#e6ecf2', ' stroke="#5a6b85" stroke-width="1" stroke-dasharray="9 45 9 63 9 45 9 63"') + rr(23, 38, 32, 46, 3, 'url(#gGovde)', ' stroke="#9fb0c5" stroke-width="1"') + rr(28, 68, 22, 8, 1.5, P.navy) + ci(39, 119, 9, 'none', ' stroke="#0b2545" stroke-width="2"') + ci(39, 119, 6, P.ember);
  return g(x, y, k, { s });
}

export function pano(x, y, { s = 1, n = 4, isaretli = 3, baslik } = {}) {
  let k = kart(0, 0, 130, 168);
  if (baslik) k += yazi(16, 30, baslik, { size: 15, anchor: 'start', w: 650 }) + st('M0 44h130', KENAR, 1.2);
  for (let i = 0; i < n; i++) {
    const yy = (baslik ? 65 : 34) + i * 27;
    k += rr(16, yy - 8, 16, 16, 3.5, i < isaretli ? '#e7f4ec' : KOYU, ` stroke="${i < isaretli ? P.ok : '#8796ab'}" stroke-width="1.5"`) + (i < isaretli ? st(`M20 ${yy}l3 3 5.500-6.500`, P.okL, 2) : '') + rr(42, yy - 2, 70 - (i % 2) * 18, 4, 2, i < isaretli ? '#8796ab' : '#c3cedb');
  }
  return g(x, y, k, { s });
}

export function canta(x, y, { s = 1 } = {}) {
  return g(x, y, golge(70, 84, 80, 7) + st('M50 20V7h40v13', '#8796ab', 6) + rr(0, 20, 140, 62, 6, 'url(#gNavy)') + st('M0 44h140', '#071a31', 2) + st('M0 46h140', '#31568a', 1) + rr(24, 38, 16, 13, 2, P.ember) + rr(100, 38, 16, 13, 2, P.ember), { s });
}

export function buyutec(x, y, { s = 1, r = 40, ic = '' } = {}) {
  return g(x, y, st(`M${f(r * 0.74)} ${f(r * 0.74)}l${f(r * 0.75)} ${f(r * 0.75)}`, '#0b2545', r * 0.22) + ci(0, 0, r, '#d3e5f7', ' opacity=".55"') + ic + ci(0, 0, r, 'none', ` stroke="#0b2545" stroke-width="${f(r * 0.12)}"`) + st(`M${f(-r * 0.6)} ${f(-r * 0.22)}a${f(r * 0.64)} ${f(r * 0.64)} 0 0 1 ${f(r * 0.42)}-${f(r * 0.38)}`, '#fff', r * 0.07, ' opacity=".8"'), { s });
}

export function grafik(x, y, { s = 1, degerler = [90, 76, 62, 50], renk = P.ok, yon = 'asagi', w = 180, h = 130 } = {}) {
  let k = kart(0, 0, w, h) + st([0.3, 0.55, 0.8].map((o) => `M16 ${f(h * o)}H${w - 16}`).join(''), '#e6ecf2', 1.2) + st(`M16 ${h - 20}H${w - 16}`, '#8796ab', 1.4);
  const bw = (w - 32) / degerler.length;
  degerler.forEach((v, i) => { const bh = (v / 100) * (h - 48); k += rr(20 + i * bw, h - 20 - bh, bw - 9, bh, 2, i === degerler.length - 1 ? renk : '#b9c6d6'); });
  const ust = (v) => h - 32 - (v / 100) * (h - 48);
  k += ok(24, ust(degerler[0]), w - 18, ust(degerler[degerler.length - 1]), { renk, kalin: 3.2, egri: yon === 'asagi' ? 0.04 : -0.04 });
  return g(x, y, k, { s });
}

/** Ev kesiti: çatı, iki kat, aydınlık pencereler */
export function ev(x, y, { s = 1, kayip = false } = {}) {
  let k = golge(110, 190, 130, 7) + pa('M-10 74 110 0l120 74Z', '#0b2545', ' stroke="#0b2545" stroke-width="2" stroke-linejoin="round"') + rr(162, 16, 18, 40, 1, 'url(#gMetal)') + rr(4, 74, 212, 112, 2, PANEL, ' stroke="#0b2545" stroke-width="2"') + st('M4 130h212M110 74v112', '#8796ab', 1.6) +
    [[20, 86], [126, 86], [20, 142], [126, 142]].map(([px, py]) => rr(px, py, 74, 30, 2, '#ffd3b0') + st(`M${px + 37} ${py}v30`, PANEL, 2.4)).join('');
  if (kayip) k += ok(110, 20, 110, -34, { renk: P.ember, kalin: 5 }) + ok(-6, 130, -56, 130, { renk: P.ember, kalin: 5 }) + ok(226, 104, 276, 104, { renk: P.ember, kalin: 5 }) + ok(160, 196, 160, 234, { renk: P.emberL, kalin: 4 });
  return g(x, y, k, { s });
}
export function evKucuk(x, y, { s = 1 } = {}) {
  return g(x, y, golge(40, 2, 50, 4) + pa('M-6-60 40-94l46 34Z', '#0b2545', ' stroke="#0b2545" stroke-width="1.5" stroke-linejoin="round"') + rr(0, -60, 80, 60, 1, PANEL, ' stroke="#0b2545" stroke-width="1.5"') + rr(12, -44, 22, 20, 1.5, '#ffd3b0') + rr(48, -34, 18, 34, 1, '#1f4472'), { s });
}

export function kilavuz(x, y, { s = 1 } = {}) {
  return g(x, y, kutuGolge(0, 0, 110, 140, 3) + rr(0, 0, 110, 140, 3, '#ffffff', ' stroke="#c3cedb" stroke-width="1.4"') + rr(0, 0, 9, 140, 0, '#c3cedb') + rr(22, 18, 62, 7, 1.5, '#0b2545') + st('M23 40h72M23 50h58M23 60h72M23 70h48', '#9fb0c5', 2.6) + rr(22, 86, 74, 38, 2, '#eef2f7') + st('M32 114l12-12 9 8 13-14 14 10', P.ember, 2.2), { s });
}

export function sigortaKutusu(x, y, { s = 1, atik = 1 } = {}) {
  let k = kutuGolge(0, 0, 140, 150, 6) + rr(0, 0, 140, 150, 6, 'url(#gGovde)') + rr(12, 20, 116, 104, 3, '#13315c');
  for (let i = 0; i < 5; i++) {
    const inik = i === atik;
    k += rr(18 + i * 21.500, 36, 17, 70, 2, '#ffffff') + rr(21.500 + i * 21.500, inik ? 74 : 48, 10, 20, 1.5, inik ? P.ember : '#1f4472') + rr(22 + i * 21.500, 98, 9, 2.4, 1, '#9fb0c5');
  }
  return g(x, y, k, { s });
}

export function fis(x, y, { s = 1, takili = false } = {}) {
  let k = kutuGolge(0, 0, 60, 60, 7) + rr(0, 0, 60, 60, 7, 'url(#gGovde)') + ci(30, 30, 19, '#d3dce6') + ci(30, 30, 16.500, '#eef2f7') + ci(23, 30, 3.2, '#0b2545') + ci(37, 30, 3.2, '#0b2545');
  const px = takili ? 30 : 92;
  k += st(`M${px + 18} 30c40 0 40 60 80 60`, '#0b2545', 8) + st(`M${px + 18} 30c40 0 40 60 80 60`, '#31568a', 3) + rr(px - 6, 14, 28, 32, 6, '#13315c') + (takili ? '' : rr(px - 17, 22.500, 11, 4, 1, '#d3dce6') + rr(px - 17, 33.500, 11, 4, 1, '#d3dce6'));
  return g(x, y, k, { s });
}

/** Ölçekli numune kabı: temiz ya da tortulu tesisat suyu */
export function kova(x, y, { s = 1, kirli = true, w = 90, h = 100 } = {}) {
  const yy = h * 0.34;
  return g(x, y, golge(w / 2, h + 3, w / 2 + 6, 6) + rr(3, yy, w - 6, h - yy - 3, 5, kirli ? 'url(#gDirty)' : 'url(#gClean)') + st(`M3 ${f(yy)}h${w - 6}`, kirli ? '#c79b5b' : '#6aa5d8', 1.8) +
    (kirli ? Array.from({ length: 9 }, (_, i) => ci(13 + (i * 37) % (w - 26), h * 0.52 + ((i * 23) % (h * 0.4)), 1.8 + (i % 3) * 0.7, '#1f1408')).join('') : '') +
    pa(`M0 0v${h - 8}a8 8 0 0 0 8 8h${w - 16}a8 8 0 0 0 8-8V0`, '#dbe9f5', ' fill-opacity=".12" stroke="#5a6b85" stroke-width="2.4" stroke-linecap="round"') + st([0.25, 0.45, 0.65, 0.85].map((o, i) => `M${w - 5} ${f(h * o)}h${i % 2 ? -10 : -16}`).join(''), '#5a6b85', 1.4, ' opacity=".8"'), { s });
}

/** Petek temizleme makinesi */
export function makine(x, y, { s = 1 } = {}) {
  return g(x, y, golge(70, 134, 84, 7) + st('M30 22V6h80v16', '#8796ab', 5) + rr(0, 20, 140, 98, 6, 'url(#gNavy)') + rr(0, 20, 140, 9, 4, P.ember) + rr(12, 40, 62, 36, 3, 'url(#gCam)', ' stroke="#31568a" stroke-width="1"') + yazi(43, 64, '1,5 bar', { size: 13, fill: '#ff9a5c', w: 600 }) + ci(104, 58, 17, '#ffffff', ' stroke="#8796ab" stroke-width="2.4"') + st('M104 58l8-9', P.ember, 2.4) + rr(12, 88, 116, 18, 2, '#071a31') + st('M20 94h100M20 100h100', '#31568a', 1.4) + ci(26, 122, 12, '#0b2545', ' stroke="#8796ab" stroke-width="2"') + ci(114, 122, 12, '#0b2545', ' stroke="#8796ab" stroke-width="2"'), { s });
}

export const kilit = (x, y, s = 1, renk = P.navy) => g(x, y, st('M-10-6v-8a10 10 0 0 1 20 0v8', renk, 4) + rr(-16, -6, 32, 26, 4, renk) + ci(0, 5, 3.4, KOYU) + st('M0 7v6', KOYU, 2.6), { s });
export const cark = (x, y, r = 30, renk = P.navy3) => {
  let d = '';
  const n = 12;
  for (let i = 0; i < n * 2; i++) {
    const a1 = (i * Math.PI) / n + 0.03, a2 = ((i + 1) * Math.PI) / n - 0.03, R = i % 2 ? r * 0.8 : r;
    d += `${i ? 'L' : 'M'}${f(x + R * Math.cos(a1))} ${f(y + R * Math.sin(a1))}L${f(x + R * Math.cos(a2))} ${f(y + R * Math.sin(a2))}`;
  }
  return pa(d + 'Z', renk) + ci(x, y, r * 0.58, 'none', ` stroke="${KOYU}" stroke-width="${f(Math.max(1.2, r * 0.05))}" opacity=".45"`) + ci(x, y, r * 0.28, '#ffffff');
};
/** Fan çarkı: kavisli kanatlar */
export const pervane = (x, y, r = 40) => ci(x, y, r, 'url(#gNavy)', ' stroke="#8796ab" stroke-width="2"') + st(Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, b = a + 0.5; return `M${f(x + r * 0.36 * Math.cos(a))} ${f(y + r * 0.36 * Math.sin(a))}Q${f(x + r * 0.68 * Math.cos(a))} ${f(y + r * 0.68 * Math.sin(a))} ${f(x + r * 0.88 * Math.cos(b))} ${f(y + r * 0.88 * Math.sin(b))}`; }).join(''), '#c3cedb', r * 0.07) + ci(x, y, r * 0.3, 'url(#gMetal)') + ci(x, y, r * 0.09, '#0b2545');
export const kalkan = (x, y, s = 1, renk = P.ok) => g(x, y, pa('M0-34 28-24v18C28 14 12 28 0 34-12 28-28 14-28-6v-18Z', '#e7f4ec', ` stroke="${renk}" stroke-width="2.4" stroke-linejoin="round"`) + st('M-11 0l8 8 15-15', renk, 3.6), { s });
export const tik = (x, y, s = 1) => rozet(x, y, 'ok', 18 * s);
export const sembol = (name, x, y, s = 1, renk = P.navy) => g(x, y, ekranSembol[name](0, 0, renk), { s });

/** Yakınlaştırma dairesi: hedef noktaya çizgiyle bağlı büyüteç penceresi */
export function yakin(cx, cy, r, inner, { hedef, renk = P.navy } = {}) {
  const id = `y${Math.round(cx)}${Math.round(cy)}`;
  let k = '';
  if (hedef) {
    const a = Math.atan2(cy - hedef[1], cx - hedef[0]);
    k += st(`M${f(hedef[0] + 8 * Math.cos(a))} ${f(hedef[1] + 8 * Math.sin(a))}L${f(cx - r * Math.cos(a))} ${f(cy - r * Math.sin(a))}`, renk, 1.6) + ci(hedef[0], hedef[1], 8, 'none', ` stroke="${renk}" stroke-width="1.8"`);
  }
  return k + ci(cx + 4, cy + 9, r, GOLGE, ' opacity=".14"') + `<clipPath id="${id}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/></clipPath>` + ci(cx, cy, r, '#f3f6f9') + `<g clip-path="url(#${id})">${inner}</g>` + ci(cx, cy, r, 'none', ` stroke="${renk}" stroke-width="2.6"`);
}

/** Termometre; seviye 0–1 */
export function termometre(x, y, { seviye = 0.5, renk, s = 1 } = {}) {
  const c = renk || (seviye > 0.66 ? P.ember : seviye < 0.3 ? P.cold : P.warn), h = 120, dolu = 14 + seviye * (h - 30);
  return g(x, y, rr(-9, -h + 8, 18, h, 9, '#ffffff', ' stroke="#5a6b85" stroke-width="2"') + rr(-3.500, 6 - dolu, 7, dolu, 3.5, c) + ci(0, 14, 14, KOYU, ' stroke="#5a6b85" stroke-width="2"') + ci(0, 14, 9, c) +
    st(Array.from({ length: 9 }, (_, i) => `M14 ${-h + 20 + i * 11}h${i % 2 ? 5 : 9}`).join(''), '#5a6b85', 1.5), { s });
}

export function bavul(x, y, { s = 1 } = {}) {
  return g(x, y, golge(50, 6, 56, 6) + st('M36-106v-30h28v30', '#8796ab', 4) + rr(0, -106, 100, 104, 7, 'url(#gNavy)') + st('M18-98V-10M34-98V-10M66-98V-10M82-98V-10', '#31568a', 2) + rr(44, -62, 12, 16, 2, P.ember) + ci(18, 3, 6, '#0b2545', ' stroke="#8796ab" stroke-width="1.5"') + ci(82, 3, 6, '#0b2545', ' stroke="#8796ab" stroke-width="1.5"'), { s });
}

/** Brülör yakın görünümü (alevli veya alevsiz) */
export function brulor(x, y, { alevli = true, kivilcimli = false, s = 1, renk = 'mavi', n = 7 } = {}) {
  const w = n * 30 + 10;
  let k = rr(0, 20, w, 24, 3, '#1f4472') + rr(0, 0, w, 24, 3, 'url(#gMetalY)') + Array.from({ length: n }, (_, i) => rr(12 + i * 30, 9, 16, 3.4, 1.7, '#0b2545')).join('');
  if (alevli) k = `<ellipse cx="${w / 2}" cy="-14" rx="${f(w * 0.56)}" ry="52" fill="url(#rCold)"/>` + Array.from({ length: n }, (_, i) => alev(20 + i * 30, 4, 0.8 + (i % 2) * 0.12, renk)).join('') + k;
  if (kivilcimli) k += rr(n * 15 - 15, -6, 9, 14, 1.5, '#ffffff', ' stroke="#8796ab" stroke-width="1.2"') + st(`M${n * 15 - 10.500}-6v-18l11-7`, '#8796ab', 2.6) + kivilcim(n * 15 + 2, -30, 1.3);
  return g(x, y, k, { s });
}

/** Isıtma/su için düz çizgi grafik (dalgalı, nabız ya da sabit) */
export function cizgi(x, y, { w = 220, h = 90, tip = 'dalgali', renk = P.ember } = {}) {
  let d = `M0 ${h / 2}`;
  if (tip === 'dalgali') for (let i = 0; i < 6; i++) d += `q${f(w / 12)} ${f(i % 2 ? h * 0.8 : -h * 0.8)} ${f(w / 6)} 0`;
  else if (tip === 'nabiz') { d = `M0 ${f(h * 0.8)}`; for (let i = 0; i < 6; i++) d += `h${f(w / 24)}v${f(-h * 0.55)}h${f(w / 24)}v${f(h * 0.55)}h${f(w / 12)}`; }
  else if (tip === 'sabit') d = `M0 ${f(h * 0.8)}C${f(w * 0.15)} ${f(h * 0.8)} ${f(w * 0.2)} ${f(h * 0.35)} ${f(w * 0.36)} ${f(h * 0.35)}H${w}`;
  return g(x, y, kart(-16, -16, w + 32, h + 32) + st([0.2, 0.5, 0.8].map((o) => `M0 ${f(h * o)}H${w}`).join(''), '#e6ecf2', 1.2) + st(d, renk, 3));
}

// ---------------------------------------------------------------- birleştirme
/**
 * Sahne SVG'si üretir.
 * @param {{key:string, alt:string, ton?:string, ciz:Function}} spec
 */
export function sahneSvg(spec, ciz) {
  const isik = TON[spec.ton || 'notr'] || TON.notr;
  const body = arkaplan(spec.ton) + [].concat(ciz).flat(Infinity).filter(Boolean).join('');
  const used = new Set([...body.matchAll(/url\(#(\w+)\)/g)].map((m) => m[1]));
  const defs = rad('gBg', isik, 0.62) + `<pattern id="pIzgara" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#0b2545" stroke-opacity=".045"/></pattern>` + [...used].filter((id) => DEFS[id]).map((id) => DEFS[id]).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" font-family="Archivo,'Helvetica Neue',Arial,sans-serif"><title>${xe(spec.alt)}</title><defs>${defs}</defs>${body}</svg>`.replace(/="[^"]*"/g, (a) => a.replace(/(\.\d*?[1-9])0+(?=\D)|\.0+(?=\D)/g, '$1'));
}
