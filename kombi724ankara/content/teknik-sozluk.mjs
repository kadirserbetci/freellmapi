// Kombi teknik sözlüğü. Terimler Türkçe alfabetik sırayla gösterilir.
// Kendi sayfası olan terimlerin metni sozluk-sayfalari.mjs dosyasındadır; burada listeyle birleştirilir.
import { termPages } from './sozluk-sayfalari.mjs';
const K = '/kombi-teknik-bilgi-merkezi/';
const P = (s) => `${K}kombi-parcalari/${s}/`;

const terms = [
  { term: 'Akış türbini', def: 'Sıcak su musluğu açıldığında suyun akışıyla dönen ve kombiye sıcak su talebini bildiren küçük pervane.', link: P('akis-turbini') },
  { term: 'Alev algılama', def: 'Brülörde alevin varlığının sürekli denetlenmesi. Alev doğrulanamazsa gaz saniyeler içinde kesilir.', link: P('alev-algilama-sistemi') },
  { term: 'Ana eşanjör', en: 'primary heat exchanger', def: 'Yanma ısısını kalorifer suyuna aktaran ana ısı değiştirici.', link: P('ana-esanjor') },
  { term: 'Anakart', def: 'Kombinin bütün çalışmasını yöneten elektronik kontrol kartı.', link: P('elektronik-ana-kart') },
  { term: 'Ateşleme elektrodu', def: 'Brülör üzerinde kıvılcım oluşturarak gazı tutuşturan elektrot.', link: P('atesleme-elektrodu') },
  { term: 'Atık gaz', def: 'Yanma sonucu oluşan ve bacadan dışarı atılan gazlar; başlıca karbondioksit, su buharı ve azottan oluşur.', link: `${K}kombi-nasil-calisir/kombinin-baca-ve-atik-gaz-sistemi/` },
  { term: 'Bar', def: 'Basınç birimi. Kombi manometreleri tesisat basıncını bar cinsinden gösterir; soğuk tesisatta genellikle 1–1,5 bar önerilir.', link: `${K}kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali/` },
  { term: 'Baca gazı analizi', def: 'Atık gazdaki CO, CO₂/O₂ ve sıcaklığın ölçülerek yanma kalitesinin değerlendirilmesi.', link: `${K}kombi-bakimi/baca-gazi-analizi-nedir/` },
  { term: 'Balans ayarı', def: 'Her peteğe yeterli suyun gitmesi için dönüş vanalarının kademeli ayarlanması; tesisat dengelemesi.', link: `${K}petek-ve-kalorifer-tesisati/petek-neden-yarim-isinir/` },
  { term: 'Brülör', en: 'burner', def: 'Gaz ile havanın karışıp kontrollü bir alevle yandığı bölüm.', link: P('bruler') },
  { term: 'By-pass', def: 'Petek vanalarının çoğu kapalıyken bile kombinin içinden su geçmesini sağlayan kısa devre hattı; eşanjörü ve pompayı korur.', link: `${K}kombi-nasil-calisir/sirkulasyon-sisteminin-gorevi/` },
  { term: 'Çamur (magnetit)', def: 'Tesisattaki korozyonla oluşan siyah demir oksit birikintisi; peteklerin altında toplanır.', link: `${K}petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir/` },
  { term: 'Debi', def: 'Birim zamanda akan su miktarı (ör. litre/dakika). Sıcak su kapasitesi ve tesisat dolaşımı debiyle ifade edilir.', link: P('debi-sensoru') },
  { term: 'Debi sensörü', def: 'Akış türbininin dönüşünü algılayarak sıcak su debisini karta bildiren sensör.', link: P('debi-sensoru') },
  { term: 'Dış hava kompanzasyonu', def: 'Kombinin dış sıcaklığa göre kazan suyu sıcaklığını otomatik ayarlaması.', link: `${K}enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi/` },
  { term: 'Doldurma musluğu', def: 'Şebeke suyunu tesisata ekleyerek basıncı yükseltmeye yarayan musluk.', link: P('doldurma-muslugu') },
  { term: 'Donma koruması', def: 'Kombi içindeki su çok soğuduğunda pompayı ve gerekirse brülörü kısa süre çalıştıran koruma.', link: `${K}kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur/` },
  { term: 'Dönüş hattı', def: 'Peteklerde soğuyan suyun kombiye geri döndüğü boru hattı.', link: `${K}petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir/` },
  { term: 'Emniyet ventili', def: 'Tesisat basıncı yaklaşık 3 bara ulaşınca su tahliye eden güvenlik ventili.', link: P('emniyet-ventili') },
  { term: 'Eşanjör', def: 'İki akışkanı karıştırmadan aralarında ısı aktaran ısı değiştirici.', link: `${K}kombi-nasil-calisir/isi-esanjorunun-calisma-prensibi/` },
  { term: 'Fan motoru', def: 'Yanma havasını sağlayan ve atık gazı bacadan atan fan.', link: P('fan-motoru') },
  { term: 'Gaz valfi', def: 'Brülöre giden gazı açan, kapatan ve miktarını ayarlayan güvenlik ve kontrol elemanı.', link: P('gaz-valfi') },
  { term: 'Genleşme tankı', def: 'Isınan suyun genleşmesini membranlı yapısıyla karşılayan basınç dengeleme tankı.', link: P('genlesme-tanki') },
  { term: 'Gidiş hattı', def: 'Kombide ısınan suyun peteklere gittiği boru hattı.', link: `${K}petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir/` },
  { term: 'Gizli ısı', def: 'Su buharının yoğuşurken açığa çıkardığı ısı; yoğuşmalı kombiler bu ısıyı geri kazanır.', link: `${K}kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi/` },
  { term: 'Hava prosestatı', def: 'Fanın yeterli hava akışı sağladığını doğrulayan fark basınç şalteri.', link: P('hava-prosestati') },
  { term: 'Hermetik kombi', def: 'Yanma odası yaşam alanından ayrılmış, yanma havasını bacadan dışarıdan alan kombi.', link: `${K}kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi/` },
  { term: 'Histerezis', def: 'Kombinin ayar sıcaklığına ulaşıp söndükten sonra yeniden yanmak için beklediği sıcaklık aralığı; sık açma-kapamayı önler.', link: `${K}kombi-nasil-calisir/kombi-sicakligi-nasil-kontrol-eder/` },
  { term: 'İnhibitör', def: 'Tesisat suyuna eklenerek korozyonu ve tortu oluşumunu yavaşlatan koruyucu kimyasal.', link: `${K}petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir/` },
  { term: 'Isıtma eğrisi', def: 'Dış sıcaklık ile kazan suyu sıcaklığı arasındaki ayarlanabilir ilişki.', link: `${K}enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi/` },
  { term: 'İyonizasyon elektrodu', def: 'Alevin elektriği hafifçe iletmesinden yararlanarak alevin varlığını algılayan elektrot.', link: P('iyonizasyon-elektrodu') },
  { term: 'Kalorifer devresi', def: 'Kombi ile petekler arasında dolaşan kapalı su devresi.', link: `${K}kombi-nasil-calisir/kombinin-kalorifer-modunda-calismasi/` },
  { term: 'Karbon monoksit (CO)', def: 'Eksik yanmada oluşan renksiz, kokusuz ve zehirli gaz. Gazlı cihaz bulunan evlerde CO dedektörü önerilir.', link: `${K}kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi/` },
  { term: 'Kavitasyon', def: 'Pompanın emiş tarafında basınç düşük olduğunda buhar kabarcıklarının oluşup sönmesi; ses ve aşınma yapar.', link: `${K}petek-ve-kalorifer-tesisati/tesisattaki-su-basinci-neden-onemlidir/` },
  { term: 'Kilitlenme (lockout)', def: 'Ciddi bir güvenlik durumunda kombinin kendiliğinden yeniden başlamayıp reset beklemesi.', link: `${K}kombi-arizalari/kombi-reset-istiyor/` },
  { term: 'Koaksiyel baca', def: 'İç borusundan atık gazın atıldığı, dış halkasından taze havanın alındığı iç içe baca.', link: P('baca-sistemi') },
  { term: 'Kolektör', def: 'Tesisat suyunu peteklere dağıtan ve dönüşleri toplayan dağıtım parçası.', link: `${K}petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir/` },
  { term: 'Kondens sifonu', def: 'Yoğuşmalı kombide yoğuşma suyunu toplayıp gidere aktaran, atık gazın gider hattına kaçmasını önleyen su tuzağı.', link: P('kondens-sifonu') },
  { term: 'Konvansiyonel kombi', def: 'Baca gazındaki su buharını yoğuşturmadan çalışan, yoğuşma gideri bulunmayan kombi tipi.', link: `${K}kombi-nasil-calisir/konvansiyonel-ve-yogusmali-kombi-farklari/` },
  { term: 'Kısa döngü', def: 'Kombinin çok kısa aralıklarla yanıp sönmesi; verimi düşürür, parçaları yıpratır.', link: `${K}kombi-arizalari/kombi-kisa-araliklarla-calisiyor/` },
  { term: 'Limit termostat', def: 'Belirli bir sıcaklıkta kontağını açarak brülörü bağımsız biçimde kesen aşırı ısı emniyet elemanı.', link: P('limit-termostat') },
  { term: 'Manometre', def: 'Tesisat basıncını gösteren gösterge.', link: P('manometre') },
  { term: 'Membran', def: 'Genleşme tankında su ile hava tarafını ayıran esnek zar.', link: P('genlesme-tanki') },
  { term: 'Modülasyon', def: 'Kombinin gücünü (gaz miktarını) ihtiyaca göre kademesiz ayarlayabilmesi.', link: `${K}kombi-nasil-calisir/kombi-sicakligi-nasil-kontrol-eder/` },
  { term: 'NTC sensörü', def: 'Sıcaklık arttıkça direnci azalan, kombide su sıcaklığını ölçen sensör.', link: P('ntc-sensoru') },
  { term: 'Ön basınç', def: 'Genleşme tankının hava tarafındaki basınç; tesisat tarafı boşken ölçülür.', link: P('genlesme-tanki') },
  { term: 'Ön havalandırma', def: 'Ateşlemeden önce fanın yanma odasını havalandırması.', link: `${K}kombi-nasil-calisir/kombinin-alev-olusturma-sureci/` },
  { term: 'Ön karışımlı brülör', def: 'Gaz ile havanın brülöre girmeden önce belirli oranda karıştırıldığı brülör; yoğuşmalı kombilerde kullanılır.', link: P('bruler') },
  { term: 'Petek temizliği', def: 'Tesisattaki çamur, pas ve tortunun peteklerden ve borulardan uzaklaştırılması.', link: `${K}petek-ve-kalorifer-tesisati/petek-temizligi-nedir/` },
  { term: 'Plakalı eşanjör', def: 'Kalorifer suyunun ısısını musluğa giden şebeke suyuna aktaran ikincil ısı değiştirici.', link: P('plakali-esanjor') },
  { term: 'Purjör', def: 'Tesisattaki havayı atmaya yarayan eleman; otomatik tipi kombide, manuel tipi peteklerde bulunur.', link: P('otomatik-hava-purjoru') },
  { term: 'Reset', def: 'Kilitlenen kombinin kullanıcı tarafından yeniden başlatılması. Art arda yapılmamalıdır.', link: `${K}kombi-arizalari/kombi-reset-istiyor/` },
  { term: 'Sahte alev', def: 'Brülör kapalıyken alev sinyali algılanması; güvenlik gereği kombi kilitlenir.', link: P('alev-algilama-sistemi') },
  { term: 'Sigorta', def: 'Kombinin elektronik kartını aşırı akıma karşı koruyan eriyen telli koruma elemanı.', link: P('sigorta') },
  { term: 'Sirkülasyon pompası', def: 'Kalorifer suyunu kombi ile petekler arasında dolaştıran pompa.', link: P('sirkulasyon-pompasi') },
  { term: 'Son sirkülasyon', def: 'Brülör söndükten sonra pompanın kısa süre çalışarak eşanjördeki ısıyı tesisata aktarması.', link: `${K}kombi-nasil-calisir/pompanin-calisma-prensibi/` },
  { term: 'Su basınç sensörü', def: 'Tesisat basıncını elektronik olarak ölçüp karta bildiren sensör; düşük basınçta kombiyi durdurur.', link: P('su-basinc-sensoru') },
  { term: 'Termostatik vana', def: 'Oda sıcaklığına göre peteğe giden su miktarını otomatik ayarlayan vana.', link: `${K}petek-ve-kalorifer-tesisati/termostatik-vana-nedir/` },
  { term: 'Üç yollu vana', def: 'Isınan suyu peteklere ya da sıcak su için plakalı eşanjöre yönlendiren vana.', link: P('uc-yollu-vana') },
  { term: 'Yoğuşma', def: 'Su buharının soğuyarak sıvıya dönüşmesi; yoğuşmalı kombilerde baca gazındaki buharın yoğuşmasıyla ek ısı kazanılır.', link: `${K}kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi/` },
  { term: 'Yoğuşma gideri', def: 'Yoğuşmalı kombide oluşan kondens suyunu atık su tesisatına taşıyan boru.', link: P('yogusma-gideri') },
  { term: 'Yoğuşmalı kombi', def: 'Baca gazındaki su buharını yoğuşturarak gizli ısıyı geri kazanan yüksek verimli kombi.', link: `${K}kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi/` },
];

for (const p of termPages) {
  const t = terms.find((x) => x.term === p.term);
  if (t) Object.assign(t, { ...p, def: p.def || t.def, en: p.en || t.en, link: p.link === undefined ? t.link : p.link });
  else if (!p.def) throw new Error(`Sözlük: yeni terimin kısa tanımı yok: ${p.term}`);
  else terms.push({ ...p });
}
const slugs = new Set();
for (const t of terms) if (t.slug) { if (slugs.has(t.slug)) throw new Error(`Sözlük: yinelenen adres ${t.slug}`); slugs.add(t.slug); }

const ORDER = 'AaBbCcÇçDdEeFfGgĞğHhIıİiJjKkLlMmNnOoÖöPpRrSsŞşTtUuÜüVvYyZz';
const key = (s) => [...s].map((ch) => { const i = ORDER.indexOf(ch); return i < 0 ? 200 + ch.charCodeAt(0) : Math.floor(i / 2); });
const cmp = (a, b) => { const x = key(a.term), y = key(b.term); for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i]; return x.length - y.length; };

export const glossary = terms.sort(cmp);
