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

/** Kombinin bilgi etiketi: örnek model adı ve seri numarası; gerçek bir markaya ait değildir. */
const etiketYuz = () => { const cubuk = [9, 4, 4, 13, 4, 9, 17, 4, 4, 9, 13, 4, 9, 4, 17, 9, 4, 13, 4, 4, 9, 4, 13, 9, 4]; let x = 372, c = '';
  cubuk.forEach((w, i) => { if (i % 2 === 0) c += `<rect x="${x}" y="478" width="${w}" height="92" fill="${LACI}"/>`; x += w + 7; });
  return `<rect width="1000" height="620" fill="#e4e9ef"/><rect width="1000" height="132" fill="${LACI}"/>${T(52, 92, 66, 'BİLGİ ETİKETİ', { r: '#fff', g: 116 })}
    ${T(52, 238, 50, 'Marka', { w: 700, g: 100, r: '#4d5b70' })}<rect x="372" y="200" width="330" height="40" rx="8" fill="#b9c4d2"/>
    <rect x="30" y="282" width="940" height="150" rx="22" fill="#fff" stroke="${KOR}" stroke-width="14"/>${T(66, 378, 56, 'Model', { w: 800, g: 100, r: KOR })}${T(372, 387, 92, 'ÖRNEK 24', { g: 116 })}
    ${T(52, 544, 50, 'Seri no', { w: 700, g: 100, r: '#4d5b70' })}${c}`; };

/** Kâğıt belge: üstte lacivert şerit, altında satırlar. Rakam, kişi veya kurum adı yazmaz. */
const belgeYuz = (baslik, satir, ek = '', renk = LACI) => `<rect width="720" height="1000" fill="#fff"/><rect width="720" height="150" fill="${renk}"/>${T(48, 100, baslik.length > 14 ? 46 : 56, baslik, { r: '#fff', g: 114 })}
    ${satir.map(([t, w], i) => `${T(48, 232 + i * 104, 32, t, { w: 700, g: 100, r: '#4d5b70' })}<rect x="48" y="${252 + i * 104}" width="${w}" height="20" rx="10" fill="#c9d3df"/>`).join('')}${ek}`;

// ---- kombi ekranı (sahneler.py): sitenin simge çizgileri, 24 birimlik kare
const SIM = {
  petek: '<path d="M4 5v15M8 5v15M12 5v15M16 5v15M20 5v15M4 8h16M4 17h16"/>',
  musluk: '<path d="M3 7.5h9.500a5 5 0 0 1 5 5V15M3 12.500h7M8 7.500V4M5 4h6"/><path d="M17.500 18.500v2.500" stroke="#5b9bff"/>',
  kar: '<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500M4.300 10.500l3.400-.9-.9-3.400M19.700 13.500l-3.400.9.900 3.400M19.700 10.500l-3.400-.9.9-3.400M4.300 13.500l3.400.9-.9 3.400"/>',
  anahtar: '<path d="M14.500 6.200a4.300 4.300 0 0 0 5.400 5.400l-8.400 8.400a2.100 2.100 0 0 1-3-3l8.400-8.400a4.300 4.300 0 0 1 5.400-5.400l-2.900 2.900.1 2.400 2.400.1"/>',
  uyari: '<path d="M12 3.500L22 20.500H2zM12 10v5"/><path d="M12 17.700v.1" stroke-width="2.600"/>',
  reset: '<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400M7 2.500v4.300h4.300"/>',
  guc: '<path d="M12 3v8"/><path d="M6.600 6.600a7.500 7.500 0 1 0 10.800 0"/>',
};
const sim = (ad, x, y, b, renk, k = 1.8) => `<g transform="translate(${x} ${y}) scale(${b / 24})" fill="none" stroke="${renk}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round">${SIM[ad]}</g>`;
const SONUK = '#48525f', YANIK = '#eef2f7', KIZIL = '#ff4a1a';
/** Kombinin ön ekranı (1024 × 232). Rakam ve simgeler örnektir; bir markanın ekranı değildir. */
const panel = ({ petek = 0, musluk = 0, yanik = 0, sayi = '', birim = '°C', alt = '', sag = '', renk = '#fff', simge = '', srenk = KIZIL }) => `<rect width="1024" height="232" fill="#04060a"/>${sim('petek', 82, 84, 70, petek ? YANIK : SONUK)}${sim('musluk', 200, 82, 72, musluk ? YANIK : SONUK)}
    ${simge ? sim(simge, 366, 70, 92, srenk, 2) : yanik ? alev(400, 74, 2.45, KIZIL) : ''}${T(486, 160, 132, sayi, { r: renk, w: 600, g: 100 })}${birim ? T(486 + sayi.length * (sayi.includes(',') ? 66 : 77), 106, 46, birim, { r: '#c4ccd6', w: 600, g: 100 }) : ''}${T(488, 204, 30, alt, { r: '#a2adbb', w: 600, g: 100 })}${sag ? T(700, 204, 30, sag, { r: '#a2adbb', w: 600, g: 100 }) : ''}
    <path d="M806 116h44M916 116h44M938 94v44" stroke="#aeb6c0" stroke-width="7" stroke-linecap="round"/>`;
