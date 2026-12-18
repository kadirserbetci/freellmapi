// Kullanım: node build.js <icerik.html> <cikti.pdf> "<alt bilgi etiketi>"
// İçerikteki <h2 data-toc="1" id="..."> ve <h3 data-toc="2" id="..."> başlıklarından
// tıklanabilir içindekiler üretir; iki geçişte sayfa numaralarını doldurur.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const [, , girdi, cikti, etiket = ''] = process.argv;
const KOMPAKT = process.env.KOMPAKT === '1';
const css = fs.readFileSync(path.join(__dirname, 'stil.css'), 'utf8')
  + (KOMPAKT ? fs.readFileSync(path.join(__dirname, 'stil-kompakt.css'), 'utf8') : '');
const govde = fs.readFileSync(girdi, 'utf8');

const SEVIYE = process.env.TOC_SEVIYE || '1';
const basliklar = [...govde.matchAll(/<h([23])[^>]*data-toc="(\d)"[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)]
  .map(m => ({ seviye: m[2], id: m[3], metin: m[4].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() }))
  .filter(b => b.seviye <= SEVIYE);
const SON_ISARET = 'Başlığa dokunarak ilgili sayfaya gidebilirsin.';

function tocHtml(sayfalar) {
  return basliklar.map((b, i) =>
    `<a class="d${b.seviye}" href="#${b.id}"><span class="bas">${b.metin}</span><span class="no">${sayfalar ? sayfalar[i] : '00'}</span></a>`
  ).join('\n');
}

function sayfaHtml(sayfalar) {
  let g = govde.replace(/<nav class="icindekiler"[^>]*>[\s\S]*?<\/nav>/,
    `<nav class="icindekiler">${tocHtml(sayfalar)}</nav><p class="kucuk">${SON_ISARET}</p>`);
  if (KOMPAKT) {
    const k = g.indexOf('</section>', g.indexOf('class="icindekiler"')) + '</section>'.length;
    g = g.slice(0, k) + '<div class="govde-sutun">' + g.slice(k) + '</div>';
  }
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>${css}</style></head><body>${g}</body></html>`;
}

const altBilgi = `<div style="width:100%;font-family:Inter,DejaVu Sans,sans-serif;font-size:7.5pt;color:#5a6478;padding:0 ${KOMPAKT ? 8 : 15}mm;display:flex;justify-content:space-between;">
  <span>${etiket}</span><span>Sayfa <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

async function yaz(page, html, dosya) {
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: dosya, format: 'A4', printBackground: true, displayHeaderFooter: true,
    headerTemplate: '<div></div>', footerTemplate: altBilgi, outline: true, tagged: true,
    margin: KOMPAKT ? { top: '9mm', bottom: '11mm', left: '8mm', right: '8mm' } : { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' } });
}

function normal(s) { return s.replace(/\s+/g, ' ').toLocaleLowerCase('tr'); }

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await yaz(page, sayfaHtml(null), cikti);
  // Sayfa numaralarını bul
  const n = parseInt(execFileSync('pdfinfo', [cikti]).toString().match(/Pages:\s+(\d+)/)[1], 10);
  const metinler = [];
  for (let i = 1; i <= n; i++) metinler.push(normal(execFileSync('pdftotext', ['-f', String(i), '-l', String(i), cikti, '-']).toString()));
  // İçindekiler sayfalarını atla: son işaretin bulunduğu sayfadan sonra ara
  const isaret = metinler.findIndex(t => t.includes(normal(SON_ISARET)));
  let bas = 0;
  if (isaret >= 0) { const m = normal(SON_ISARET); metinler[isaret] = metinler[isaret].slice(metinler[isaret].indexOf(m) + m.length); bas = isaret; }
  const sayfalar = [];
  let imlec = bas;
  for (const b of basliklar) {
    const aranan = normal(b.metin);
    let bulundu = -1;
    for (let i = imlec; i < n; i++) if (metinler[i].includes(aranan)) { bulundu = i; break; }
    if (bulundu < 0) { console.warn('Bulunamadı:', b.metin); sayfalar.push('?'); continue; }
    sayfalar.push(bulundu + 1); imlec = bulundu;
  }
  await yaz(page, sayfaHtml(sayfalar), cikti);
  await browser.close();
  console.log('Tamam:', cikti, n, 'sayfa');
  basliklar.forEach((b, i) => console.log(String(sayfalar[i]).padStart(3), b.metin));
})();
