// İçerik takvimini üretir: content/editorial-calendar.md
// Kaynaklar: content/blog/*.md (yayındaki yazılar), bilgi merkezi dizini, aşağıdaki başlangıç ve plan listeleri.
// Kullanım: node scripts/editorial-calendar.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontMatter } from '../src/lib/markdown.mjs';
import { articleByKey } from '../content/bilgi-merkezi.mjs';
import { brands } from '../content/hata-kodlari.mjs';
import { blogCategoryBySlug } from '../content/blog-kategorileri.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const KB = '/kombi-teknik-bilgi-merkezi/';
const kb = (k) => (articleByKey[k] ? articleByKey[k].path : `${KB}${k}/`);
const kw = (t) => t.toLocaleLowerCase('tr').replace(/[?:!.,]/g, '').replace(/\s+/g, ' ').trim();
const cell = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\n/g, ' ');
const row = (cols) => `| ${cols.map(cell).join(' | ')} |`;

// ---------------------------------------------------------------- A. yayındaki blog yazıları
const dir = join(ROOT, 'content/blog');
const posts = readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
  const { data } = parseFrontMatter(readFileSync(join(dir, f), 'utf8'));
  return { slug: f.replace(/\.md$/, ''), ...data };
}).sort((a, b) => (a.date < b.date ? -1 : 1));
const intentOf = (cat) => ({ 'kombi-karsilastirmalari': 'Karar desteği', 'mevsimsel-bakim-rehberleri': 'Mevsimsel / bilgi', 'enerji-verimliligi': 'Bilgi → tasarruf', 'kombi-arizalari': 'Sorun çözme → ticari' }[cat] || 'Bilgi');

