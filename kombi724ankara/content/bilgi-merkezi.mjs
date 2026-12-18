import { isCC } from '../src/content/gorsel-politika.mjs';
import { aiFor } from '../src/content/ai-hedefler.mjs';
// Kombi Teknik Bilgi Merkezi içerik dizini: kategorileri ve makaleleri bir araya getirir, yolları ve şemaları üretir.
import { parts } from './kombi-parcalari.mjs';
import { faults } from './kombi-arizalari.mjs';
import { workings } from './kombi-calisma-sistemi.mjs';
import { usage } from './kombi-kullanim-rehberi.mjs';
import { radiators } from './petek-ve-tesisat.mjs';
import { maintenance } from './kombi-bakimi.mjs';
import { energy } from './enerji-verimliligi.mjs';
import { brandGuides } from './marka-rehberleri.mjs';
import { glossary } from './teknik-sozluk.mjs';
import { qa, qaGroups } from './soru-cevap.mjs';
import { brands as codeBrands } from './hata-kodlari.mjs';
import { diagramParts, diagramGroups } from '../src/templates/diagram.mjs';
import { readFileSync } from 'node:fs';

// Lisanslı görsellerin atıf bilgisi (research/tools/credits.py üretir)
const creditList = JSON.parse(readFileSync(new URL('../src/content/credits.json', import.meta.url), 'utf8'));
export const creditByImage = Object.fromEntries(creditList.map((c) => [c.file, c]));
const creditHtml = (name) => {
  const c = creditByImage[name];
  return c ? `Fotoğraf: ${c.creator.replace(/[<>&"]/g, '')} · <a href="/gorsel-kaynaklari/#${name}">${c.license}</a>` : '';
};

export const KB_ROOT = '/kombi-teknik-bilgi-merkezi/';
export const CODES_ROOT = '/kombi-hata-kodlari/';
export const CONTENT_UPDATED = '2026-12-01';