/** Ekran yakın çekimi (1240 × 572): esyalar.py ekran() camını kaplar. */
const cam = (ic) => `<rect width="1240" height="572" fill="#04060a"/>${ic}`;
/** Oda termostatının ekranı: sayı, halkanın doluluğu (0–1), halka rengi, alttaki simge. */
const termostatYuz = (sayi, dolu, renk = '#ff5a1f', alt = 'Oda sıcaklığı', simge = '') => {
  const y = (a0, a1, r, k, c) => { const n = (a) => [450 + r * Math.cos(a * Math.PI / 180), 450 + r * Math.sin(a * Math.PI / 180)], [x0, y0] = n(a0), [x1, y1] = n(a1); return `<path d="M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="${k}" stroke-linecap="round"/>`; };
  let c = ''; for (let i = 0; i <= 40; i++) { const a = (140 + i * 6.5) * Math.PI / 180; c += `<path d="M${450 + 330 * Math.cos(a)} ${450 + 330 * Math.sin(a)}L${450 + 308 * Math.cos(a)} ${450 + 308 * Math.sin(a)}" stroke="#5f7390" stroke-width="6"/>`; }
  const u = sayi.length;
  return `<rect width="900" height="900" fill="#060d18"/>${c}${y(140, 400, 372, 30, '#1b2c45')}${y(140, 140 + 260 * dolu, 372, 30, renk)}${T(450, 344, 46, alt, { a: 'middle', r: '#a9b8cc', w: 650, g: 100 })}${T(432, 556, u > 2 ? 190 : 236, sayi, { a: 'middle', r: '#fff', g: 104 })}${T(u > 2 ? 668 : 606, u > 2 ? 484 : 470, 92, '°', { a: 'middle', r: '#fff', g: 104 })}${simge === 'alev' ? alev(428, 616, 1.95, '#ff5a1f') : simge ? sim(simge, 416, 612, 68, renk, 2) : ''}`;
};
/** Takvim yaprağı: başlık, işaretli gün, üstü çizili son gün. */
const takvimYuz = (baslik, secili, cizili = 0, renk = KOR, gun = 30) => { let g = ''; ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'].forEach((d, i) => { g += T(104 + i * 132, 292, 40, d, { a: 'middle', w: 800, r: i > 4 ? KOR : '#5a6b85', g: 104 }); });
  for (let n = 1; n <= gun; n++) { const k = n + 1, x = 104 + (k % 7) * 132, y = 382 + Math.floor(k / 7) * 104; if (n === secili) g += `<circle cx="${x}" cy="${y - 19}" r="56" fill="${renk}"/>`; g += T(x, y, 54, n, { a: 'middle', w: 800, g: 104, r: n === secili ? '#fff' : n <= cizili ? '#a9b4c3' : k % 7 > 4 ? '#c9744f' : LACI }); if (n <= cizili) g += `<path d="M${x - 40} ${y + 10}l80-58" stroke="${KOR}" stroke-width="9" stroke-linecap="round"/>`; }
  return `<rect width="1000" height="860" fill="#fff"/><rect width="1000" height="212" fill="${renk}"/>${T(500, 148, 104, baslik, { a: 'middle', r: '#fff', g: 125, h: 0.03 })}${g}`; };