// ---------------------------------------------------------------- B. talimattaki 80 başlangıç konusu → hedef sayfa
const F = (s) => `kombi-arizalari/${s}`, PRT = (s) => `kombi-parcalari/${s}`, U = (s) => `kombi-kullanimi/${s}`, PT = (s) => `petek-ve-kalorifer-tesisati/${s}`, E = (s) => `enerji-verimliligi/${s}`;
const starter = [
  ['Kombi neden sıcak su vermez?', F('kombi-sicak-su-vermiyor')], ['Kombi neden petekleri ısıtmaz?', F('kombi-petekleri-isitmiyor')], ['Kombi neden sürekli su eksiltir?', F('kombi-su-eksiltiyor')],
  ['Kombi neden su akıtır?', F('kombi-su-akitiyor')], ['Kombi neden ses yapar?', F('kombi-ses-yapiyor')], ['Kombi neden ateşleme yapmaz?', F('kombi-atesleme-yapmiyor')],
  ['Kombi neden reset ister?', F('kombi-reset-istiyor')], ['Kombi neden sürekli kapanır?', F('kombi-surekli-kapaniyor')], ['Kombi neden basınç yükseltir?', F('kombi-basinc-yukseltiyor')],
  ['Kombi neden basınç düşürür?', F('kombi-basinc-dusuruyor')], ['Kombi neden çok yakıt tüketir?', F('kombi-fazla-gaz-yakiyor')], ['Kombi neden alev algılamaz?', F('kombi-alev-algilamiyor')],
  ['Kombi neden devreye girmez?', F('kombi-devreye-girmiyor')], ['Kombi neden aşırı ısınır?', F('kombi-asiri-isiniyor')], ['Kombi neden sıcak suyu dalgalı verir?', F('kombi-sicak-su-dalgali')],
  ['Kombi neden geç ısıtır?', F('kombi-gec-isitiyor')], ['Kombi neden petekleri eşit ısıtmaz?', F('kombi-peteklerin-tamamini-isitmiyor')], ['Kombi neden elektrik almaz?', F('kombi-elektrik-almiyor')],
  ['Kombi neden sigorta attırır?', F('kombi-sigorta-attiriyor')], ['Kombi neden pompa sesi yapar?', F('kombi-pompa-sesi')],
  ['Kombi eşanjörü ne işe yarar?', PRT('ana-esanjor')], ['Kombi pompası ne işe yarar?', PRT('sirkulasyon-pompasi')], ['Kombi üç yollu vana ne işe yarar?', PRT('uc-yollu-vana')],
  ['Kombi genleşme tankı ne işe yarar?', PRT('genlesme-tanki')], ['Kombi gaz valfi ne işe yarar?', PRT('gaz-valfi')], ['Kombi fan motoru ne işe yarar?', PRT('fan-motoru')],
  ['Kombi NTC sensörü ne işe yarar?', PRT('ntc-sensoru')], ['Kombi anakartı ne işe yarar?', PRT('elektronik-ana-kart')], ['Kombi plakalı eşanjörü ne işe yarar?', PRT('plakali-esanjor')],
  ['Kombi emniyet ventili ne işe yarar?', PRT('emniyet-ventili')], ['Kombi prosestatı ne işe yarar?', PRT('hava-prosestati')], ['Kombi ateşleme elektrodu ne işe yarar?', PRT('atesleme-elektrodu')],
  ['Kombi iyonizasyon elektrodu ne işe yarar?', PRT('iyonizasyon-elektrodu')], ['Kombi brülörü ne işe yarar?', PRT('bruler')], ['Kombi kondens sifonu ne işe yarar?', PRT('kondens-sifonu')],
  ['Kombi yaz ve kış modu nedir?', U('kombi-kis-moduna-nasil-alinir')], ['Kombi basıncı nasıl kontrol edilir?', U('kombi-basinci-nasil-kontrol-edilir')], ['Kombi ideal sıcaklık ayarı nedir?', U('kombi-sicakligi-nasil-ayarlanir')],
  ['Kombi gece kapatılmalı mı?', U('kombi-gece-kapatilmali-mi')], ['Kombi sürekli çalışmalı mı?', U('kombi-surekli-acik-kalmali-mi')], ['Kombi nasıl ekonomik kullanılır?', U('kombi-ekonomik-nasil-kullanilir')],
  ['Oda termostatı ne işe yarar?', U('oda-termostati-nasil-kullanilir')], ['Kombi bakımında hangi işlemler yapılır?', 'kombi-bakimi/kombi-bakimi-nasil-yapilir'], ['Kombi ne sıklıkla bakım görmelidir?', '/blog/kombi-bakimi-ne-siklikla-yapilmali/'],
  ['Yoğuşmalı kombi nasıl çalışır?', 'kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi'],
  ['Petek neden ısınmaz?', PT('petek-neden-isinmaz')], ['Petek temizliği neden gereklidir?', PT('petek-temizligi-nedir')], ['Petek temizliği nasıl yapılır?', '/blog/petek-temizligi-yontemleri-karsilastirma/'],
  ['Peteklerin üstü neden soğuk kalır?', PT('petek-neden-ustten-soguk-kalir')], ['Peteklerin altı neden soğuk kalır?', PT('petek-neden-alttan-soguk-kalir')], ['Kalorifer tesisatı nasıl temizlenir?', '/blog/petek-temizligi-oncesi-ve-sonrasi/'],
  ['Peteklerden hava nasıl alınır?', PT('peteklerde-hava-nasil-olusur')], ['Kalorifer filtresi ne işe yarar?', PT('kalorifer-filtresi-ne-ise-yarar')], ['Tesisat pompası neden önemlidir?', PT('kombi-pompasinin-gorevi-nedir')],
  ['Petek temizliği ne zaman yapılmalıdır?', '/blog/petek-temizligi-ne-zaman-yapilmali/'],
  ...['bosch', 'buderus', 'vaillant', 'viessmann', 'demirdokum', 'baymak', 'eca', 'ariston', 'alarko', 'warmhaus', 'airfel', 'daikin', 'ferroli', 'protherm', 'immergas'].map((b) => {
    const br = brands.find((x) => x.slug === b);
    return [`${br.name} kombi hata kodları`, `/kombi-hata-kodlari/${b}/`, br.verified ? 'Yayında (doğrulanmış kod tablosu)' : 'Yayında (kaynak doğrulaması bekleniyor; kod listesi yok)'];
  }),
  ['Kombi yakıt tüketimi nasıl azaltılır?', E('kombi-dogal-gaz-tuketimi-nasil-azaltilir')], ['Kombi bakımı neden önemlidir?', 'kombi-bakimi/bakimin-onemi'], ['Petek sıcaklığı kaç derece olmalıdır?', U('petek-sicakligi-nasil-ayarlanir')],
  ['Kombi sıcak su ayarı nasıl yapılır?', U('kombi-sicak-su-ayari-nasil-yapilir')], ['Oda termostatı yakıt tüketimini nasıl etkiler?', E('oda-termostati-tuketimi-nasil-etkiler')], ['Yoğuşmalı kombi verimliliği nasıl çalışır?', E('yogusmali-kombi-verimi-nasil-artirilir')],
  ['Kalorifer tesisatında ısı kaybı neden oluşur?', E('isi-kayiplari-nereden-olur')], ['Kombinin düşük verimle çalışmasının nedenleri', E('kombinin-dusuk-verimle-calismasinin-nedenleri')], ['Kombi kış hazırlığı nasıl yapılır?', '/blog/kis-oncesi-kombi-bakimi/'],
  ['Kombi yaz hazırlığı nasıl yapılır?', '/blog/yaz-aylarinda-kombi/'],
];