const cats = [
  { slug: 'kombi-nasil-calisir', name: 'Kombi çalışma sistemi', h1: 'Kombi nasıl çalışır?', icon: 'gear', items: workings,
    short: 'Yanma, ısıtma ve sıcak su devreleri; kontrol kartı, sensörler ve güvenlik sistemleri.',
    lead: 'Kombinin gazı nasıl yaktığını, ısıyı suya nasıl aktardığını, sıcak su ile kalorifer arasında nasıl geçiş yaptığını ve kendini nasıl koruduğunu adım adım anlatıyoruz.',
    description: 'Kombi nasıl çalışır? Yanma sistemi, ısı eşanjörü, pompa, üç yollu vana, sensörler, güvenlik sistemleri ve yoğuşmalı kombinin çalışma prensibi.',
    diagram: 'kat-calisma', diagramSpec: { mode: 'isitma' } },
  { slug: 'kombi-parcalari', name: 'Kombi parçaları', h1: 'Kombi parçaları ve görevleri', icon: 'wrench', items: parts,
    short: '30 parçanın görevi, kombideki yeri, arıza belirtileri ve ilgili hata kodları.',
    lead: 'Kombinin içindeki her parçanın ne işe yaradığını, nerede durduğunu, arızalandığında nasıl belirti verdiğini ve serviste nelerin kontrol edildiğini parça parça anlattık.',
    description: 'Kombi parçaları ne işe yarar? Eşanjör, pompa, genleşme tankı, üç yollu vana, gaz valfi, fan, sensörler ve anakart: görevleri, arıza belirtileri, hata kodları.',
    diagram: 'genel-numarali' },
  { slug: 'kombi-arizalari', name: 'Kombi arızaları', h1: 'Kombi arıza rehberi', icon: 'alert', items: faults,
    short: 'Belirtiden nedene: sıcak su yok, petek ısınmıyor, basınç düşüyor ve 27 arıza daha.',
    lead: 'Kombinizde gördüğünüz belirtiden yola çıkarak olası nedenleri, ilişkili parçaları, güvenle yapabileceğiniz kontrolleri ve servis gerektiren durumları bulun.',
    description: 'Kombi arızaları ve nedenleri: sıcak su vermiyor, petekleri ısıtmıyor, basınç düşürüyor, ateşleme yapmıyor, reset istiyor. Belirtiler, nedenler ve güvenli kontroller.',
    image: 'kombi-teknisyen-kontrol' },
  { slug: 'kombi-hata-kodlari', name: 'Kombi hata kodları', icon: 'code', external: CODES_ROOT,
    short: 'Markalara göre, üretici belgesinden doğrulanmış hata kodları ve anlamları.' },
  { slug: 'kombi-bakimi', name: 'Kombi bakımı', h1: 'Kombi bakımı rehberi', icon: 'check', items: maintenance,
    short: 'Bakımda neler yapılır, ne sıklıkla gerekir, sezon öncesi kontrol listesi.',
    lead: 'Periyodik bakımın kapsamını, sıklığını ve bakımı yapılmamış bir kombide zamanla ortaya çıkan sorunları anlatıyoruz.',
    description: 'Kombi bakımı nasıl yapılır, ne sıklıkla gerekir? Bakım kontrol listesi, yoğuşmalı kombi bakımı, kış öncesi hazırlık ve bakımın verime etkisi.',
    image: 'kombi-teknisyen-ayar' },
  { slug: 'kombi-kullanimi', name: 'Kombi kullanımı', h1: 'Kombi kullanım rehberi', icon: 'gauge', items: usage,
    short: 'Açma-kapama, yaz/kış modu, basınç ayarı, sıcaklık ve termostat kullanımı.',
    lead: 'Kombinizi günlük hayatta doğru ve ekonomik kullanmanız için ihtiyaç duyacağınız bilgileri sade Türkçe ile, adım adım anlattık.',
    description: 'Kombi nasıl kullanılır? Açma kapama, yaz kış modu, basınç kontrolü ve ayarı, sıcaklık ayarı, oda termostatı, ekonomik kullanım ve ekran sembolleri.',
    image: 'kombi-panel-ekran' },
  { slug: 'petek-ve-kalorifer-tesisati', name: 'Petek ve kalorifer tesisatı', h1: 'Petek ve kalorifer tesisatı', icon: 'radiator', items: radiators,
    short: 'Petek neden ısınmaz, hava nasıl alınır, tesisat suyu neden kirlenir, termostatik vana.',
    lead: 'Peteklerin ve kalorifer tesisatının nasıl çalıştığını, ısınma sorunlarının nedenlerini ve tesisatı verimli tutmanın yollarını anlatıyoruz.',
    description: 'Petek neden ısınmaz, alttan veya üstten soğuk kalır? Peteklerde hava, tesisat kirliliği, petek temizliği, termostatik vana ve kalorifer tesisatının çalışması.',
    image: 'petek-hava-alma' },
  { slug: 'enerji-verimliligi', name: 'Enerji verimliliği', h1: 'Kombide enerji verimliliği', icon: 'leaf', items: energy,
    short: 'Doğal gaz tüketimini azaltmanın teknik yolları; sıcaklık, termostat ve yoğuşma.',
    lead: 'Konforu düşürmeden doğal gaz tüketimini azaltmak için kombi ve tesisat tarafında yapılabilecekleri, nedenleriyle birlikte açıklıyoruz.',
    description: 'Kombi doğal gaz tüketimi nasıl azaltılır? Kazan suyu sıcaklığı, oda termostatı, termostatik vana, yoğuşmalı kombi verimi ve ısı kayıpları.',
    image: 'isinma-maliyeti' },
  { slug: 'kombi-markalari', name: 'Kombi markaları', h1: 'Kombi marka rehberleri', icon: 'tag', items: brandGuides,
    short: '15 markanın kombi grupları, kullanım ve bakım notları, hata kodu kaynakları.',
    lead: 'Ankara’da sık karşılaştığımız kombi markaları hakkında genel bilgiler, ürün grupları, bakım notları ve hata kodu kaynakları. Bu sayfalar marka temsilciliği veya yetkili servislik iddiası taşımaz.',
    description: 'Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann ve diğer kombi markaları: ürün grupları, bakım notları ve hata kodu kaynakları.' },
  { slug: 'kombi-soru-cevap', name: 'Soru-cevap', h1: 'Kombi soru-cevap', icon: 'info', items: qa, qaGroups,
    short: 'Tek soruya tek sayfa: güvenlik, sıcak su, petekler, ayarlar, kurulum ve servis.',
    lead: 'Kullanıcıların bize en sık sorduğu, kısa ama net cevap isteyen soruları tek tek yanıtladık. Her sayfa önce kısa cevabı verir, ardından nedenini ve neye dikkat etmeniz gerektiğini anlatır.',
    description: 'Kombi hakkında sık sorulan sorular: elektrik veya gaz kesilince ne olur, kombi patlar mı, sıcak su neden geç gelir, petekler ne kadar sürede ısınır?' },
  { slug: 'teknik-sozluk', name: 'Teknik sözlük', icon: 'book', glossary: true, items: [],
    short: 'By-pass’tan yoğuşmaya; kombi ve kalorifer terimlerinin sade açıklamaları.',
    lead: 'Kombi ve kalorifer tesisatıyla ilgili teknik terimlerin kısa ve anlaşılır açıklamaları. Ayrıntılı bilgi için ilgili bilgi merkezi sayfalarına bağlantı verdik.',
    description: 'Kombi teknik sözlüğü: eşanjör, by-pass, modülasyon, NTC, iyonizasyon, yoğuşma, genleşme tankı ve diğer kombi terimlerinin anlamları.' },
];

