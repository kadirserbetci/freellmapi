// 3D parça haritası: soluk çizilmiş kombinin üstünde parçaların yeri.
// Her parça ayrı bir saydam katmandır (yer-<parça>); taban ve bütün katmanlar aynı kameradan çizilir, üst üste birebir oturur.
// Katmanlar scripts/3d/yerler.py ile çizilir; `gorsel.py yer` onları siteye alır ve çizgilerin değeceği noktaları yerler.json dosyasına yazar.
import YER from '../assets/3d/yerler.json' with { type: 'json' };
import { esc, html } from '../lib/html.mjs';
import { img } from './components.mjs';
import { parcaGorseli } from '../content/uc-parcalar.mjs';

const OLCU = '(min-width: 1000px) 380px, (min-width: 700px) 46vw, 92vw';
const NOT = 'Temsilî çizimdir. Parçaların yeri modele göre değişir.', NOT_NO = `${NOT} Numaraya dokununca parçanın sayfası açılır.`;
export const yeriVar = (slug) => Boolean(YER[slug]);

/** Kenardaki sıra: numaralar parçanın yüksekliğinden başlar, birbirine girmeyecek kadar aralanır */
function dagit(sira, aralik) {
  let alt = -Infinity;
  for (const p of sira) { p.ny = Math.max(p.y, 5, alt + aralik); alt = p.ny; }
  let ust = 95.5;
  for (const p of [...sira].reverse()) { p.ny = Math.min(p.ny, ust); ust = p.ny - aralik; }
}

/** Parçaları kombinin soluna ve sağına böler; her yan yukarıdan aşağı sıralıdır. Biri boş kalmasın diye en az üçte biri karşı yana geçer. */
function yanlar(parcalar) {
  const hepsi = parcalar.map(({ slug, path }, i) => ({ slug, path, no: i + 1, x: YER[slug][0], y: YER[slug][1] })).sort((a, b) => a.x - b.x);
  const enaz = Math.floor((hepsi.length - 1) / 2.6), bol = Math.min(Math.max(hepsi.filter((p) => p.x < 49).length, enaz), hepsi.length - enaz);
  return [hepsi.slice(0, bol), hepsi.slice(bol)].map((yan) => yan.sort((a, b) => a.y - b.y));
}

/** Numaralar kombinin iki yanındaki boşluğa dizilir, parçaya ince bir çizgiyle bağlanır ve parçanın sayfasını açar. Birim: görselin yüzdesi.
    Aynı bağlantılar yandaki listede de durur; ekran okuyucu ve klavye listeyi kullanır (aria-hidden, tabindex -1). */
function kilavuz(parcalar, r) {
  const cizgi = [], nokta = [], numara = [], n = (v) => +v.toFixed(1);
  yanlar(parcalar).forEach((yan, sag) => {
    dagit(yan, 2 * r + 1);
    for (const p of yan) {
      const x = sag ? 100 - r - 7 : r + 7, dirsek = sag ? x - r - 3 : x + r + 3;
      cizgi.push(`M${n(x)} ${n(p.ny)}H${n(dirsek)}L${p.x} ${p.y}`);
      nokta.push(`<circle cx="${p.x}" cy="${p.y}" r="1.1"/>`);
      numara.push(`<a class="yer__n yer__n--${p.no}" href="${p.path}" tabindex="-1"><circle cx="${n(x)}" cy="${n(p.ny)}" r="${r}"/><text x="${n(x)}" y="${n(p.ny + r * 0.38)}" fill="#fff">${p.no}</text></a>`);
    }
  });
  const d = cizgi.join('');
  return `<svg class="yer__no" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-linejoin="round"><path stroke="#fff" stroke-width="1.3" d="${d}"/><path stroke="#0b2545" stroke-width=".42" d="${d}"/></g><g fill="#e03400" stroke="#fff" stroke-width=".5">${nokta.join('')}</g><g fill="#0b2545" font-size="${n(r * 1.12)}" font-weight="700" text-anchor="middle">${numara.join('')}</g></svg>`;
}

const katman = (slug, no) => img(`yer-${slug}`, '', { sizes: OLCU, cls: `yer__p${no ? ` yer__p--${no}` : ''}` });
const adlar = (parcalar) => parcalar.map((p, i) => `${i + 1} ${p.shortTitle}`).join(', ');

