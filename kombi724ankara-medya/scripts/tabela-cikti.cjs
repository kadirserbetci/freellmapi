// out/tabela/*.svg → PNG önizlemeler ve tam ölçülü vektör PDF'ler (Playwright Chromium).
// Kullanım: python3 scripts/tabela.py && node scripts/tabela-cikti.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const DIR = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '..', 'out', 'tabela');
const svgBoyut = (svg) => svg.match(/width="([\d.]+)cm" height="([\d.]+)cm"/).slice(1).map(Number);
const sayfa = (svg) => `<!doctype html><meta charset="utf-8"><style>@page{margin:0}html,body{margin:0;padding:0}svg{display:block}</style>${svg}`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.svg') && true)) {
    const svg = fs.readFileSync(path.join(DIR, f), 'utf8');
    const [wcm, hcm] = svgBoyut(svg);
    const ad = f.replace(/\.svg$/, '');
    if (ad.endsWith('-baski')) {
      // Tam ölçü: 1 SVG birimi = 1 cm; PDF sayfası taşma payı dahil gerçek boyutta.
      await p.setContent(sayfa(svg));
      await p.pdf({ path: path.join(DIR, ad + '.pdf'), width: `${wcm * 10}mm`, height: `${hcm * 10}mm`, printBackground: true, pageRanges: '1' });
    }
    // PNG: uzun kenar 3000 px (kontrol) / 2400 px (önizleme)
    const uzun = ad.endsWith('-onizleme') ? 2400 : 3000;
    const olcek = uzun / Math.max(wcm, hcm);
    const w = Math.round(wcm * olcek), h = Math.round(hcm * olcek);
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(sayfa(svg.replace(/width="[\d.]+cm" height="[\d.]+cm"/, `width="${w}" height="${h}"`)));
    await p.screenshot({ path: path.join(DIR, ad + '.png'), clip: { x: 0, y: 0, width: w, height: h } });
    console.log(ad, `${wcm}×${hcm} cm`, `${w}×${h} px`);
  }
  await b.close();
})();
