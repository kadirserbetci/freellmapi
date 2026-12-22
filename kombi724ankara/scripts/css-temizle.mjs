// Kullanılmayan stil kurallarını bulur: src/assets/css içindeki her kuralın sınıf ve kimlik adları, üretilen sayfalarda
// (dist) ve betiklerde aranır. Hiçbirinde geçmeyen kural ölüdür.
//   node src/build.mjs && node scripts/css-temizle.mjs          → rapor
//   node src/build.mjs && node scripts/css-temizle.mjs --yaz    → ölü kuralları kaynak dosyalardan siler
// Yalnızca sınıf ve kimlik adlarına bakar; etiket ve nitelik seçicilerine dokunmaz. :not() içi yok sayılır,
// :is()/:where()/:has() içinde bir ad bile kullanılıyorsa seçici kalır.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const YAZ = process.argv.includes('--yaz');
const gez = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? gez(p) : [p]; });

// Kullanılan adlar: sayfalardaki class/id ve betiklerdeki bütün sözcükler ("ad-" ile bitenler ön ek sayılır)
const adlar = new Set(), onEkler = new Set();
for (const f of gez(join(KOK, 'dist')).filter((p) => p.endsWith('.html'))) {
  const s = readFileSync(f, 'utf8');
  for (const m of s.matchAll(/\b(?:class|id)="([^"]*)"/g)) for (const a of m[1].split(/\s+/)) if (a) adlar.add(a);
}
for (const d of ['src/assets/js', 'src/js']) for (const f of gez(join(KOK, d)).filter((p) => /\.m?js$/.test(p) && !p.endsWith('uc.js'))) {
  for (const [a] of readFileSync(f, 'utf8').matchAll(/[A-Za-z_][\w-]*/g)) (a.endsWith('-') ? onEkler : adlar).add(a);
}
// Koşullu şablonlar (ör. çerez çubuğu yalnızca ölçüm kimliği girilince basılır): şablonlardaki class="…" içindeki adlar da kullanılır sayılır
for (const f of gez(join(KOK, 'src/templates'))) for (const m of readFileSync(f, 'utf8').matchAll(/class="((?:[^"$]|\$\{(?:[^{}]|\{[^{}]*\})*\}|\$)*)"/g)) {
  for (const [a] of m[1].matchAll(/[A-Za-z_][\w-]*/g)) (a.endsWith('-') ? onEkler : adlar).add(a);
}
const kullanilir = (ad) => adlar.has(ad) || [...onEkler].some((e) => e.length > 3 && ad.startsWith(e));