/** Arıza ve çalışma prensibi yazılarında: ilgili parçalar, yanındaki listeyle aynı numaralarla */
export function parcaHaritasi(parcalar) {
  const p = parcalar.filter((x) => yeriVar(x.slug));
  if (p.length === 1) return parcaYeri(p[0]);
  const sira = [...p].sort((a, b) => YER[b.slug][2] - YER[a.slug][2]); // büyük parça altta kalır
  return html`<figure class="yer"><div class="yer__ic">${img('yer-taban', `Kombide parçaların yeri: ${adlar(p)} (3D çizim)`, { sizes: OLCU })}${sira.map((x) => katman(x.slug, p.indexOf(x) + 1))}${kilavuz(p, 4.2)}</div><figcaption>${NOT_NO}</figcaption></figure>`;
}

/** Parça sayfasında: parçanın yeri ve kenarda büyütülmüş hâli */
export function parcaYeri(p) {
  const [x, y] = YER[p.slug], sag = x >= 49, sira = Math.min(4, Math.max(0, Math.round((y - 15) / 17.5))), my = 15 + sira * 17.5, mx = sag ? 86 : 14;
  return html`<figure class="yer yer--tek"><div class="yer__ic">${img('yer-taban', `${p.shortTitle} parçasının kombideki yeri (3D çizim)`, { sizes: OLCU })}${katman(p.slug)}<svg class="yer__no" viewBox="0 0 100 100" aria-hidden="true"><g fill="none"><path stroke="#fff" stroke-width="1.3" d="M${mx} ${my}L${x} ${y}"/><path stroke="#0b2545" stroke-width=".42" d="M${mx} ${my}L${x} ${y}"/></g><circle cx="${x}" cy="${y}" r="1.1" fill="#e03400" stroke="#fff" stroke-width=".5"/></svg><span class="yer__mercek yer__mercek--${sira}${sag ? ' yer__mercek--sag' : ''}">${img(parcaGorseli(p.slug), '', { sizes: '100px' })}</span></div><figcaption>${NOT}</figcaption></figure>`;
}

const suRenkleri = (modlar) => [
  ['sicak', 'Kombinin ısıttığı su'],
  ['soguk', modlar.includes('sicak-su') ? 'Geri dönen su ve soğuk şebeke suyu' : 'Peteklerden geri dönen su'],
  ...(modlar.includes('sicak-su') ? [['kullanim', 'Musluğa giden sıcak su']] : []),
];
const YOL = {
  isitma: ['Kalorifer modu', 'Kalorifer modunda su yolu: ana eşanjörde ısınan su üç yollu vanadan peteklere gider, dönüş suyu pompadan geçip eşanjöre geri döner (3D çizim)'],
  'sicak-su': ['Sıcak su modu', 'Sıcak su modunda su yolu: ana eşanjörde ısınan su üç yollu vanadan plakalı eşanjöre döner, musluğa giden şebeke suyu burada ısınır (3D çizim)'],
};
/** Çalışma düzenine göre suyun izlediği yol ve renk açıklaması */
export const suYollari = (modlar) => html`<figure class="suyolu${modlar.length > 1 ? ' suyolu--iki' : ''}"><div class="suyolu__ic">${modlar.map((m) => html`<div>${img(`yer-${m}`, YOL[m][1], { sizes: OLCU })}<p>${YOL[m][0]}</p></div>`)}</div><figcaption><ul>${suRenkleri(modlar).map(([renk, t]) => html`<li class="su su--${renk}">${t}</li>`)}</ul>${NOT}</figcaption></figure>`;

/** Bilgi merkezinin girişindeki numaralı görünüm: 22 parça tek görselde. Numaralar önce sol, sonra sağ yanda yukarıdan aşağı artar. */
export const haritaSirasi = (parcalar) => yanlar(parcalar).flat().map((y) => parcalar.find((p) => p.slug === y.slug));
export const numaraliHarita = (parcalar) => html`<figure class="yer yer--genel"><div class="yer__ic">${img('yer-genel', `Numaralı kombi parçaları: ${parcalar.map((p, i) => `${i + 1} ${p.name}`).join(', ')} (3D çizim)`, { sizes: '(min-width: 1000px) 560px, 92vw' })}${kilavuz(parcalar, 3.5)}</div><figcaption>${NOT_NO}</figcaption></figure>`;
