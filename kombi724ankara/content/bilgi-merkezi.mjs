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
import { readFileSync } from 'node:fs';

// Lisanslı görsellerin atıf bilgisi (research/tools/credits.py üretir)
const creditList = JSON.parse(readFileSync(new URL('../src/content/credits.json', import.meta.url), 'utf8'));
export const creditByImage = Object.fromEntries(creditList.map((c) => [c.file, c]));
const creditHtml = (name) => {
  const c = creditByImage[name];
  return c ? `Fotoğraf: ${c.creator.replace(/[<>&"]/g, '')} · <a href="/gorsel-kaynaklari/#${name}">${c.license}</a>` : '';
};

export const KB_ROOT = '/kombi-teknik-bilgi-merkezi/';
export const CONTENT_UPDATED = '2026-12-01';

const cats = [
  { slug: 'kombi-nasil-calisir', name: 'Kombi çalışma sistemi', h1: 'Kombi nasıl çalışır?', icon: 'gear', items: workings,
    short: 'Yanma, ısıtma ve sıcak su devreleri; kontrol kartı, sensörler ve güvenlik sistemleri.',
    lead: 'Kombinin gazı nasıl yaktığını, ısıyı suya nasıl aktardığını, sıcak su ile kalorifer arasında nasıl geçiş yaptığını ve kendini nasıl koruduğunu adım adım anlatıyoruz.',
    description: 'Kombi nasıl çalışır? Yanma sistemi, ısı eşanjörü, pompa, üç yollu vana, sensörler, güvenlik sistemleri ve yoğuşmalı kombinin çalışma prensibi.' },
  { slug: 'kombi-parcalari', name: 'Kombi parçaları', h1: 'Kombi parçaları ve görevleri', icon: 'wrench', items: parts,
    short: '30 parçanın görevi, kombideki yeri ve arıza belirtileri.',
    lead: 'Kombinin içindeki her parçanın ne işe yaradığını, nerede durduğunu, arızalandığında nasıl belirti verdiğini ve serviste nelerin kontrol edildiğini parça parça anlattık.',
    description: 'Kombi parçaları ne işe yarar? Eşanjör, pompa, genleşme tankı, üç yollu vana, gaz valfi, fan, sensörler ve anakart: görevleri ve arıza belirtileri.' },
  { slug: 'kombi-arizalari', name: 'Kombi arızaları', h1: 'Kombi arıza rehberi', icon: 'alert', items: faults,
    short: 'Belirtiden nedene: sıcak su yok, petek ısınmıyor, basınç düşüyor ve diğer arızalar.',
    lead: 'Kombinizde gördüğünüz belirtiden yola çıkarak olası nedenleri, ilişkili parçaları, güvenle yapabileceğiniz kontrolleri ve servis gerektiren durumları bulun.',
    description: 'Kombi arızaları ve nedenleri: sıcak su vermiyor, petekleri ısıtmıyor, basınç düşürüyor, ateşleme yapmıyor, reset istiyor. Belirtiler, nedenler ve güvenli kontroller.',
    image: 'kombi-teknisyen-kontrol' },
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
    short: '12 markanın kombi grupları, kullanım ve bakım notları.',
    lead: 'Ankara’da sık karşılaştığımız kombi markaları hakkında genel bilgiler, ürün grupları ve bakım notları. Bu sayfalar marka temsilciliği veya yetkili servislik iddiası taşımaz.',
    description: 'Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann ve diğer kombi markaları: ürün grupları ve bakım notları.' },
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
const all = [];
const t2p = new Map(); // terim → kendi sayfası
const byCat = {};
const articleByKey = {};
for (const c of cats) {
  c.path = `${KB_ROOT}${c.slug}/`;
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
    } else if (c.slug === 'kombi-arizalari') {
      a.title ||= a.q;
      a.shortTitle ||= a.q;
      a.service ||= 'kombi-tamirati';
    } else if (c.slug === 'kombi-markalari') {
      a.title ||= `${a.name} kombi rehberi`;
      a.shortTitle ||= a.name;
      a.service ||= 'kombi-bakimi';
    } else {
      a.shortTitle ||= a.title;
    }
    a.description ||= a.desc;
    const ai = aiFor(`kb:${c.slug}/${a.slug}`);
    if (ai) { a.image = ai.name; a.imageAlt = ai.title; a.credit = ''; }
    if (isCC(a.image)) { delete a.image; a.credit = ''; } // stok fotoğraf yerine 3D çizim
    if (a.image && !a.credit && !ai) a.credit = creditHtml(a.image);
    articleByKey[`${c.slug}/${a.slug}`] = a;
    all.push(a);
  }
  c.count = c.items.length;
  if (c.qaGroups) c.groups = c.qaGroups.map((g) => ({ title: g.title, icon: g.icon, items: c.items.filter((a) => a.group === g.id) })).filter((g) => g.items.length);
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
  // Numaralı parça haritası (yer-genel görseli); sıra scripts/3d/gorsel.py `GENEL` listesiyle aynıdır
  legend: [
    ['baca-sistemi', 'Baca (atık gaz / taze hava)'], ['fan-motoru', 'Fan motoru'], ['hava-prosestati', 'Hava prosestatı'], ['ana-esanjor', 'Ana eşanjör'], ['bruler', 'Brülör'],
    ['atesleme-elektrodu', 'Ateşleme elektrodu'], ['iyonizasyon-elektrodu', 'İyonizasyon (alev algılama) elektrodu'], ['gaz-valfi', 'Gaz valfi'], ['genlesme-tanki', 'Genleşme tankı'],
    ['limit-termostat', 'Limit (aşırı ısı) termostatı'], ['ntc-sensoru', 'NTC sıcaklık sensörü'], ['uc-yollu-vana', 'Üç yollu vana'], ['plakali-esanjor', 'Plakalı (sıcak su) eşanjörü'],
    ['akis-turbini', 'Akış türbini'], ['sirkulasyon-pompasi', 'Sirkülasyon pompası'], ['su-basinc-sensoru', 'Su basınç sensörü'], ['emniyet-ventili', 'Emniyet ventili'], ['kondens-sifonu', 'Kondens sifonu'],
    ['elektronik-ana-kart', 'Elektronik ana kart'], ['manometre', 'Manometre (basınç göstergesi)'], ['doldurma-muslugu', 'Doldurma musluğu'], ['tesisat-filtresi', 'Tesisat (kalorifer) filtresi'],
  ].map(([slug, name]) => ({ slug, name, path: articleByKey[`kombi-parcalari/${slug}`]?.path })),
};
export { articleByKey };
export const setBlogIndex = (posts) => { kb.blogBySlug = Object.fromEntries(posts.map((p) => [p.slug, p])); };