// ---------------------------------------------------------------- C. planlanan yeni blog konuları
const planned = [
  ['Kombi değişiminde süreç: sökümden devreye almaya', 'kombi değişimi süreci', 'Karar / ticari', 'kombi-karsilastirmalari', 'kombi-teknik-kontrol', 'Yüksek', '2027-01'],
  ['Elektrik kesintisinden sonra kombi neden çalışmaz?', 'elektrik kesintisi sonrası kombi', 'Sorun çözme', 'kombi-arizalari', 'kombi-anakart-tamiri', 'Yüksek', '2027-01'],
  ['Doğal gaz kesintisinden sonra kombiyi yeniden çalıştırma', 'gaz kesintisi sonrası kombi', 'Sorun çözme', 'kombi-arizalari', 'kombi-tamirati', 'Yüksek', '2027-01'],
  ['Ön ödemeli sayaç, kredi bitimi ve kombi kilitlenmesi', 'kartlı sayaç kombi çalışmıyor', 'Sorun çözme', 'kombi-arizalari', 'kombi-tamirati', 'Orta', '2027-01'],
  ['Kiracılar için kombi rehberi: bakım ve arızada genel sorumluluklar', 'kiracı kombi bakımı kim yaptırır', 'Bilgi', 'kombi-bakimi', 'kombi-bakimi', 'Orta', '2027-02'],
  ['Ev alırken veya kiralarken kombi kontrol listesi', 'ev kiralarken kombi kontrolü', 'Karar', 'kombi-kullanimi', 'kombi-teknik-kontrol', 'Orta', '2027-02'],
  ['Taşınırken kombi: söküm, taşıma ve yeni evde kurulum', 'kombi taşıma', 'Karar / ticari', 'kalorifer-tesisati', 'kombi-teknik-kontrol', 'Düşük', '2027-03'],
  ['Kombi ile şofben karşılaştırması: sıcak su ihtiyacına göre seçim', 'kombi mi şofben mi', 'Karar desteği', 'kombi-karsilastirmalari', 'kombi-teknik-kontrol', 'Orta', '2027-03'],
  ['Yerden ısıtma ve kombi uyumu', 'yerden ısıtma kombi', 'Bilgi / karar', 'kalorifer-tesisati', 'kalorifer-tesisati', 'Orta', '2027-03'],
  ['Hidrolik denge (balans) nedir, neden yapılır?', 'kalorifer balans ayarı', 'Bilgi → ticari', 'kalorifer-tesisati', 'kalorifer-tesisati', 'Yüksek', '2027-02'],
  ['Manyetik filtre takmak değer mi? Karar rehberi', 'manyetik filtre kombi', 'Karar desteği', 'kombi-karsilastirmalari', 'petek-temizligi', 'Orta', '2027-04'],
  ['Kalorifer tesisatına antifriz eklemek doğru mu?', 'kalorifer antifriz', 'Bilgi', 'kalorifer-tesisati', 'kalorifer-tesisati', 'Düşük', '2027-10'],
  ['Kombi ve kaçak akım rölesi: elektrik tesisatıyla ilişki', 'kombi kaçak akım rölesi attırıyor', 'Sorun çözme', 'teknik-bilgiler', 'kombi-anakart-tamiri', 'Orta', '2027-02'],
  ['Kombinin bulunduğu yer: dolap, balkon ve servis erişimi', 'kombi dolabı', 'Bilgi', 'teknik-bilgiler', 'kombi-teknik-kontrol', 'Orta', '2027-04'],
  ['Banyoda havlupan ve kombi: banyo ısıtması', 'havlupan kombi', 'Bilgi', 'kalorifer-tesisati', 'kalorifer-tesisati', 'Düşük', '2027-10'],
  ['Petek boyamak verimi düşürür mü?', 'petek boyama', 'Bilgi', 'enerji-verimliligi', 'petek-temizligi', 'Düşük', '2027-06'],
  ['Petek arkasına yalıtım levhası işe yarar mı?', 'petek arkası yalıtım', 'Bilgi / tasarruf', 'enerji-verimliligi', 'kalorifer-tesisati', 'Orta', '2027-10'],
  ['Akıllı ev ve kombi: uzaktan kontrol seçenekleri', 'akıllı kombi kontrol', 'Karar', 'kombi-kullanimi', 'kombi-teknik-kontrol', 'Düşük', '2027-05'],
  ['Kombi ve çocuk güvenliği: sıcak su ve yüzey sıcaklığı', 'kombi çocuk güvenliği', 'Bilgi', 'kombi-kullanimi', 'kombi-bakimi', 'Orta', '2027-05'],
  ['Baca gazı analizi raporu nasıl okunur?', 'baca gazı analiz raporu', 'Bilgi', 'kombi-bakimi', 'kombi-bakimi', 'Orta', '2027-09'],
  ['Kombi bakımı için yıllık plan: garanti sonrası takvim', 'kombi bakım planı', 'Bilgi → ticari', 'mevsimsel-bakim-rehberleri', 'kombi-bakimi', 'Yüksek', '2027-08'],
  ['Sonbahar ilk soğuklar: kombiyi ilk çalıştırma rehberi', 'kombiyi ilk çalıştırma', 'Mevsimsel', 'mevsimsel-bakim-rehberleri', 'kombi-bakimi', 'Yüksek', '2027-09'],
  ['Bahar geçişi: kombiyi yaz moduna alma zamanı', 'kombi yaz moduna ne zaman alınır', 'Mevsimsel', 'mevsimsel-bakim-rehberleri', 'kombi-bakimi', 'Orta', '2027-04'],
  ['Yazlık ve az kullanılan evlerde kombi', 'yazlık evde kombi', 'Bilgi', 'kombi-kullanimi', 'kombi-bakimi', 'Düşük', '2027-06'],
  ['Kombi parçası temin süresi neden uzayabilir?', 'kombi parça temini', 'Bilgi', 'kombi-parcalari', 'parca-degisimi', 'Düşük', '2027-03'],
  ['Kombi kireçlenmesi: sıcak su devresinde kireci yavaşlatmanın yolları', 'kombi kireçlenmesi', 'Bilgi', 'teknik-bilgiler', 'kombi-bakimi', 'Orta', '2027-05'],
  ['Kombi kaç kW olmalı? Daire tiplerine göre örnek senaryolar', 'kombi kaç kw olmalı', 'Karar desteği', 'kombi-karsilastirmalari', 'kombi-teknik-kontrol', 'Yüksek', '2027-08'],
  ['Deprem ve afet sonrası kombi ve gaz güvenliği kontrolleri', 'deprem sonrası kombi', 'Güvenlik', 'teknik-bilgiler', 'kombi-teknik-kontrol', 'Orta', '2027-04'],
  ['Yoğuşmalı kombilerin emisyon ve hava kalitesi açısından farkı', 'yoğuşmalı kombi emisyon', 'Bilgi', 'enerji-verimliligi', 'kombi-bakimi', 'Düşük', '2027-07'],
  ['Kombi garantisi bittiğinde ne yapmalı?', 'kombi garantisi bitti', 'Karar', 'kombi-markalari', 'kombi-bakimi', 'Orta', '2027-06'],
  ['Yeni binada ilk kış: tesisat yıkama ve ilk hava alma', 'yeni bina kalorifer ilk kış', 'Mevsimsel', 'kalorifer-tesisati', 'petek-temizligi', 'Orta', '2027-10'],
  ['Kombi ve evcil hayvanlar: güvenlik ve tüy/toz etkisi', 'kombi evcil hayvan', 'Bilgi', 'kombi-kullanimi', 'kombi-bakimi', 'Düşük', '2027-07'],
  ['Ankara’da ilçelere göre konut tipleri ve ısınma ihtiyacı (saha gözlemleri)', 'ankara konut ısınma', 'Yerel', 'enerji-verimliligi', 'kombi-teknik-kontrol', 'Orta', '2027-11'],
];