/** Pencereden görünen hava (760 × 900) */
const hava = (ust, altr, ic) => `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ust}"/><stop offset="1" stop-color="${altr}"/></linearGradient></defs><rect width="760" height="900" fill="url(#g)"/>${ic}`;
const taneler = (n, r0, r1) => { let g = '', q = 11; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) g += `<circle cx="${rnd() * 760}" cy="${rnd() * 800}" r="${r0 + rnd() * (r1 - r0)}" fill="#fff"/>`; return g; };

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
  // bilgi etiketi (kombinin üzerindeki) ve onu çeken telefonun ekranı; model adı örnektir, marka yazmaz
  'bilgi-etiketi': [1000, 620, () => etiketYuz()],
  'ekran-kamera': [540, 1140, () => `<defs><linearGradient id="kz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset="1" stop-color="#cfd7e1"/></linearGradient></defs>
    <rect width="540" height="1140" fill="url(#kz)"/><path d="M0 812h540v14H0z" fill="#aeb9c8"/><rect width="540" height="150" fill="#071a31"/>${T(270, 122, 33, 'Etiketin fotoğrafını çekin', { r: '#fff', a: 'middle', w: 700, g: 100 })}
    <svg x="50" y="318" width="440" height="273" viewBox="0 0 1000 620">${etiketYuz()}</svg>
    ${[['M24 372v-80h80', ''], ['M516 372v-80h-80', ''], ['M24 537v80h80', ''], ['M516 537v80h-80', '']].map(([p]) => `<path d="${p}" fill="none" stroke="${KOR}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <rect y="862" width="540" height="278" fill="#071a31"/><circle cx="270" cy="1000" r="82" fill="none" stroke="#fff" stroke-width="11"/><circle cx="270" cy="1000" r="62" fill="#fff"/>
    <rect x="52" y="952" width="96" height="96" rx="20" fill="#1f4472"/><path d="M66 1030l24-30 18 20 12-12 16 22z" fill="#cbd6e6"/><circle cx="118" cy="978" r="9" fill="#cbd6e6"/><circle cx="440" cy="1000" r="46" fill="#1f4472"/><path d="M420 1000a20 20 0 0 1 34-14l7 7m0-16v16h-16M460 1000a20 20 0 0 1-34 14l-7-7m0 16v-16h16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`],
  // blog kapakları (yazilar.py): servis belgeleri, doğal gaz faturası, sayaç
  'belge-servis': [720, 1000, () => belgeYuz('SERVİS FORMU', [['Yapılan işlem', 560], ['Değişen parça', 470], ['Test sonucu', 520]], `${onay(596, 218, 3.1, YESIL)}${onay(596, 322, 3.1, YESIL)}${onay(596, 426, 3.1, YESIL)}<rect x="48" y="590" width="624" height="6" fill="#dfe6ee"/>${T(48, 668, 32, 'Onay', { w: 700, g: 100, r: '#4d5b70' })}<path d="M80 800c40-86 70-90 62-30s30 40 60-10 40-20 30 20 40 26 74-14 60-10 100-4" fill="none" stroke="#1f4472" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`, KOR)],
  'belge-fatura': [720, 1000, () => belgeYuz('FATURA', [['İşçilik', 420], ['Parça', 480]], `<rect x="48" y="470" width="624" height="6" fill="#dfe6ee"/>${[0, 1, 2, 3].map((i) => `<rect x="48" y="${520 + i * 62}" width="${360 + (i % 2) * 60}" height="20" rx="10" fill="#dfe6ee"/><rect x="${560 + (i % 2) * 20}" y="${520 + i * 62}" width="${112 - (i % 2) * 20}" height="20" rx="10" fill="#c9d3df"/>`).join('')}<rect x="48" y="806" width="624" height="112" rx="20" fill="#eef3f8"/>${T(80, 880, 44, 'TOPLAM', { g: 110 })}${T(640, 884, 60, '₺', { a: 'end', g: 110, r: KOR })}`)],
  'belge-garanti': [720, 1000, () => belgeYuz('GARANTİ BELGESİ', [['Ürün', 520], ['Seri no', 420], ['Süre', 300]], `<circle cx="536" cy="792" r="104" fill="${KOR}"/><circle cx="536" cy="792" r="82" fill="none" stroke="#fff" stroke-width="7"/>${onay(478, 744, 4.6, '#fff')}<rect x="48" y="690" width="320" height="20" rx="10" fill="#dfe6ee"/><rect x="48" y="744" width="280" height="20" rx="10" fill="#dfe6ee"/><rect x="48" y="798" width="310" height="20" rx="10" fill="#dfe6ee"/>`)],
  'belge-gaz': [720, 960, () => { const S = [150, 210, 300, 260, 190, 110]; return `<rect width="720" height="960" fill="#fff"/><rect width="720" height="150" fill="${LACI}"/>${alev(48, 40, 2.1, '#ff6a2b')}${T(122, 100, 46, 'GAZ FATURASI', { r: '#fff', g: 112 })}
    ${T(48, 250, 40, 'Tüketim', { w: 700, g: 100, r: '#4d5b70' })}${T(672, 254, 58, 'm³', { a: 'end', g: 108, r: KOR })}<rect x="48" y="284" width="624" height="5" fill="#dfe6ee"/>${T(48, 360, 40, 'Enerji', { w: 700, g: 100, r: '#4d5b70' })}${T(672, 364, 58, 'kWh', { a: 'end', g: 108 })}<rect x="48" y="394" width="624" height="5" fill="#dfe6ee"/>
    ${S.map((h, i) => `<rect x="${66 + i * 102}" y="${800 - h}" width="68" height="${h}" rx="12" fill="${i === 2 ? KOR : '#9fb2c9'}"/>`).join('')}<rect x="48" y="806" width="624" height="7" rx="3" fill="${LACI}"/>${['Ek', 'Ka', 'Ar', 'Oc', 'Şu', 'Ma'].map((t, i) => T(100 + i * 102, 862, 32, t, { a: 'middle', w: 700, g: 100, r: '#4d5b70' })).join('')}`; }],
  sayac: [900, 490, () => `<rect width="900" height="490" fill="#fff"/>${T(50, 92, 44, 'DOĞAL GAZ', { g: 114 })}${alev(800, 34, 1.9, KOR)}${'04271'.split('').map((r, i) => `<rect x="${50 + i * 98}" y="140" width="86" height="136" rx="14" fill="#0b1626"/>${T(93 + i * 98, 244, 100, r, { a: 'middle', r: '#fff', g: 100 })}`).join('')}${'35'.split('').map((r, i) => `<rect x="${566 + i * 98}" y="140" width="86" height="136" rx="14" fill="${KOR}"/>${T(609 + i * 98, 244, 100, r, { a: 'middle', r: '#fff', g: 100 })}`).join('')}${T(788, 240, 64, 'm³', { g: 108 })}
    <rect x="50" y="338" width="420" height="22" rx="11" fill="#c9d3df"/><rect x="50" y="390" width="330" height="22" rx="11" fill="#dfe6ee"/><circle cx="770" cy="384" r="66" fill="none" stroke="#9fb2c9" stroke-width="10"/><path d="M770 384l34-34" stroke="${KOR}" stroke-width="13" stroke-linecap="round"/>`],
  // oda termostatının ekranı
  termostat: [900, 900, () => { const y = (a0, a1, r, k, renk) => { const n = (a) => [450 + r * Math.cos(a * Math.PI / 180), 450 + r * Math.sin(a * Math.PI / 180)], [x0, y0] = n(a0), [x1, y1] = n(a1); return `<path d="M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}" fill="none" stroke="${renk}" stroke-width="${k}" stroke-linecap="round"/>`; };
    let c = ''; for (let i = 0; i <= 40; i++) { const a = (140 + i * 6.5) * Math.PI / 180; c += `<path d="M${450 + 330 * Math.cos(a)} ${450 + 330 * Math.sin(a)}L${450 + 308 * Math.cos(a)} ${450 + 308 * Math.sin(a)}" stroke="#5f7390" stroke-width="6"/>`; }
    return `<rect width="900" height="900" fill="#060d18"/>${c}${y(140, 400, 372, 30, '#1b2c45')}${y(140, 300, 372, 30, '#ff5a1f')}${T(450, 360, 44, 'Oda sıcaklığı', { a: 'middle', r: '#a9b8cc', w: 650, g: 100 })}${T(438, 540, 190, '21,5', { a: 'middle', r: '#fff', g: 104 })}${T(668, 468, 84, '°', { a: 'middle', r: '#fff', g: 104 })}${alev(428, 606, 1.95, '#ff5a1f')}`; }],
  // bilgi merkezi sahneleri (sahneler.py): kombi ekranları, ekran yakın çekimleri, termostatlar, takvimler, pencere, kılavuz, ısıtma eğrisi
  'panel-kis': [1024, 232, () => panel({ petek: 1, musluk: 1, yanik: 1, sayi: '55', alt: 'Isıtma', sag: '1,5 bar' })],
  'panel-yaz': [1024, 232, () => panel({ musluk: 1, sayi: '45', alt: 'Sıcak su', sag: '1,4 bar' })],
  'panel-su': [1024, 232, () => panel({ musluk: 1, yanik: 1, sayi: '45', alt: 'Sıcak su', sag: '1,4 bar' })],
  'panel-basinc': [1024, 232, () => panel({ petek: 1, sayi: '0,6', birim: 'bar', alt: 'Basınç düşük', renk: KIZIL })],
  'panel-kar': [1024, 232, () => panel({ sayi: '5', simge: 'kar', srenk: '#6fb2ff', alt: 'Donma koruması' })],
  'panel-reset': [1024, 232, () => panel({ sayi: 'RESET', birim: '', simge: 'reset', renk: KIZIL }).replace('font-size="132"', 'font-size="112"').replace('y="160"', 'y="152"').replace(/<path d="M806[^>]*>/, '')],
  'panel-uyari': [1024, 232, () => panel({ sayi: 'F.28', birim: '', simge: 'uyari', renk: KIZIL })],
  'panel-bekleme': [1024, 232, () => panel({ sayi: '– –', birim: '', alt: 'Bekleme' }).replace(/#fff"/g, '#8d99a8"')],
  'panel-tasarruf': [1024, 232, () => panel({ petek: 1, yanik: 1, sayi: '45', alt: 'Isıtma', sag: '1,5 bar' })],
  'panel-sicak': [1024, 232, () => panel({ petek: 1, yanik: 1, sayi: '90', alt: 'Isıtma', sag: '1,9 bar', renk: KIZIL })],
  'cam-kod': [1240, 572, () => cam(`${sim('uyari', 120, 150, 230, KIZIL, 2)}${T(440, 380, 300, 'F.28', { r: KIZIL, w: 700, g: 108 })}`)],
  'cam-uyari': [1240, 572, () => cam(`${sim('uyari', 470, 70, 300, KIZIL, 2)}${T(620, 492, 78, 'Servise başvurun', { r: '#c4ccd6', w: 600, g: 104, a: 'middle' })}`)],
  'cam-isitma': [1240, 572, () => cam(`${sim('petek', 96, 90, 150, YANIK)}${alev(104, 330, 4.1, KIZIL)}${T(370, 400, 330, '60', { r: '#fff', w: 600, g: 104 })}${T(790, 250, 130, '°C', { r: '#c4ccd6', w: 600, g: 104 })}${T(384, 506, 62, 'Isıtma suyu', { r: '#a2adbb', w: 600, g: 104 })}<path d="M1010 180h130M1075 115v130M1010 410h130" stroke="${KIZIL}" stroke-width="22" stroke-linecap="round"/>`)],
  'cam-su': [1240, 572, () => cam(`${sim('musluk', 92, 96, 176, YANIK)}${alev(116, 340, 3.900, KIZIL)}${T(370, 400, 330, '45', { r: '#fff', w: 600, g: 104 })}${T(790, 250, 130, '°C', { r: '#c4ccd6', w: 600, g: 104 })}${T(384, 506, 62, 'Sıcak su', { r: '#a2adbb', w: 600, g: 104 })}<path d="M1010 180h130M1075 115v130M1010 410h130" stroke="${KIZIL}" stroke-width="22" stroke-linecap="round"/>`)],
  'cam-simgeler': [1240, 572, () => cam([['alev', 'Alev'], ['petek', 'Isıtma'], ['musluk', 'Sıcak su'], ['kar', 'Donma'], ['anahtar', 'Servis'], ['uyari', 'Arıza']].map(([a, t], i) => { const x = 130 + (i % 3) * 400, y = 44 + Math.floor(i / 3) * 268; return (a === 'alev' ? alev(x + 38, y, 4.0, KIZIL) : sim(a, x, y, 148, a === 'kar' ? '#6fb2ff' : a === 'uyari' ? KIZIL : YANIK, 1.9)) + T(x + 74, y + 204, 50, t, { r: '#a9b4c2', w: 600, g: 100, a: 'middle' }); }).join(''))],
  'termostat-21': [900, 900, () => termostatYuz('21', 0.62, '#ff5a1f', 'Oda sıcaklığı', 'alev')],
  'termostat-18': [900, 900, () => termostatYuz('18', 0.42, '#6fb2ff', 'Gece ayarı')],
  'termostat-12': [900, 900, () => termostatYuz('12', 0.20, '#6fb2ff', 'Koruma ayarı', 'kar')],
  'termostat-23': [900, 900, () => termostatYuz('23', 0.76, '#ff5a1f', 'İstenen sıcaklık', 'alev')],
  'takvim-eylul': [1000, 860, () => takvimYuz('EYLÜL', 15, 0, YESIL)],
  'takvim-ekim': [1000, 860, () => takvimYuz('EKİM', 21, 20, KOR, 31)],
  'hava-kar': [760, 900, () => hava('#5f86b3', '#c3d7ea', `<path d="M0 720c160-70 330-40 460 0s220 40 300 6v174H0z" fill="#fff"/><path d="M80 760l70-190 70 190zM560 780l56-150 56 150z" fill="#33597f"/><path d="M106 690l44-120 44 120c-28 16-60 16-88 0zM580 726l36-96 36 96c-24 12-48 12-72 0z" fill="#fff"/>${taneler(64, 7, 17)}`)],
  'hava-gunes': [760, 900, () => hava('#4aa3e8', '#d9efff', `<circle cx="520" cy="230" r="112" fill="#ffc53d"/><circle cx="520" cy="230" r="164" fill="#ffc53d" opacity=".28"/><path d="M0 700c180-90 340-50 480-8s210 40 280 0v208H0z" fill="#4c9a57"/><path d="M0 780c200-60 420-10 760 10v110H0z" fill="#2f7d45"/>`)],
  'hava-gece': [760, 900, () => hava('#071a31', '#1f4472', `<path d="M560 150a120 120 0 1 0 60 190 96 96 0 0 1-60-190z" fill="#ffe3a1"/>${[[120, 140], [250, 260], [90, 380], [340, 120], [660, 500], [420, 420], [200, 520]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${7 + (i % 3) * 3}" fill="#fff"/>`).join('')}<path d="M0 760c180-60 420-30 760 0v140H0z" fill="#04101f"/>`)],
  'ekran-panel': [540, 1140, () => `<defs><linearGradient id="kz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset="1" stop-color="#cfd7e1"/></linearGradient></defs><rect width="540" height="1140" fill="url(#kz)"/><rect width="540" height="150" fill="#071a31"/>${T(270, 122, 34, 'Ekranın fotoğrafını çekin', { r: '#fff', a: 'middle', w: 700, g: 100 })}
    <rect x="40" y="352" width="460" height="256" rx="26" fill="#04060a"/>${sim('uyari', 72, 420, 112, KIZIL, 2)}${T(206, 526, 124, 'F.28', { r: KIZIL, w: 700, g: 104 })}
    ${['M16 392v-80h80', 'M524 392v-80h-80', 'M16 568v80h80', 'M524 568v80h-80'].map((p) => `<path d="${p}" fill="none" stroke="${KOR}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <rect y="862" width="540" height="278" fill="#071a31"/><circle cx="270" cy="1000" r="82" fill="none" stroke="#fff" stroke-width="11"/><circle cx="270" cy="1000" r="62" fill="#fff"/>`],
  ...Object.fromEntries([['dusuk', 'DÜŞÜK', '#5a6b85'], ['normal', 'NORMAL', YESIL], ['yuksek', 'YÜKSEK', KOR]].map(([a, t, r]) => ['pul-' + a, [640, 220, () => `<rect width="640" height="220" fill="${r}"/>${T(320, 144, 96, t, { r: '#fff', a: 'middle', w: 800, g: 118 })}`]])),
  'belge-kilavuz': [720, 1000, () => `<rect width="720" height="1000" fill="${LACI}"/><rect x="0" y="0" width="34" height="1000" fill="#071a31"/>${T(92, 176, 66, 'KULLANMA', { r: '#fff', g: 120 })}${T(92, 256, 66, 'KILAVUZU', { r: '#fff', g: 120 })}<rect x="92" y="296" width="130" height="13" rx="6" fill="${KOR}"/>
    <rect x="236" y="430" width="270" height="400" rx="26" fill="#fff"/><rect x="268" y="730" width="206" height="58" rx="10" fill="#04060a"/><path d="M330 430v-42a41 41 0 0 1 82 0v42" fill="none" stroke="#fff" stroke-width="26"/>${alev(344, 522, 2.4, KOR)}<path d="M280 830v60M336 830v60M406 830v60M462 830v60" stroke="#d58a4a" stroke-width="15" stroke-linecap="round"/>`],
  'belge-egri': [1000, 760, () => `<rect width="1000" height="760" fill="#fff"/><rect width="1000" height="118" fill="${LACI}"/>${T(48, 82, 56, 'ISITMA EĞRİSİ', { r: '#fff', g: 118 })}<path d="M120 180v440h800" fill="none" stroke="${LACI}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>${[0, 1, 2, 3].map((i) => `<path d="M120 ${540 - i * 96}h790" stroke="#dfe6ee" stroke-width="5"/>`).join('')}
    <path d="M170 256C330 296 560 420 890 566" fill="none" stroke="${KOR}" stroke-width="24" stroke-linecap="round"/><circle cx="330" cy="310" r="26" fill="#fff" stroke="${KOR}" stroke-width="14"/><circle cx="690" cy="471" r="26" fill="#fff" stroke="#2f6db5" stroke-width="14"/>${T(196, 700, 54, '−10°', { g: 104, r: '#2f6db5' })}${T(760, 700, 54, '+15°', { g: 104, r: KOR })}`],
  // teknik sözlüğün açık iki sayfası; terimler sitedeki sözlükten
  'kitap-sol': [760, 1060, () => { const S = [340, 300, 356, 280, 330]; return `<rect width="760" height="1060" fill="#fdfdfb"/>${T(70, 150, 62, 'TEKNİK SÖZLÜK', { g: 116 })}<rect x="70" y="182" width="120" height="12" rx="6" fill="${KOR}"/>
    ${['By-pass', 'Eşanjör', 'Kondens', 'Prosestat', 'Sirkülasyon'].map((t, i) => `${T(70, 292 + i * 152, 46, t, { g: 106 })}<rect x="70" y="${316 + i * 152}" width="610" height="14" rx="7" fill="#cfd8e3"/><rect x="70" y="${346 + i * 152}" width="${S[i] + 180}" height="14" rx="7" fill="#cfd8e3"/>`).join('')}`; }],
  'kitap-sag': [760, 1060, () => { let g = ''; for (let i = 0; i < 9; i++) g += `<path d="M${230 + i * 38} 262v196" stroke="${i % 2 ? '#2f6db5' : KOR}" stroke-width="16" stroke-linecap="round"/>`; return `<rect width="760" height="1060" fill="#fdfdfb"/>
    <rect x="80" y="110" width="600" height="500" rx="26" fill="#eef3f8"/><rect x="196" y="232" width="372" height="256" rx="22" fill="none" stroke="${LACI}" stroke-width="14"/>${g}
    <path d="M250 232v-66h-70M514 232v-66h70" fill="none" stroke="${KOR}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M250 488v66h-70M514 488v66h70" fill="none" stroke="#2f6db5" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    ${T(80, 700, 46, 'Plakalı eşanjör', { g: 106 })}${[600, 560, 590, 420].map((w, i) => `<rect x="80" y="${738 + i * 44}" width="${w}" height="15" rx="7" fill="#cfd8e3"/>`).join('')}`; }],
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