const short = (t) => t.replace(/^Kombi neden /, '').replace(/\?$/, '');
// Her hata kodunun kendi sayfası: /kombi-hata-kodlari/<marka>/<model-ailesi->kod/
const asciiTr = (s) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c');
export const normCode = (code) => asciiTr(code).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const groupShort = (t) => (t ? asciiTr(t).split(/[^a-z0-9]+/).filter((w) => w && !/^\d/.test(w)).slice(0, 2).join('-') : '');
export const codeSlug = (code, group) => (group ? groupShort(group) + '-' : '') + normCode(code);
export const codePath = (brandSlug, code, group) => `${CODES_ROOT}${brandSlug}/${codeSlug(code, group)}/`;
// Tüm doğrulanmış kodlar, sayfa yollarıyla birlikte (marka başına tek genel tablo)
export const allCodes = codeBrands.filter((x) => x.verified).flatMap((b) => {
  const g = { title: '', codes: b.codes };
  return b.codes.map((c, i) => ({ b, g, c, i, path: codePath(b.slug, c.code, ''), scope: '' }));
});
// Eski model gruplu kod adresleri → yeni genel kod adresi (301)
export const eskiKodYonlendirmeleri = [...new Map(codeBrands.flatMap((b) => (b.eskiGruplar || []).flatMap((g) => g.codes.map((c) => [codePath(b.slug, c.code, g.title), codePath(b.slug, c.code, '')])))).entries()].filter(([a, b]) => a !== b);

