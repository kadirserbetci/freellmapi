// 3D eşyaların (telefon, takvim, saat, manometre, ölçü aleti, araç, bina cepheleri) dokuları.
//   node scripts/3d/esya-doku.cjs <cikti-klasoru>     (Playwright ister; yalnız tasarım aşamasında kullanılır)
// Çıktı esyalar.py ve maketler.py tarafından okunur; siteye doğrudan girmez.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const out = process.argv[2];
const F = path.join(__dirname, '../../src/assets/fonts');
const b64 = (f) => fs.readFileSync(path.join(F, f)).toString('base64');
const yazi = `@font-face{font-family:A;src:url(data:font/woff2;base64,${b64('archivo-tr-latin.woff2')});font-weight:100 900;font-stretch:62% 125%;unicode-range:U+0000-00FF,U+0131,U+2000-206F}@font-face{font-family:A;src:url(data:font/woff2;base64,${b64('archivo-tr-ext.woff2')});font-weight:100 900;font-stretch:62% 125%;unicode-range:U+0100-0130,U+0132-02BA,U+1E00-1E9F}`;
const LACI = '#0b2545', KOR = '#e03400', YESIL = '#0e7a3e';
const alev = (x, y, s, r) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${r}" d="M12 0c2.6 8.4 11 12.4 11 23.4A11.6 11.6 0 0 1 11.500 35 11.600 11.600 0 0 1 0 23.400c0-5.600 3-9.200 5.600-12.200.4 3.800 2.200 5.400 3.800 6C8.200 11 8.800 4.800 12 0z"/>`;
// sitenin simgesi (favicon.svg), 64 birimlik kare
const LOGO = fs.readFileSync(path.join(__dirname, '../../public/brand/favicon.svg'), 'utf8').replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '');
const onay = (x, y, s, r, k = 6) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 13l6 6L21 6" fill="none" stroke="${r}" stroke-width="${k / 1.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T = (x, y, b, t, o = {}) => `<text x="${x}" y="${y}" font-size="${b}" fill="${o.r || LACI}" font-weight="${o.w || 800}" text-anchor="${o.a || 'start'}" style="font-stretch:${o.g || 110}%;letter-spacing:${o.h || 0}em">${t}</text>`;

const balon = (x, y, w, h, renk, sag) => `<path d="M${x + 30} ${y}h${w - 60}a30 30 0 0 1 30 30v${h - 60}a30 30 0 0 1-30 30h${-(w - 60)}a30 30 0 0 1-30-30v${-(h - 60)}a30 30 0 0 1 30-30z" fill="${renk}"/><path d="${sag ? `M${x + w - 34} ${y + h - 30}l44 34-70-6z` : `M${x + 34} ${y + h - 30}l-44 34 70-6z`}" fill="${renk}"/>`;

const YUZ = {
  'ekran-sohbet': [540, 1140, () => `<rect width="540" height="1140" fill="#e9efec"/><rect width="540" height="196" fill="${YESIL}"/>
    <circle cx="84" cy="128" r="42" fill="#fff"/>${alev(68, 101, 1.4, KOR)}${T(144, 122, 37, 'Kombi 7/24', { r: '#fff' })}${T(144, 162, 26, 'çevrim içi', { r: '#bff0d2', w: 600, g: 100 })}
    ${balon(96, 248, 404, 176, '#d5f5d8', true)}${T(128, 316, 38, 'Merhaba,', { w: 700, g: 100 })}${T(128, 370, 38, 'kombim yanmıyor.', { w: 700, g: 100 })}
    ${balon(40, 480, 400, 176, '#fff', false)}${T(72, 548, 38, 'Adresinizi ve', { w: 700, g: 100 })}${T(72, 602, 38, 'markayı yazın.', { w: 700, g: 100 })}
    ${balon(140, 712, 360, 122, '#d5f5d8', true)}${T(172, 788, 38, 'Etlik, Keçiören', { w: 700, g: 100 })}
    ${balon(40, 890, 330, 116, '#fff', false)}${onay(66, 916, 2.4, YESIL)}${T(140, 962, 38, 'Kaydınız alındı', { w: 700, g: 100, r: LACI }).replace('Kaydınız alındı', 'Geliyoruz')}
    <rect x="28" y="1046" width="396" height="70" rx="35" fill="#fff"/><circle cx="472" cy="1081" r="37" fill="${YESIL}"/><path d="M458 1064l30 17-30 17v-13l14-4-14-4z" fill="#fff"/>`],
  'ekran-form': [540, 1140, () => `<rect width="540" height="1140" fill="#fff"/><rect width="540" height="176" fill="${LACI}"/>${alev(40, 90, 1.5, '#ff6a2b')}${T(98, 138, 40, 'SERVİS KAYDI', { r: '#fff', g: 116 })}
    ${[['İlçe', 'Keçiören'], ['Marka', 'Modelinizi seçin'], ['Sorun', 'Sıcak su yok']].map(([a, b], i) => `${T(40, 250 + i * 176, 28, a, { w: 700, g: 100, r: '#4d5b70' })}<rect x="40" y="${268 + i * 176}" width="460" height="92" rx="20" fill="#f3f6f9" stroke="#b9c5d4" stroke-width="3"/>${T(68, 326 + i * 176, 35, b, { w: 700, g: 100 })}${i === 1 ? '' : onay(436, 294 + i * 176, 1.7, YESIL)}`).join('')}
    <rect x="40" y="792" width="460" height="108" rx="26" fill="${KOR}"/>${T(270, 860, 38, 'KAYDI OLUŞTUR', { r: '#fff', a: 'middle', g: 112 })}
    <rect x="40" y="926" width="460" height="108" rx="26" fill="${YESIL}"/>${T(270, 994, 38, 'WHATSAPP', { r: '#fff', a: 'middle', g: 112 })}`],
  takvim: [1000, 860, () => { let g = ''; const gun = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']; gun.forEach((d, i) => { g += T(104 + i * 132, 292, 40, d, { a: 'middle', w: 800, r: i > 4 ? KOR : '#5a6b85', g: 104 }); });
    for (let n = 1; n <= 31; n++) { const k = n + 1, x = 104 + (k % 7) * 132, y = 382 + Math.floor(k / 7) * 104; if (n === 17) g += `<circle cx="${x}" cy="${y - 19}" r="56" fill="${KOR}"/>`; g += T(x, y, 54, n, { a: 'middle', w: 800, g: 104, r: n === 17 ? '#fff' : k % 7 > 4 ? '#c9744f' : LACI }); }
    return `<rect width="1000" height="860" fill="#fff"/><rect width="1000" height="212" fill="${KOR}"/>${T(500, 148, 104, 'RANDEVU', { a: 'middle', r: '#fff', g: 125, h: 0.03 })}${g}`; }],
  saat: [900, 900, () => { let g = ''; for (let i = 0; i < 60; i++) { const b = i % 5 === 0; g += `<rect x="${b ? 441 : 447}" y="52" width="${b ? 18 : 6}" height="${b ? 66 : 30}" rx="3" fill="${b ? LACI : '#8b9ab0'}" transform="rotate(${i * 6} 450 450)"/>`; }
    [['12', 450, 218], ['3', 716, 484], ['6', 450, 746], ['9', 184, 484]].forEach(([t, x, y]) => { g += T(x, y, 96, t, { a: 'middle', g: 108 }); });
    return `<rect width="900" height="900" fill="#fff"/>${g}${T(450, 640, 58, '7/24', { a: 'middle', r: KOR, g: 122 })}`; }],
  kadran: [1400, 1400, () => { const C = 700, aci = (b) => -225 + b * 67.5, n = (a, r) => [C + r * Math.cos(a * Math.PI / 180), C + r * Math.sin(a * Math.PI / 180)];
    const yay = (b0, b1, r, k, renk) => { const [x0, y0] = n(aci(b0), r), [x1, y1] = n(aci(b1), r); return `<path d="M${x0} ${y0}A${r} ${r} 0 ${(b1 - b0) * 67.5 > 180 ? 1 : 0} 1 ${x1} ${y1}" fill="none" stroke="${renk}" stroke-width="${k}"/>`; };
    let g = yay(0, 4, 566, 14, LACI) + yay(1, 2, 596, 58, '#1d8a4d') + yay(3, 4, 596, 58, KOR);
    for (let i = 0; i <= 40; i++) { const b = i / 10, B = i % 10 === 0, O = i % 5 === 0; const [x0, y0] = n(aci(b), 566), [x1, y1] = n(aci(b), B ? 468 : O ? 496 : 526); g += `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="${LACI}" stroke-width="${B ? 20 : O ? 13 : 7}" stroke-linecap="butt"/>`; }
    for (let b = 0; b <= 4; b++) { const [x, y] = n(aci(b), 372); g += T(x, y + 50, 144, b, { a: 'middle', g: 112 }); }
    return `<rect width="1400" height="1400" fill="#fff"/>${g}${T(C, 1010, 92, 'bar', { a: 'middle', w: 700, g: 104 })}${T(C, 1108, 46, 'Isıtma devresi', { a: 'middle', w: 650, g: 100, r: '#4d5b70' })}`; }],
  kagit: [860, 1120, () => `<rect width="860" height="1120" fill="#fff"/><rect x="0" y="0" width="860" height="24" fill="${LACI}"/>${T(70, 176, 68, 'SERVİS FORMU', { g: 118 })}<rect x="70" y="208" width="150" height="12" rx="6" fill="${KOR}"/>
    ${['Arıza tespiti', 'Ölçüm', 'Ücret bilgisi', 'Onayınız'].map((t, i) => `<rect x="70" y="${292 + i * 142}" width="82" height="82" rx="18" fill="${i === 3 ? KOR : '#1d8a4d'}"/>${onay(78, 300 + i * 142, 2.65, '#fff')}${T(186, 354 + i * 142, 58, t, { w: 700, g: 102 })}`).join('')}
    <path d="M70 1010h420" stroke="#9fb0c6" stroke-width="6"/><path d="M100 990c40-90 70-90 60-20s50-60 70-40-10 50 30 20 60-50 80-10 60-20 90-30" fill="none" stroke="#1b3f78" stroke-width="10" stroke-linecap="round"/>`],
  lcd: [640, 260, () => { const S = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
    const p = { a: 'M10 0h60l-10 14H20z', b: 'M74 6l0 58-7 8-9-9V20z', c: 'M74 82v58l-16-14V89l9-9z', d: 'M10 146l10-14h40l10 14z', e: 'M6 82l7-2 9 9v37L6 140z', f: 'M6 6l16 14v43l-9 9-7-8z', g: 'M18 66h44l7 7-7 7H18l-7-7z' };
    const r = (c, x) => `<g transform="translate(${x} 50) skewX(-5)">${'abcdefg'.split('').map((k) => `<path d="${p[k]}" fill="#10240f" opacity="${S[c].includes(k) ? 1 : 0.06}"/>`).join('')}</g>`;
    return `<rect width="640" height="260" fill="#b9ccb0"/>${r(2, 76)}${r(3, 180)}${r(0, 284)}<rect x="378" y="180" width="17" height="17" fill="#10240f"/>${r(4, 408)}${T(526, 116, 66, 'V', { r: '#10240f' })}${T(530, 176, 44, 'AC', { r: '#10240f' })}`; }],
  secici: [900, 900, () => { let g = ''; const E = ['V~', 'V=', 'mV', 'Ω', 'µA', 'mA', 'A', '°C', 'Hz', 'OFF'];
    E.forEach((t, i) => { const a = -90 + (i - 4.5) * 31, x = 450 + 384 * Math.cos(a * Math.PI / 180), y = 450 + 384 * Math.sin(a * Math.PI / 180); g += T(x, y + 24, 68, t, { a: 'middle', r: i === 0 ? '#ff8a52' : '#fff', g: 100 }); const x0 = 450 + 312 * Math.cos(a * Math.PI / 180), y0 = 450 + 312 * Math.sin(a * Math.PI / 180), x1 = 450 + 278 * Math.cos(a * Math.PI / 180), y1 = 450 + 278 * Math.sin(a * Math.PI / 180); g += `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`; });
    return g; }],
  'arac-sade': [1800, 620, () => `<path d="M0 470C420 380 980 560 1800 400V620H0z" fill="${KOR}"/><path d="M0 432C420 342 980 522 1800 362v24C980 546 420 366 0 456z" fill="${LACI}"/>
    <g transform="translate(60 96)"><rect width="250" height="250" rx="58" fill="${LACI}"/>${alev(69, 44, 4.7, '#fff')}</g>${T(356, 232, 190, 'KOMBİ 7/24', { g: 125 })}${T(362, 338, 92, 'ANKARA', { g: 125, r: KOR, h: 0.24 })}${T(1050, 330, 74, '0535 721 21 90', { g: 104 })}`],
  // servis aracı (arac.py): 540 px = 1 m; sol üst köşe x = −2,62 m, z = 2,262 m
  arac: [2484, 1004, () => { const w = 'M-2.70 1.16C-2.20 1.09 -1.75 0.965 -1.10 0.872C-0.40 0.780 0.50 0.755 1.15 0.850C1.50 0.902 1.75 0.965 2.05 1.060', ust = (e) => `translate(0 ${e})`;
    return `<g transform="scale(540 -540) translate(2.62 -2.262)"><path d="${w}C1.86 0.93 1.62 0.70 1.30 0.38H-2.70z" fill="${LACI}"/><path d="${w}" transform="${ust(0.052)}" fill="none" stroke="${KOR}" stroke-width=".058"/></g>
    <g transform="translate(176 128) scale(4.42)">${LOGO}</g>${T(496, 288, 146, 'KOMBİ 7/24', { g: 125 })}${T(500, 398, 86, 'ANKARA', { g: 125, r: KOR, h: 0.26 })}${T(500, 616, 79, 'Kombi bakım ve onarım', { g: 108, w: 700 })}
    ${T(1378, 966, 141, '0535 721 21 90', { g: 116, a: 'middle', r: '#fff' })}`; }],
  'arac-amblem': [420, 420, () => `<g transform="scale(6.5625)">${LOGO}</g>`],
  'arac-plaka': [1040, 220, () => `<rect width="1040" height="220" rx="20" fill="#f4f6f8"/><rect x="8" y="8" width="1024" height="204" rx="14" fill="none" stroke="#10151c" stroke-width="7"/><rect x="12" y="12" width="96" height="196" rx="10" fill="#1743a8"/>${T(560, 164, 152, 'KOMBİ 7/24', { a: 'middle', r: '#10151c', g: 88, w: 750 })}`],
  // far: 2000 px = 1 m; sol kenar burnun ortasına, sağ kenar yana bakar
  'arac-far': [1480, 500, () => { const mercek = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 15}" fill="#05070b"/><circle cx="${x}" cy="${y}" r="${r + 15}" fill="none" stroke="#5d6b7d" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#m)"/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.36}" rx="${r * 0.36}" ry="${r * 0.2}" fill="#fff" opacity=".85"/>`;
    return `<defs><linearGradient id="z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a323d"/><stop offset="1" stop-color="#090c11"/></linearGradient><radialGradient id="m"><stop offset="0" stop-color="#dfeaff"/><stop offset=".45" stop-color="#8ea6c8"/><stop offset="1" stop-color="#1b2635"/></radialGradient><filter id="b" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="1480" height="500" fill="url(#z)"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${600 + i * 80} 60L${560 + i * 80} 420" stroke="#39434f" stroke-width="5"/>`).join('')}
    <path d="M86 268L330 158L960 74L1390 62" transform="translate(0 28)" fill="none" stroke="#c4500f" stroke-width="13" opacity=".8"/>${mercek(350, 278, 82)}${mercek(620, 262, 82)}
    <path d="M70 376L330 428L660 430L1250 346L1400 90" fill="none" stroke="#bcd6ff" stroke-width="92" opacity=".5" filter="url(#b)" stroke-linejoin="round"/>`; }],
  bayrak: [900, 600, () => { const G = 600, x = 0.8208 * G, y = 0.5 * G, r = 0.125 * G; let p = ''; for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5, q = i % 2 ? r * 0.382 : r; p += `${i ? 'L' : 'M'}${x + q * Math.cos(a)} ${y + q * Math.sin(a)}`; }
    return `<rect width="900" height="600" fill="#e30a17"/><circle cx="${0.5 * G}" cy="${y}" r="${0.25 * G}" fill="#fff"/><circle cx="${0.5625 * G}" cy="${y}" r="${0.2 * G}" fill="#e30a17"/><path d="${p}z" fill="#fff"/>`; }],
  'cephe-1': [768, 768, () => { let g = '<rect width="768" height="768" fill="#f4f1ea"/>'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 192, y = j * 192; g += `<rect x="${x}" y="${y + 176}" width="192" height="10" fill="#d9d3c6"/>`; g += (i % 2 ? `<rect x="${x + 26}" y="${y + 36}" width="140" height="142" fill="#33527e"/><rect x="${x + 90}" y="${y + 36}" width="10" height="142" fill="#fff"/><rect x="${x + 14}" y="${y + 124}" width="164" height="54" fill="#e6dfd2"/><rect x="${x + 14}" y="${y + 116}" width="164" height="10" fill="#0b2545"/>` : `<rect x="${x + 44}" y="${y + 44}" width="104" height="96" fill="#33527e"/><path d="M${x + 44} ${y + 140}L${x + 100} ${y + 44}h34L${x + 78} ${y + 140}z" fill="#6f8fbd"/><rect x="${x + 91}" y="${y + 44}" width="9" height="96" fill="#fff"/><rect x="${x + 36}" y="${y + 138}" width="120" height="10" fill="#cfc7b7"/>`); } return g; }],
  'cephe-2': [768, 768, () => { let g = '<rect width="768" height="768" fill="#14376b"/>'; let r = 5; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; const R = ['#2f5fa3', '#3d72bd', '#24508f', '#4f86d2', '#1d4680']; for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) g += `<rect x="${i * 128 + 6}" y="${j * 96 + 6}" width="116" height="84" fill="${R[Math.floor(rnd() * R.length)]}"/>`; for (let j = 0; j < 8; j += 2) g += `<rect x="0" y="${j * 96 - 6}" width="768" height="12" fill="#eef3f8"/>`; return g; }],
  'cephe-3': [768, 768, () => { let g = '<rect width="768" height="768" fill="#e9eef4"/>'; for (let i = 0; i < 4; i++) { g += i % 2 ? `<rect x="${i * 192}" y="0" width="192" height="768" fill="#f07a45"/>` : ''; for (let j = 0; j < 4; j++) { const x = i * 192, y = j * 192; g += `<rect x="${x + 40}" y="${y + 42}" width="112" height="104" rx="4" fill="#27456f"/><path d="M${x + 40} ${y + 146}L${x + 98} ${y + 42}h32L${x + 72} ${y + 146}z" fill="#5f80b1"/><rect x="${x + 34}" y="${y + 146}" width="124" height="9" fill="#fff"/>`; } } return g; }],
};

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  await Promise.all(Object.entries(YUZ).map(async ([ad, [w, h, ciz]]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(`<style>${yazi}*{margin:0}svg{display:block}text{font-family:A}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${ciz()}</svg>`);
    await p.evaluate(() => Promise.all([...document.fonts].map((f) => f.load()))); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(out, `esya-${ad}.png`), omitBackground: true });
  }));
  await b.close();
})();