const lines = [];
lines.push('# İçerik takvimi ve yayın stratejisi', '');
lines.push(`Son güncelleme: 2026-12-01 · Bu dosya \`node scripts/editorial-calendar.mjs\` ile üretilir. Toplam konu: **${posts.length + starter.length + planned.length}** (yayında blog ${posts.length} · başlangıç listesi ${starter.length} · plan ${planned.length}).`, '');
lines.push('## Yayın ilkeleri', '');
lines.push(
  '1. **Yamyamlık (cannibalization) önleme:** “Kombi neden …?”, “… ne işe yarar?”, “… nasıl yapılır?” biçimindeki tek cevaplı sorular **Teknik Bilgi Merkezi**’nde yayımlanır. Blog; rehber, karşılaştırma, karar desteği, mevsimsel kontrol listesi ve Ankara’ya özgü yazılar içindir.',
  '2. **Her içeriğin tek bir hedef anahtar kelimesi ve tek bir hedef sayfası vardır.** Aynı anahtar kelime için ikinci sayfa açılmaz; mevcut sayfa güncellenir.',
  '3. **Bağlantı ağı:** Her blog yazısı en az bir hizmet sayfasına ve en az iki bilgi merkezi sayfasına bağlanır; bilgi merkezi arıza sayfaları ilgili blog yazılarına geri bağlantı verir.',
  '4. **Doğruluk:** Teknik iddialar üretici belgelerine dayanır; kaynak her yazının “Kaynakça” bölümünde yer alır. Hata kodu yalnızca üretici belgesinden doğrulanarak yayımlanır.',
  '5. **Güvenlik:** Gaz, elektrik, baca, yanma odası ve kart müdahalesi kullanıcıya önerilmez.',
  '6. **Güncelleme:** Mevsimsel yazılar her yıl sezon öncesi, hata kodu sayfaları yeni kılavuz bulundukça, fiyat/mevzuat içeren yazılar yılda bir gözden geçirilir.',
  '7. **Ölçüm:** Search Console bağlandıktan sonra gösterim/tıklama verisiyle öncelikler yeniden sıralanır. Arama hacmi verisi olmadığından bu takvimde hacim rakamı verilmemiştir.',
  ''
);
lines.push('## A. Yayındaki blog yazıları', '');
lines.push(row(['#', 'Konu', 'Hedef anahtar kelime', 'Arama amacı', 'Hedef sayfa', 'Kategori', 'İlgili hizmet', 'Bağlantılı içerikler', 'Kaynak', 'Öncelik', 'Güncelleme ihtiyacı']));
lines.push(row(Array(11).fill('---')));
posts.forEach((p, i) => {
  const kbList = (p.kb || '').split(',').map((s) => s.trim()).filter(Boolean).map((k) => kb(k).replace(KB, 'BM:/'));
  const related = (p.related || '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => `/blog/${s}/`);
  const src = (p.sources || '').split(';').map((s) => s.split('|')[0].trim()).filter(Boolean).slice(0, 2).join('; ') || 'Bilgi merkezi sayfaları';
  const season = p.category === 'mevsimsel-bakim-rehberleri' ? 'Her yıl sezon öncesi' : /fatura|garanti/.test(p.slug) ? 'Yılda bir (mevzuat/tarife)' : 'Yılda bir gözden geçirme';
  lines.push(row([i + 1, p.title, kw(p.title).slice(0, 60), intentOf(p.category), `/blog/${p.slug}/`, blogCategoryBySlug[p.category]?.name, (p.services || '').split(',')[0]?.trim(), [...kbList, ...related].join(', '), src, p.featured === 'true' ? 'Yüksek (öne çıkan)' : 'Yayında', season]));
});
lines.push('', 'BM: Teknik Bilgi Merkezi (`/kombi-teknik-bilgi-merkezi/…`).', '');
lines.push('## B. Talimattaki başlangıç konuları ve hedef sayfaları', '');
lines.push('Bu konuların çoğu tek cevaplı soru olduğu için bilgi merkezinde yayımlandı; blogda aynı konu için ayrı yazı açılmaz.', '');
lines.push(row(['#', 'Konu', 'Hedef anahtar kelime', 'Arama amacı', 'Hedef sayfa', 'Durum', 'Güncelleme ihtiyacı']));
lines.push(row(Array(7).fill('---')));
starter.forEach(([t, target, status], i) => {
  const path = target.startsWith('/') ? target : kb(target);
  const exists = target.startsWith('/') || Boolean(articleByKey[target]);
  const intent = /hata kodları/.test(t) ? 'Bilgi (arızalı cihaz, yüksek niyet)' : /neden/.test(t) ? 'Sorun çözme → ticari' : 'Bilgi';
  lines.push(row([i + 1, t, kw(t), intent, path, status || (exists ? 'Yayında' : 'EKSİK'), /hata kodları/.test(t) ? 'Yeni kılavuz bulundukça' : 'Yılda bir']));
});
lines.push('');
lines.push('## C. Planlanan yeni blog konuları (2027)', '');
lines.push(row(['#', 'Konu', 'Hedef anahtar kelime', 'Arama amacı', 'Önerilen adres', 'Kategori', 'İlgili hizmet', 'Kaynak', 'Öncelik', 'Planlanan ay']));
lines.push(row(Array(10).fill('---')));
planned.forEach(([t, k, intent, cat, svc, pr, month], i) => {
  const slug = k.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  lines.push(row([i + 1, t, k, intent, `/blog/${slug}/`, blogCategoryBySlug[cat]?.name, svc, 'Üretici kılavuzları + saha deneyimi', pr, month]));
});
lines.push('', '## Yayın ritmi', '', '- Isıtma sezonu (Ekim–Mart): ayda 3–4 yazı; mevsimsel ve arıza odaklı konular önce.', '- Sezon dışı (Nisan–Eylül): ayda 2 yazı; karşılaştırma, tesisat ve karar destek yazıları; bakım ve petek temizliği hatırlatmaları.', '- Her yeni yazıdan sonra: ilgili bilgi merkezi sayfalarına geri bağlantı, sitemap güncellemesi (otomatik), Search Console’da dizine ekleme isteği.', '');
const missing = starter.filter(([, t]) => !t.startsWith('/') && !articleByKey[t]);
if (missing.length) { console.error('Eksik hedef:', missing); process.exit(1); }
writeFileSync(join(ROOT, 'content/editorial-calendar.md'), lines.join('\n') + '\n');
console.log(`content/editorial-calendar.md yazıldı: ${posts.length + starter.length + planned.length} konu`);