export const codeAnchor = (code, group) => (group ? group.toLocaleLowerCase('tr').replace(/[^a-z0-9]+/g, '-').slice(0, 14) + '-' : '') + code.toLocaleLowerCase('tr').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const all = [];
const t2p = new Map(); // terim → kendi sayfası
const byCat = {};
const articleByKey = {};
for (const c of cats) {
  c.path = c.external || `${KB_ROOT}${c.slug}/`;
  byCat[c.slug] = c;
  if (c.glossary) {
    c.terms = glossary;
    c.count = glossary.length;
    // Kendi sayfası olan terimler (tanım + açıklama) makale gibi işlenir: arama dizinine ve ilgili bağlantılara girer.
    c.items = glossary.filter((t) => t.slug).map((t) => ({
      ...t,
      cat: c.slug,
      catName: c.name,
      path: `${KB_ROOT}${c.slug}/${t.slug}/`,
      title: t.title || `${t.term} nedir?`,
      shortTitle: t.term,
      description: t.desc,
      updated: t.updated || CONTENT_UPDATED,
      service: t.service || 'kombi-ariza-tespiti',
      deep: t.link,
    }));
    for (const a of c.items) {
      if (!a.desc || !a.body) throw new Error(`Sözlük sayfası eksik (desc/body): ${a.term}`);
      t2p.set(a.term, a.path);
      articleByKey[`${c.slug}/${a.slug}`] = a;
      all.push(a);
    }
    continue;
  }
  if (c.external) { c.count = codeBrands.length; c.items = []; continue; }
  for (const a of c.items) {
    a.cat = c.slug;
    a.catName = c.name;
    a.path = `${KB_ROOT}${c.slug}/${a.slug}/`;
    a.updated ||= CONTENT_UPDATED;
    if (c.slug === 'kombi-parcalari') {
      a.title ||= `${a.name} nedir, ne işe yarar?`;
      a.shortTitle ||= a.name;
      a.wa ||= `Kombimin ${a.name.toLocaleLowerCase('tr')} parçasıyla ilgili bir sorun olabilir.`;
      a.service ||= 'kombi-tamirati';
      if (diagramGroups[a.slug] || diagramParts[a.slug]) { a.diagramSpec = { highlight: [a.slug] }; a.diagram = `parca-${a.slug}`; a.thumbDiagram = `${a.slug}-yakin`; }
    } else if (c.slug === 'kombi-arizalari') {
      a.title ||= a.q;
      a.shortTitle ||= a.q;
      a.service ||= 'kombi-tamirati';
      if (a.highlight) { a.diagramSpec = { highlight: a.highlight }; a.diagram = `ariza-${a.slug}`; }
    } else if (c.slug === 'kombi-markalari') {
      a.title ||= `${a.name} kombi rehberi`;
      a.shortTitle ||= a.name;
      a.service ||= 'kombi-bakimi';
    } else {
      a.shortTitle ||= a.title;
      if (a.highlight || a.mode) { a.diagramSpec = a.mode ? { mode: a.mode } : { highlight: a.highlight }; a.diagram ||= `${c.slug}-${a.slug}`; }
    }
    a.description ||= a.desc;
    const ai = aiFor(`kb:${c.slug}/${a.slug}`);
    if (ai) { a.image = ai.name; a.imageAlt = ai.title; a.credit = ''; }
    if (isCC(a.image)) { delete a.image; a.credit = ''; } // stok fotoğraf yerine şema veya simge
    if (a.image && !a.credit && !ai) a.credit = creditHtml(a.image);
    articleByKey[`${c.slug}/${a.slug}`] = a;
    all.push(a);
  }
  c.count = c.items.length;
  if (c.qaGroups) c.groups = c.qaGroups.map((g) => ({ title: g.title, icon: g.icon, items: c.items.filter((a) => a.group === g.id) })).filter((g) => g.items.length);
}

// Hata kodu tablolarından parça → kod eşleşmesi
export function codeRefsForPart(slug) {
  const out = [];
  for (const b of codeBrands.filter((x) => x.verified)) {
    const groups = b.groups || [{ title: '', codes: b.codes }];
    for (const g of groups) for (const c of g.codes) if (c.part === slug) out.push({ brand: b.slug, brandName: b.name, group: g.title, code: c.code, meaning: c.meaning, anchor: codeAnchor(c.code, b.groups ? g.title : ''), path: codePath(b.slug, c.code, b.groups ? g.title : '') });
  }
  return out;
}

const pick = (keys) => keys.map((k) => articleByKey[k]).filter(Boolean);

for (const c of cats) if (isCC(c.image)) delete c.image;
export const kb = {
  categories: cats,
  byCat,
  all,
  updated: CONTENT_UPDATED,
  brandGuides: Object.fromEntries(brandGuides.map((g) => [g.codeSlug || g.slug, g])),
  blogBySlug: {},
  featured: pick([
    'kombi-arizalari/kombi-basinc-dusuruyor', 'kombi-arizalari/kombi-sicak-su-vermiyor', 'kombi-arizalari/kombi-petekleri-isitmiyor', 'kombi-kullanimi/kombi-basinci-nasil-ayarlanir',
    'kombi-nasil-calisir/kombinin-temel-calisma-prensibi', 'kombi-parcalari/genlesme-tanki', 'petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir', 'enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir',
  ]),
  legend: [
    'baca-sistemi', 'fan-motoru', 'hava-prosestati', 'ana-esanjor', 'bruler', 'atesleme-elektrodu', 'iyonizasyon-elektrodu', 'gaz-valfi', 'genlesme-tanki', 'limit-termostat', 'ntc-sensoru',
    'uc-yollu-vana', 'plakali-esanjor', 'akis-turbini', 'sirkulasyon-pompasi', 'su-basinc-sensoru', 'emniyet-ventili', 'kondens-sifonu', 'elektronik-ana-kart', 'manometre', 'doldurma-muslugu', 'tesisat-filtresi',
  ].map((s) => ({ name: diagramParts[s].name, path: articleByKey[`kombi-parcalari/${s}`]?.path })),
};
export { articleByKey };
export const setBlogIndex = (posts) => { kb.blogBySlug = Object.fromEntries(posts.map((p) => [p.slug, p])); };
