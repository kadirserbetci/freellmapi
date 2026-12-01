// Özgün kombi kesit şeması (duvar tipi, ön kapak çıkarılmış görünüm).
// Gerçek bir modelin çizimi değildir; parçaların kombideki genel konumunu ve devreleri anlatan şematik çizimdir.
// Kullanım:
//   boilerDiagram({ highlight: ['sirkulasyon-pompasi'] })          → parça vurgulu tam görünüm
//   boilerDiagram({ highlight: [...], zoom: true })                 → vurgulanan parçaya yakınlaştırılmış görünüm
//   boilerDiagram({ mode: 'isitma' | 'sicak-su' })                  → devre akışı canlandırmalı görünüm
//   boilerDiagram({ numbered: true })                               → numaralı genel görünüm (lejant HTML'de)

const NAVY = '#0B2545';
const HOT = '#D2401C';
const COLD = '#3A6EA5';
const GAS = '#C98A00';
const DRAIN = '#8796AB';

const r = (x, y, w, h, rx = 3, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"${extra}/>`;
const c = (cx, cy, rr, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${rr}"${extra}/>`;
const l = (x1, y1, x2, y2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${extra}/>`;

// Parçalar: slug → { ad, kutu [x, y, w, h], çizim }
export const diagramParts = {
  'baca-sistemi': { name: 'Baca (atık gaz / taze hava)', box: [166, 2, 68, 60],
    svg: r(170, 4, 60, 50, 4) + r(186, 4, 28, 50, 2, ' class="bd-in"') + l(170, 18, 230, 18, ' class="bd-thin"') },
  'fan-motoru': { name: 'Fan motoru', box: [158, 60, 84, 52],
    svg: r(158, 60, 84, 52, 10) + c(200, 86, 19, ' class="bd-in"') + [0, 60, 120, 180, 240, 300].map((a) => {
      const rad = (a * Math.PI) / 180; return l(200, 86, (200 + 16 * Math.cos(rad)).toFixed(1), (86 + 16 * Math.sin(rad)).toFixed(1), ' class="bd-thin"');
    }).join('') + c(200, 86, 4) },
  'hava-prosestati': { name: 'Hava prosestatı', box: [242, 66, 64, 36],
    svg: r(262, 70, 40, 28, 6) + c(282, 84, 7, ' class="bd-in"') + `<path class="bd-thin" d="M242 78H262M242 92H262" fill="none"/>` },
  'genlesme-tanki': { name: 'Genleşme tankı', box: [50, 122, 62, 182],
    svg: r(52, 124, 58, 176, 26) + l(56, 212, 106, 212, ' class="bd-thin" stroke-dasharray="4 3"') + r(76, 296, 10, 10, 2) },
  'ana-esanjor': { name: 'Ana eşanjör', box: [138, 128, 126, 64],
    svg: r(140, 132, 120, 56, 4) + Array.from({ length: 14 }, (_, i) => l(148 + i * 8, 136, 148 + i * 8, 184, ' class="bd-thin"')).join('') + l(140, 160, 260, 160, ' class="bd-thin"') },
  'limit-termostat': { name: 'Limit (aşırı ısı) termostatı', box: [104, 170, 28, 28],
    svg: r(108, 174, 20, 20, 4) + c(118, 184, 4, ' class="bd-in"') },
  'ntc-sensoru': { name: 'NTC sıcaklık sensörü', box: [104, 210, 28, 30],
    svg: r(110, 214, 16, 22, 6) + l(126, 222, 136, 214, ' class="bd-thin"') },
  'ntc-sicak-su': { name: 'Sıcak su NTC', box: [160, 438, 24, 28], hidden: true,
    svg: r(162, 440, 16, 22, 6) },
  'ntc-donus': { name: 'Dönüş NTC', box: [306, 296, 26, 30], hidden: true,
    svg: r(312, 300, 16, 22, 6) },
  'bruler': { name: 'Brülör', box: [144, 244, 112, 24],
    svg: r(146, 246, 108, 20, 4) + Array.from({ length: 12 }, (_, i) => c(154 + i * 8.4, 256, 2, ' class="bd-in"')).join('') },
  'alev': { name: 'Alev', box: [146, 198, 108, 48], hidden: true,
    svg: Array.from({ length: 6 }, (_, i) => `<path class="bd-flame" d="M${158 + i * 17} 244c-7-9-6-17 0-30 6 13 7 21 0 30z"/>`).join('') },
  'atesleme-elektrodu': { name: 'Ateşleme elektrodu', box: [132, 224, 22, 74],
    svg: `<path class="bd-rod" d="M140 296V236l8-6" fill="none"/><path class="bd-rod" d="M136 296V238" fill="none"/><path class="bd-spark" d="M150 226l4-4m-2 8l5-1" fill="none"/>` },
  'iyonizasyon-elektrodu': { name: 'İyonizasyon (alev algılama) elektrodu', box: [248, 224, 22, 74],
    svg: `<path class="bd-rod" d="M262 296V236l-8-6" fill="none"/>` },
  'gaz-dagitim-sistemi': { name: 'Gaz dağıtım hattı ve enjektörler', box: [148, 268, 104, 50],
    svg: r(150, 270, 100, 8, 3) + Array.from({ length: 6 }, (_, i) => l(160 + i * 16, 270, 160 + i * 16, 266, ' class="bd-thin"')).join('') + r(196, 278, 8, 38, 2) },
  'gaz-valfi': { name: 'Gaz valfi', box: [178, 314, 44, 36],
    svg: r(182, 316, 36, 30, 5) + r(188, 322, 24, 10, 2, ' class="bd-in"') + c(200, 340, 3) },
  'kondens-sifonu': { name: 'Kondens sifonu', box: [50, 306, 36, 50],
    svg: r(54, 310, 28, 42, 9) + l(58, 334, 78, 334, ' class="bd-thin"') },
  'yogusma-gideri': { name: 'Yoğuşma suyu gideri', box: [58, 350, 20, 120],
    svg: r(64, 352, 8, 266, 3, ' class="bd-drain"') },
  'sirkulasyon-pompasi': { name: 'Sirkülasyon pompası', box: [294, 404, 52, 52],
    svg: c(320, 430, 22) + c(320, 430, 12, ' class="bd-in"') + `<path class="bd-thin" d="M320 418v24M308 430h24" fill="none"/>` },
  'otomatik-hava-purjoru': { name: 'Otomatik hava purjörü', box: [334, 394, 22, 26],
    svg: r(338, 398, 12, 18, 3) + r(340, 394, 8, 5, 1) },
  'su-basinc-sensoru': { name: 'Su basınç sensörü', box: [322, 354, 24, 24],
    svg: r(326, 358, 16, 16, 3) + c(334, 366, 3, ' class="bd-in"') },
  'emniyet-ventili': { name: 'Emniyet ventili', box: [332, 440, 26, 28],
    svg: r(336, 444, 18, 20, 4) + r(342, 464, 6, 154, 2, ' class="bd-drain"') },
  'uc-yollu-vana': { name: 'Üç yollu vana', box: [94, 384, 50, 38],
    svg: r(96, 392, 44, 26, 5) + r(104, 384, 28, 10, 3) + c(118, 405, 5, ' class="bd-in"') },
  'plakali-esanjor': { name: 'Plakalı (sıcak su) eşanjörü', box: [222, 376, 52, 54],
    svg: r(226, 380, 44, 46, 3) + Array.from({ length: 6 }, (_, i) => l(230 + i * 7, 382, 230 + i * 7, 424, ' class="bd-thin"')).join('') },
  'su-akis-anahtari': { name: 'Su akış anahtarı', box: [232, 430, 28, 20],
    svg: r(234, 432, 22, 14, 3) + l(240, 439, 250, 439, ' class="bd-thin"') },
  'akis-turbini': { name: 'Akış türbini', box: [232, 450, 28, 40],
    svg: r(234, 452, 22, 34, 4, ' class="bd-in"') + `<path class="bd-thin" d="M245 461l6 8-6 8-6-8z"/>` },
  'debi-sensoru': { name: 'Debi (akış) sensörü', box: [254, 456, 18, 26],
    svg: r(256, 460, 12, 18, 3) + l(268, 469, 276, 469, ' class="bd-thin"') },
  'elektronik-ana-kart': { name: 'Elektronik ana kart', box: [50, 504, 144, 46],
    svg: r(54, 507, 136, 38, 3, ' class="bd-pcb"') + [64, 88, 112, 140].map((x) => r(x, 515, 16, 10, 1, ' class="bd-chip"')).join('') + l(60, 534, 180, 534, ' class="bd-thin"') },
  'sigorta': { name: 'Sigorta', box: [194, 514, 26, 22],
    svg: r(198, 518, 18, 12, 6, ' class="bd-in"') + l(198, 524, 216, 524, ' class="bd-thin"') },
  'manometre': { name: 'Manometre (basınç göstergesi)', box: [308, 506, 44, 42],
    svg: c(330, 526, 17, ' class="bd-in"') + `<path class="bd-thin" d="M318 534a14 14 0 1 1 24 0" fill="none"/>` + l(330, 526, 322, 518, ' class="bd-needle"') },
  'doldurma-muslugu': { name: 'Doldurma musluğu', box: [262, 562, 40, 28],
    svg: r(272, 566, 20, 12, 3) + r(279, 556, 6, 10, 2) + `<path d="M245 572H320" class="bd-pipe-cold bd-thin-pipe" fill="none"/>` },
  'tesisat-filtresi': { name: 'Tesisat (kalorifer) filtresi', box: [304, 580, 32, 36],
    svg: r(308, 584, 24, 30, 6) + l(312, 594, 328, 594, ' class="bd-thin"') + l(312, 602, 328, 602, ' class="bd-thin"') },
};

// Birden çok çizim öğesini kapsayan gruplar (sayfa slug'ı → çizim parçaları)
export const diagramGroups = {
  'ntc-sensoru': ['ntc-sensoru', 'ntc-sicak-su'],
  'sicaklik-sensorleri': ['ntc-sensoru', 'ntc-sicak-su', 'ntc-donus', 'limit-termostat'],
  'alev-algilama-sistemi': ['iyonizasyon-elektrodu', 'alev', 'elektronik-ana-kart'],
  'bruler': ['bruler', 'alev'],
  'gaz-dagitim-sistemi': ['gaz-dagitim-sistemi', 'gaz-valfi'],
  'baca-sistemi': ['baca-sistemi', 'fan-motoru'],
  'yanma': ['fan-motoru', 'hava-prosestati', 'bruler', 'alev', 'gaz-valfi', 'gaz-dagitim-sistemi', 'atesleme-elektrodu', 'iyonizasyon-elektrodu', 'baca-sistemi'],
  'kalorifer-devresi': ['sirkulasyon-pompasi', 'ana-esanjor', 'uc-yollu-vana', 'genlesme-tanki'],
  'sicak-su-devresi': ['plakali-esanjor', 'akis-turbini', 'debi-sensoru', 'uc-yollu-vana', 'ntc-sicak-su'],
  'guvenlik': ['emniyet-ventili', 'limit-termostat', 'hava-prosestati', 'iyonizasyon-elektrodu', 'su-basinc-sensoru'],
  'kontrol': ['elektronik-ana-kart', 'sigorta', 'ntc-sensoru', 'ntc-sicak-su', 'ntc-donus', 'su-basinc-sensoru'],
  'yogusma': ['kondens-sifonu', 'yogusma-gideri', 'ana-esanjor'],
  'basinc': ['manometre', 'su-basinc-sensoru', 'genlesme-tanki', 'emniyet-ventili', 'doldurma-muslugu'],
};

// Borular: [id, sınıf, path, mod etiketleri]
const PIPES = [
  ['gaz', 'gas', 'M200 622V346M200 316V278', ['yanma']],
  ['donus-giris', 'cold', 'M320 622V452', ['isitma', 'sicak-su']],
  ['pompa-cikis', 'cold', 'M320 408V160H262', ['isitma', 'sicak-su']],
  ['esanjor-cikis', 'hot', 'M140 160H118V392', ['isitma', 'sicak-su']],
  ['isitma-gidis', 'hot', 'M118 418V622', ['isitma']],
  ['primer-plaka', 'hot', 'M140 404H226', ['sicak-su']],
  ['primer-donus', 'cold', 'M270 420H290V470H320', ['sicak-su']],
  ['soguk-su', 'water', 'M245 622V430', ['sicak-su']],
  ['sicak-su-cikis', 'dhw', 'M240 380V366H170V622', ['sicak-su']],
  ['tank-baglanti', 'cold', 'M81 306V470H290', []],
  ['kondens', 'drain', 'M132 300H96V318H82', ['yogusma']],
];

const labelsBottom = [
  [118, 'Isıtma gidiş'], [170, 'Sıcak su'], [200, 'Gaz'], [245, 'Soğuk su'], [320, 'Isıtma dönüş'],
];

const STYLE = `<style>
.bd{--bd-navy:${NAVY};--bd-hot:${HOT};--bd-cold:${COLD};--bd-gas:${GAS};--bd-drain:${DRAIN}}
.bd .bd-case{fill:#F7F9FB;stroke:var(--bd-navy);stroke-width:2.5}
.bd .bd-chamber{fill:#FFFFFF;stroke:var(--bd-navy);stroke-width:2}
.bd .bd-panel{fill:#13315C}
.bd .bd-part{fill:#DCE4EE;stroke:var(--bd-navy);stroke-width:1.6;transition:fill .2s,stroke .2s,opacity .2s}
.bd .bd-part .bd-in{fill:#FFFFFF}
.bd .bd-part .bd-thin{stroke:var(--bd-navy);stroke-width:1.2;fill:none}
.bd .bd-part .bd-rod{stroke:#5A6B85;stroke-width:3;stroke-linecap:round}
.bd .bd-part .bd-spark{stroke:#F2A541;stroke-width:1.6;stroke-linecap:round}
.bd .bd-part .bd-flame{fill:#F2A541;stroke:none;opacity:.85}
.bd .bd-part .bd-pcb{fill:#2F6B55;stroke:#1C4436}
.bd .bd-part .bd-chip{fill:#0B2545;stroke:none}
.bd .bd-part .bd-needle{stroke:${HOT};stroke-width:2;stroke-linecap:round}
.bd .bd-part .bd-drain{fill:#C7D0DC;stroke:none}
.bd .bd-pipe{fill:none;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.bd .bd-halo{fill:none;stroke:#F7F9FB;stroke-width:11;stroke-linecap:round;stroke-linejoin:round}
.bd .bd-pipe-hot{stroke:var(--bd-hot)}.bd .bd-pipe-cold{stroke:var(--bd-cold)}.bd .bd-pipe-water{stroke:#6E9BD1}
.bd .bd-pipe-dhw{stroke:#E8875F}.bd .bd-pipe-gas{stroke:var(--bd-gas);stroke-dasharray:9 5}
.bd .bd-pipe-drain{stroke:var(--bd-drain);stroke-width:4;stroke-dasharray:5 5}
.bd .bd-thin-pipe{stroke-width:3;fill:none}
.bd .bd-lbl{font:600 10.5px/1 Archivo,Arial,sans-serif;fill:#4D5B70;text-anchor:middle;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}
.bd .bd-num{font:700 11px/1 Archivo,Arial,sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central}
.bd .bd-dot{fill:var(--bd-navy);stroke:#fff;stroke-width:2}
.bd.has-hl .bd-part{opacity:.38}
.bd.has-hl .bd-pipe{opacity:.28}
.bd.has-hl .bd-part.is-on{opacity:1;fill:#F9D3C5;stroke:${HOT};stroke-width:2.2}
.bd.has-hl .bd-part.is-on .bd-in{fill:#FFF3EE}
.bd .bd-ring{fill:none;stroke:${HOT};stroke-width:2.5;opacity:.9}
.bd.is-mode .bd-pipe{opacity:.25}
.bd.is-mode .bd-pipe.is-active{opacity:1;stroke-dasharray:10 8}
@media (prefers-reduced-motion:no-preference){
 .bd.is-mode .bd-pipe.is-active{animation:bd-flow 1.1s linear infinite}
 .bd .bd-ring{animation:bd-pulse 1.8s ease-out infinite;transform-box:fill-box;transform-origin:center}
}
@keyframes bd-flow{to{stroke-dashoffset:-18}}
@keyframes bd-pulse{0%{transform:scale(.85);opacity:.95}70%{transform:scale(1.15);opacity:0}100%{opacity:0}}
</style>`;

let uid = 0;

export function boilerDiagram({ highlight = [], zoom = false, mode = '', numbered = false, title = '', modes = null } = {}) {
  const on = new Set(highlight.flatMap((h) => diagramGroups[h] || [h]));
  const active = mode ? new Set(PIPES.filter((p) => p[3].includes(mode)).map((p) => p[0])) : new Set();
  const activeParts = mode ? new Set(diagramGroups[mode === 'isitma' ? 'kalorifer-devresi' : mode === 'sicak-su' ? 'sicak-su-devresi' : mode] || []) : new Set();
  const id = `bd${++uid}`;
  let vb = '0 0 400 650';
  if (zoom && on.size) {
    const boxes = [...on].map((s) => diagramParts[s]?.box).filter(Boolean);
    let x0 = Math.min(...boxes.map((b) => b[0])), y0 = Math.min(...boxes.map((b) => b[1]));
    let x1 = Math.max(...boxes.map((b) => b[0] + b[2])), y1 = Math.max(...boxes.map((b) => b[1] + b[3]));
    const pad = 34, size = Math.max(x1 - x0, y1 - y0) + pad * 2, s = Math.max(size, 150);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    vb = `${Math.round(cx - s / 2)} ${Math.round(cy - s / 2)} ${Math.round(s)} ${Math.round(s)}`;
  }
  const pipes = PIPES.map(([pid, cls, d]) => `<path class="bd-halo" d="${d}"/><path class="bd-pipe bd-pipe-${cls}${active.has(pid) ? ' is-active' : ''}" d="${d}"/>`).join('');
  const parts = Object.entries(diagramParts).map(([slug, p]) =>
    `<g class="bd-part${on.has(slug) || activeParts.has(slug) ? ' is-on' : ''}" data-part="${slug}">${p.svg}</g>`).join('');
  const rings = zoom ? '' : [...on].filter((s) => diagramParts[s] && !diagramParts[s].hidden).map((s) => {
    const [x, y, w, h] = diagramParts[s].box; return `<ellipse class="bd-ring" cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2 + 10}" ry="${h / 2 + 10}"/>`;
  }).join('');
  const nums = numbered ? numberedList().map((n, i) => {
    const [x, y, w, h] = diagramParts[n.slug].box; const cx = x + w / 2, cy = y + h / 2;
    return `<g>${c(cx, cy, 9, ' class="bd-dot"')}<text class="bd-num" x="${cx}" y="${cy + .5}">${i + 1}</text></g>`;
  }).join('') : '';
  const label = title || (on.size ? `Kombi kesit şeması: ${[...on].filter((s) => !diagramParts[s]?.hidden).map((s) => diagramParts[s]?.name).filter(Boolean).join(', ')} vurgulu` : 'Duvar tipi kombinin şematik kesit görünümü');
  return `<svg class="bd${on.size ? ' has-hl' : ''}${mode ? ' is-mode' : ''}" viewBox="${vb}" role="img" aria-labelledby="${id}" xmlns="http://www.w3.org/2000/svg"><title id="${id}">${label}</title>${STYLE}
${r(40, 50, 320, 452, 16, ' class="bd-case"')}${r(130, 124, 140, 176, 6, ' class="bd-chamber"')}
${pipes}${parts}${r(40, 500, 320, 52, 12, ' class="bd-panel" opacity=".14"')}
${labelsBottom.map(([x, t]) => `<text class="bd-lbl" x="${x}" y="${x === 170 || x === 245 ? 646 : 634}">${t}</text>`).join('')}
${rings}${nums}</svg>`;
}

// Numaralı genel görünüm için gösterilecek parçalar (lejant sırası)
export const numberedList = () => [
  'baca-sistemi', 'fan-motoru', 'hava-prosestati', 'ana-esanjor', 'bruler', 'atesleme-elektrodu', 'iyonizasyon-elektrodu', 'gaz-valfi',
  'genlesme-tanki', 'limit-termostat', 'ntc-sensoru', 'uc-yollu-vana', 'plakali-esanjor', 'akis-turbini', 'sirkulasyon-pompasi',
  'su-basinc-sensoru', 'emniyet-ventili', 'kondens-sifonu', 'elektronik-ana-kart', 'manometre', 'doldurma-muslugu', 'tesisat-filtresi',
].map((slug) => ({ slug, name: diagramParts[slug].name }));

export const hasDiagram = (slug) => Boolean(diagramGroups[slug] || diagramParts[slug]);