/** Metni düğümlere ayırır: { tur: 'yorum' | 'ifade' | 'blok', ham, bas, ic } */
function ayir(s) {
  const d = [];
  let i = 0, b = 0;
  const dizge = (k) => { let j = k + 1; while (j < s.length && s[j] !== s[k]) j += s[j] === '\\' ? 2 : 1; return j; };
  while (i < s.length) {
    if (s.startsWith('/*', i) && !s.slice(b, i).trim()) {
      const e = s.indexOf('*/', i) + 2;
      d.push({ tur: 'yorum', ham: s.slice(b, e) }); i = b = e; continue;
    }
    if (s.startsWith('/*', i)) { i = s.indexOf('*/', i) + 2; continue; }
    if (s[i] === '"' || s[i] === "'") { i = dizge(i) + 1; continue; }
    if (s[i] === '(') { let n = 1, j = i + 1; while (n && j < s.length) { if (s[j] === '"' || s[j] === "'") j = dizge(j); else if (s[j] === '(') n++; else if (s[j] === ')') n--; j++; } i = j; continue; }
    if (s[i] === ';') { d.push({ tur: 'ifade', ham: s.slice(b, i + 1) }); i = b = i + 1; continue; }
    if (s[i] === '{') {
      let n = 1, j = i + 1;
      while (n && j < s.length) {
        if (s.startsWith('/*', j)) { j = s.indexOf('*/', j) + 2; continue; }
        if (s[j] === '"' || s[j] === "'") { j = dizge(j) + 1; continue; }
        if (s[j] === '{') n++; else if (s[j] === '}') n--;
        j++;
      }
      d.push({ tur: 'blok', ham: s.slice(b, j), bas: s.slice(b, i), ic: s.slice(i + 1, j - 1) }); i = b = j; continue;
    }
    i++;
  }
  if (b < s.length) d.push({ tur: 'son', ham: s.slice(b) });
  return d;
}
/** Üst düzey virgüllerden böler (parantez içindekiler hariç) */
function bol(s) {
  const p = []; let n = 0, b = 0;
  for (let i = 0; i < s.length; i++) { if ('(['.includes(s[i])) n++; else if (')]'.includes(s[i])) n--; else if (s[i] === ',' && !n) { p.push(s.slice(b, i)); b = i + 1; } }
  return [...p, s.slice(b)];
}
const cikar = (s, ad) => { // ":ad(...)" parçalarını ayırır
  let kalan = '', icler = [], i = 0;
  while (i < s.length) {
    if (s.startsWith(`:${ad}(`, i)) { let n = 1, j = i + ad.length + 2; const b = j; while (n) { if (s[j] === '(') n++; else if (s[j] === ')') n--; j++; } icler.push(s.slice(b, j - 1)); i = j; } else kalan += s[i++];
  }
  return [kalan, icler];
};
const ad = (s) => [...s.replace(/\[[^\]]*\]/g, '').matchAll(/[.#]([A-Za-z_][\w-]*)/g)].map((m) => m[1]);
function canli(secici) {
  let [s] = cikar(secici, 'not');
  for (const f of ['is', 'where', 'has']) {
    const [k, icler] = cikar(s, f); s = k;
    if (icler.some((ic) => !bol(ic).some(canli))) return false;
  }
  return ad(s).every(kullanilir);
}

const olu = [];
function temizle(s, dosya) {
  const dugum = ayir(s), cikti = [];
  for (const n of dugum) {
    if (n.tur !== 'blok') { cikti.push(n); continue; }
    const bas = n.bas.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (/^@(media|supports|container|layer|starting-style)/.test(bas)) {
      const ic = temizle(n.ic, dosya);
      if (ic.trim()) cikti.push({ ...n, ham: `${n.bas}{${ic}}` }); else cikti.push({ tur: 'silinen' });
    } else if (bas.startsWith('@')) cikti.push(n);
    else {
      const parca = bol(bas), kalan = parca.filter((p) => canli(p.trim()));
      if (kalan.length === parca.length) cikti.push(n);
      else {
        olu.push(`${dosya}: ${parca.filter((p) => !kalan.includes(p)).map((p) => p.trim()).join(', ')}`);
        if (kalan.length) cikti.push({ ...n, ham: `${n.bas.match(/^\s*/)[0]}${kalan.map((p) => p.trim()).join(', ')} {${n.ic}}` });
        else cikti.push({ tur: 'silinen' });
      }
    }
  }
  // Altındaki kuralların hepsi silinen başlık yorumu da gider
  return cikti.filter((n, i) => {
    if (n.tur === 'silinen') return false;
    if (n.tur !== 'yorum') return true;
    let j = i + 1, silinen = 0;
    while (cikti[j] && cikti[j].tur !== 'yorum' && cikti[j].tur !== 'son') { if (cikti[j].tur !== 'silinen') return true; silinen++; j++; }
    return !silinen;
  }).map((n) => n.ham).join('');
}

let once = 0, sonra = 0;
for (const f of readdirSync(join(KOK, 'src/assets/css')).filter((n) => n.endsWith('.css'))) {
  const yol = join(KOK, 'src/assets/css', f), s = readFileSync(yol, 'utf8'), t = temizle(s, f).replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
  once += s.length; sonra += t.length;
  console.log(`${relative(KOK, yol)}: ${(s.length / 1024).toFixed(1)} KB → ${(t.length / 1024).toFixed(1)} KB`);
  if (YAZ && t !== s) writeFileSync(yol, t);
}
if (process.argv.includes('--liste')) console.log(olu.join('\n'));
console.log(`${olu.length} ölü kural; toplam ${(once / 1024).toFixed(0)} KB → ${(sonra / 1024).toFixed(0)} KB${YAZ ? ' (yazıldı)' : ' (yazılmadı; silmek için --yaz)'}`);
