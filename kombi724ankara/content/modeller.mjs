// Kombi model kataloğu: /kombiler/ ve /kombiler/<marka>/<model>/ sayfalarının veri kaynağı.
//
// KURALLAR
// - Model listesi üreticilerin Türkiye sitelerindeki güncel ürün sayfalarından alınmıştır (KAYNAK_TARIHI).
//   "durum: 'eski'" modeller üreticinin sitesinde artık listelenmeyen, ancak kılavuzu yayında olan cihazlardır.
// - Teknik özellikler content/model-ozellikleri.json dosyasındadır (üretici tablosu, değiştirilmeden).
// - Hata kodları yalnızca o modelin kendi kılavuzundan gösterilir. Kodu doğrulanmamış modelde kod uydurulmaz.
// - Üretici ürün fotoğrafları izinsiz kullanılmaz. Fotoğrafı olmayan model "Fotoğraf bekleniyor" olarak listelenir
//   (yönetim paneli → görsel envanteri). İşletmenin kendi çektiği fotoğraflar content/gorseller.json ile eşleştirilir.
// - Ne teknik özelliği ne de doğrulanmış kod tablosu olan model sayfası noindex olur ve site haritasına girmez.

export const KAYNAK_TARIHI = '2026-12-03';
export const MODELLER_YOLU = '/kombiler/';

// Kod kaynağı türleri:
const VG2_41 = ['F.00', 'F.01', 'F.10', 'F.11', 'F.13', 'F.20', 'F.22', 'F.23', 'F.24', 'F.25', 'F.27', 'F.28', 'F.29', 'F.32', 'F.33', 'F.46', 'F.49', 'F.61', 'F.62', 'F.63', 'F.64', 'F.65', 'F.67', 'F.68', 'F.70', 'F.71', 'F.72', 'F.73', 'F.74', 'F.75', 'F.76', 'F.77', 'F.78', 'F.83', 'F.84', 'F.85', 'F.86', 'F.87', 'F.88', 'F.89', 'F.97'];
const VG3_ISOMIX = ['F.000', 'F.001', 'F.002', 'F.003', 'F.010', 'F.011', 'F.012', 'F.013', 'F.020', 'F.022', 'F.023', 'F.024', 'F.025', 'F.027', 'F.028', 'F.029', 'F.032', 'F.035', 'F.040', 'F.042', 'F.044', 'F.047', 'F.049', 'F.057', 'F.061', 'F.062', 'F.063', 'F.064', 'F.065', 'F.067', 'F.068', 'F.070', 'F.071', 'F.072', 'F.073', 'F.074', 'F.075', 'F.076', 'F.077', 'F.078', 'F.080', 'F.081', 'F.083', 'F.084', 'F.085', 'F.087', 'F.088', 'F.089', 'F.092', 'F.095', 'F.096', 'F.097', 'F.105', 'F.194', 'F.195', 'F.196', 'F.317', 'F.318', 'F.320', 'F.321', 'F.322', 'F.323', 'F.324', 'F.325', 'F.326', 'F.327', 'F.330', 'F.334', 'F.336', 'F.337', 'F.338', 'F.342', 'F.343', 'F.344', 'F.363', 'F.707', 'F.905'];
const VG3_IONI = ['F.000', 'F.001', 'F.002', 'F.003', 'F.010', 'F.011', 'F.012', 'F.013', 'F.020', 'F.022', 'F.023', 'F.024', 'F.025', 'F.027', 'F.028', 'F.029', 'F.032', 'F.035', 'F.040', 'F.042', 'F.044', 'F.047', 'F.049', 'F.057', 'F.061', 'F.062', 'F.063', 'F.064', 'F.065', 'F.067', 'F.068', 'F.070', 'F.071', 'F.072', 'F.074', 'F.075', 'F.076', 'F.077', 'F.078', 'F.080', 'F.081', 'F.083', 'F.084', 'F.085', 'F.087', 'F.088', 'F.089', 'F.092', 'F.095', 'F.096', 'F.097', 'F.105', 'F.110', 'F.194', 'F.195', 'F.196', 'F.228', 'F.229', 'F.235', 'F.281', 'F.291', 'F.317', 'F.318', 'F.320', 'F.321', 'F.322', 'F.323', 'F.324', 'F.325', 'F.326', 'F.327', 'F.330', 'F.334', 'F.336', 'F.337', 'F.338', 'F.342', 'F.343', 'F.344', 'F.347', 'F.363', 'F.707', 'F.905'];

const DD = 'https://www.demirdokum.com.tr';
const PR = 'https://www.protherm.com.tr';
const VA = 'https://www.vaillant.com.tr/urunler/';
const BY = 'https://www.baymak.com.tr/urunler/isitma-sistemleri/kombiler/';
const BO = 'https://www.bosch-homecomfort.com/tr/tr/ocs/residential/';
const BU = 'https://www.buderus.com/tr/tr/ocs/bireysel-urunler/';
const VI = 'https://www.viessmann.com.tr/tr/urunlerimiz/gaz-yakitli-kazanlar-ve-kombiler/';
const AR = 'https://www.ariston.com/tr-tr/%C3%BCr%C3%BCnler/kombiler/yogusmali-duvar-tipi-kombi/';
const AF = 'https://airfel.com/tr/tr/category/kombi/';
const AL = 'https://www.alarko-carrier.com.tr/urun/kombi/';

export const modeller = [
  // ---------------------------------------------------------------- Vaillant
  { marka: 'vaillant', slug: 'ecotec-intro', ad: 'ecoTEC intro', varyantlar: ['24 kW', '28 kW'], durum: 'uretimde', url: VA + 'ecotec-intro-2/',
    kilavuzlar: [{ ad: 'Montaj ve bakım kılavuzu', url: 'https://www.vaillant.com.tr/downloads/ecotec-intro-0020289236-08-2753413.pdf' }],
    kod: { tur: 'tablo', marka: 'vaillant' } },
  { marka: 'vaillant', slug: 'ecotec-pure', ad: 'ecoTEC pure', varyantlar: ['VUW 236/7-2', 'VUW 286/7-2'], durum: 'uretimde', url: VA + 'ecotec-pure-vuw-7/' },
  { marka: 'vaillant', slug: 'ecotec-pro', ad: 'ecoTEC pro', varyantlar: ['VUW TR 236/5-3', 'VUW TR 286/5-3'], durum: 'uretimde', url: VA + 'ecotec-pro-vuw-tr-5/' },
  { marka: 'vaillant', slug: 'ecotec-plus', ad: 'ecoTEC plus', varyantlar: ['26 kW', '32 kW', '36 kW', '40 kW'], durum: 'uretimde', url: VA + 'ecotec-plus-vuw-1/' },
  { marka: 'vaillant', slug: 'ecotec-exclusive', ad: 'ecoTEC exclusive', varyantlar: ['36 kW'], durum: 'uretimde', url: VA + 'ecotec-exclusive-vuw-1/' },

  // ---------------------------------------------------------------- DemirDöküm
  { marka: 'demirdokum', slug: 'isomix', ad: 'isomiX', varyantlar: ['30 kW ısıtma / 35 kW sıcak su'], durum: 'uretimde', url: DD + '/urunler/demirdokum-isomix-duvar-tipi-yogusmal-kombi-34880.html',
    not: 'Dahili boylerli (depolu) yoğuşmalı kombi.',
    kilavuzlar: [
      { ad: 'Montaj ve bakım kılavuzu', url: DD + '/downloads/products-1/isomix-mklz-0020294190-05-2557201.pdf' },
      { ad: 'Kullanma kılavuzu', url: DD + '/downloads/products-1/isomix-kklz-0020294213-03-2557202.pdf' },
    ],
    kod: { tur: 'vg3', liste: VG3_ISOMIX, kaynak: { ad: 'DemirDöküm isomiX montaj ve bakım kılavuzu (0020294190_05), “Arıza kodları”', url: DD + '/downloads/products-1/isomix-mklz-0020294190-05-2557201.pdf' } } },
  { marka: 'demirdokum', slug: 'nitromix-ioni', ad: 'nitromiX ioni', varyantlar: ['P24/26-CS/1', 'P28/36-CS/1', 'P34/36-CS/1'], durum: 'uretimde', url: DD + '/urunler/demirdokum-nitromix-ioni-duvar-tipi-yogusmal-kombi-46533.html',
    kilavuzlar: [
      { ad: 'Montaj ve bakım kılavuzu', url: DD + '/downloads/montaj-ve-bakm-klavuzu-2951232.pdf' },
      { ad: 'Kullanma kılavuzu', url: DD + '/downloads/kullanma-klavuzu-2951233.pdf' },
    ],
    kod: { tur: 'vg3', liste: VG3_IONI, kaynak: { ad: 'DemirDöküm nitromiX ioni montaj ve bakım kılavuzu (8000012397_02), “Arıza kodları”', url: DD + '/downloads/montaj-ve-bakm-klavuzu-2951232.pdf' } } },
  { marka: 'demirdokum', slug: 'nitromix', ad: 'nitromiX', aile: 'Nitromix P', varyantlar: ['24', '28', '35'], durum: 'uretimde', url: DD + '/urunler/demirdokum-nitromix-duvar-tipi-hermetik-yogusmal-kombi-13952.html',
    kilavuzlar: [
      { ad: 'Montaj kılavuzu', url: DD + '/downloads/products-1/nitromix-mk-0020309469-02-2557204.pdf' },
      { ad: 'Kullanma kılavuzu', url: DD + '/downloads/nitromix-kk-0020309468-01-2557203.pdf' },
    ],
    kod: { tur: 'tablo', marka: 'demirdokum', etiket: '(Nitromix P)' } },
  { marka: 'demirdokum', slug: 'vintomix', ad: 'vintomiX', varyantlar: ['P 24', 'P 28'], durum: 'uretimde', url: DD + '/urunler/yeni-vintomix-yogusmal-kombi-35456.html',
    kilavuzlar: [
      { ad: 'Montaj ve bakım kılavuzu', url: DD + '/downloads/vintomix-montaj-ve-bakm-klavuzu-3072080.pdf' },
      { ad: 'Kullanma kılavuzu', url: DD + '/downloads/vintomix-kullanma-klavuzu-3072079.pdf' },
    ],
    kod: { tur: 'vg2', liste: VG2_41, kaynak: { ad: 'DemirDöküm vintomiX montaj ve bakım kılavuzu, Ek C “Arıza kodları”', url: DD + '/downloads/vintomix-montaj-ve-bakm-klavuzu-3072080.pdf' } } },
  { marka: 'demirdokum', slug: 'ademix', ad: 'ademiX', varyantlar: ['P 24', 'P 28'], durum: 'uretimde', url: DD + '/urunler/yeni-ademix-yogusmal-kombi-35520.html',
    kilavuzlar: [
      { ad: 'Montaj ve bakım kılavuzu', url: DD + '/downloads/ademix-montaj-ve-bakm-klavuzu-3072083.pdf' },
      { ad: 'Kullanma kılavuzu', url: DD + '/downloads/ademix-kullanm-klavuzu-3072082.pdf' },
    ],
    kod: { tur: 'vg2', liste: VG2_41, kaynak: { ad: 'DemirDöküm ademiX montaj ve bakım kılavuzu, Ek C “Arıza kodları”', url: DD + '/downloads/ademix-montaj-ve-bakm-klavuzu-3072083.pdf' } } },
  // Güncel ürün listesinde yok (2026-12-04); üreticinin sitesindeki kullanma kılavuzu (0020301215_00) sürümleri ve iki kullanıcı kodunu verir.
  { marka: 'demirdokum', slug: 'atromix', ad: 'Atromix', varyantlar: ['P 20 – A/2', 'P 24 – A/2', 'P 28 – A/2'], durum: 'eski', url: DD + '/downloads/atromix-operating-instructions-eng-2954606.pdf',
    kilavuzlar: [{ ad: 'Kullanma kılavuzu (İngilizce, 0020301215_00)', url: DD + '/downloads/atromix-operating-instructions-eng-2954606.pdf' }],
    not: 'Üreticinin kullanma kılavuzundaki arıza tablosunda iki kod tanımlıdır: F.22 ısıtma tesisatında su eksikliğini, F.28 art arda başarısız ateşleme denemelerinden sonra cihazın arıza konumuna geçtiğini gösterir. Tam arıza kodu tablosu bu belgede yer almadığı için ayrıca kod listesi yayımlamıyoruz.' },

  // ---------------------------------------------------------------- Protherm
  { marka: 'protherm', slug: 'lynx-condens', ad: 'Lynx Condens', varyantlar: ['24 kW', '28 kW'], durum: 'uretimde', url: PR + '/yogusmali-kombiler/lynx-condens',
    kilavuzlar: [
      { ad: 'Montaj ve bakım kılavuzu', url: PR + '/_temp/9f5d42a3-1164-4218-9071-c17074493302.pdf' },
      { ad: 'Kullanım kılavuzu', url: PR + '/_temp/7ba8cc34-c05a-44d9-90c1-607f1a2c579d.pdf' },
    ],
    kod: { tur: 'tablo', marka: 'protherm' } },
  { marka: 'protherm', slug: 'puma-condens', ad: 'Puma Condens', varyantlar: ['24/24', '28/28'], durum: 'uretimde', url: PR + '/yogusmali-kombiler/protherm-puma-condens',
    kilavuzlar: [
      { ad: 'Montaj ve bakım kılavuzu', url: PR + '/_temp/protherm-puma-condens-montaj-bakim-kilavuzu.pdf' },
      { ad: 'Kullanma kılavuzu', url: PR + '/_temp/protherm-puma-condens-kullanma-kilavuzu.pdf' },
    ],
    kod: { tur: 'vg2', liste: VG2_41, kaynak: { ad: 'Protherm Puma Condens montaj ve bakım kılavuzu, “Arıza kodları”', url: PR + '/_temp/protherm-puma-condens-montaj-bakim-kilavuzu.pdf' } } },
  { marka: 'protherm', slug: 'gepard-condens', ad: 'Gepard Condens', varyantlar: [], durum: 'uretimde', url: PR + '/yogusmali-kombiler/gepard-condens' },

  // ---------------------------------------------------------------- Baymak
  { marka: 'baymak', slug: 'duotec', ad: 'Duotec', varyantlar: ['24', '28', '33', '42', '45'], durum: 'uretimde', url: BY + 'baymak-duotec-tam-yogusmali-kombi',
    not: 'Üreticinin ürün sayfasındaki teknik tablo 33, 42 ve 45 kW sürümlerini gösterir; kılavuz 24 ve 28 kW sürümlerini de kapsar.',
    kilavuzlar: [{ ad: 'Montaj ve kullanma kılavuzu (24-28-33-42-45)', url: 'https://www.baymak.com.tr/media/2904/300032122-kullanma-kilavuzu-baymak-duotec-24-28-33-42-45_r2.pdf' }],
    kod: { tur: 'tablo', marka: 'baymak', grup: 'Duotec 24 / 28 / 33 / 42 / 45' } },
  { marka: 'baymak', slug: 'duotec-compact', ad: 'Duotec Compact', varyantlar: ['24', '30'], durum: 'uretimde', url: BY + 'baymak-duotec-compact-tam-yogusmali-kombi' },
  { marka: 'baymak', slug: 'duotec-plus', ad: 'Duotec Plus', varyantlar: ['24', '30', '35', '40'], durum: 'uretimde', url: BY + 'baymak-duotec-plus-kombi' },
  { marka: 'baymak', slug: 'lunatec', ad: 'Lunatec', varyantlar: ['24', '30', '35'], durum: 'uretimde', url: BY + 'baymak-lunatec-tam-yogusmali-kombi' },
  { marka: 'baymak', slug: 'duotec-dhw', ad: 'Duotec 42 DHW', varyantlar: ['42'], durum: 'uretimde', url: BY + 'baymak-duotec-dhw-tam-yogusmali-kombi' },
  { marka: 'baymak', slug: 'luna-avant-24-fx', ad: 'Luna Avant 24 FX', varyantlar: ['24'], durum: 'eski', url: 'https://www.baymak.com.tr/media/4057/baymak-luna-avant-24-fx-yogusmali-kombi-kullanma-kilavuzu.pdf',
    kilavuzlar: [{ ad: 'Kullanma kılavuzu', url: 'https://www.baymak.com.tr/media/4057/baymak-luna-avant-24-fx-yogusmali-kombi-kullanma-kilavuzu.pdf' }],
    kod: { tur: 'tablo', marka: 'baymak', grup: 'Luna Avant 24 FX' } },

  // ---------------------------------------------------------------- Bosch
  { marka: 'bosch', slug: 'condens-1200-w', ad: 'Condens 1200 W', varyantlar: ['20 kW', '24 kW', '28 kW', '32 kW'], durum: 'uretimde', url: BO + 'condens-1200-w-19601186-p/' },
  { marka: 'bosch', slug: 'condens-2200i-w', ad: 'Condens 2200i W', varyantlar: [], durum: 'uretimde', url: BO + 'condens-2200i-w-20526808-p/' },
  { marka: 'bosch', slug: 'condens-5700i-w', ad: 'Condens 5700i W', varyantlar: [], durum: 'uretimde', url: BO + 'condens-5700i-w-20234716-p/' },

  // ---------------------------------------------------------------- Buderus
  { marka: 'buderus', slug: 'logamax-plus-gb022i2', ad: 'Logamax plus GB022i.2', varyantlar: [], durum: 'uretimde', url: BU + 'logamax-plus-gb022i2-993617-p/' },
  { marka: 'buderus', slug: 'logamax-plus-gb062', ad: 'Logamax plus GB062', varyantlar: [], durum: 'uretimde', url: BU + 'logamax-plus-gb062-735154-p/',
    not: 'Hata kodu tablosu GB062-24 KD H V2 sürümünün kılavuzundandır.',
    kilavuzlar: [{ ad: 'GB062-24 KD H V2 montaj ve bakım kılavuzu', url: 'https://www.buderus.com/ocsmedia/optimized/full/o346720v52_6720864811.pdf' }],
    kod: { tur: 'tablo', marka: 'buderus' } },
  { marka: 'buderus', slug: 'logamax-plus-gb122i2', ad: 'Logamax plus GB122i.2', varyantlar: [], durum: 'uretimde', url: BU + 'logamax-plus-gb122i2-20532584-p/' },
  { marka: 'buderus', slug: 'logamax-plus-gb172i', ad: 'Logamax plus GB172i', varyantlar: [], durum: 'uretimde', url: BU + 'logamax-plus-gb172i-735157-p/' },
  { marka: 'buderus', slug: 'logamax-plus-gb172i2', ad: 'Logamax plus GB172i.2', varyantlar: [], durum: 'uretimde', url: BU + 'logamax-plus-gb172i2-20176696-p/' },
  { marka: 'buderus', slug: 'logamax-plus-gb182i2', ad: 'Logamax plus GB182i.2', varyantlar: [], durum: 'uretimde', url: BU + 'logamax-plus-gb182i2-20234976-p/', not: 'Wi-Fi bağlantılı sürümü de üreticinin sitesinde ayrıca listelenir.' },

  // ---------------------------------------------------------------- ECA
  { marka: 'eca', slug: 'confeo-premix', ad: 'Confeo Premix', varyantlar: ['14', '20', '24', '28', '30', '35 kW'], durum: 'uretimde', url: 'https://eca.com.tr/isitma-sogutma/kombiler/yogusmali/confeo-premix',
    kilavuzlar: [{ ad: 'Kullanım kılavuzu', url: 'https://eca.com.tr/uploads/documents//bac/0bb94501-0b67-4fc8-bda7-b43e754ca37c.pdf' }],
    kod: { tur: 'tablo', marka: 'eca' } },
  { marka: 'eca', slug: 'proteus-premix', ad: 'Proteus Premix', varyantlar: [], durum: 'uretimde', url: 'https://eca.com.tr/isitma-sogutma/kombiler/yogusmali/proteus-premix' },
  { marka: 'eca', slug: 'citius-premix', ad: 'Citius Premix', varyantlar: [], durum: 'uretimde', url: 'https://eca.com.tr/isitma-sogutma/kombiler/yogusmali/citius-premix' },

  // ---------------------------------------------------------------- Viessmann
  { marka: 'viessmann', slug: 'vitodens-100-w', ad: 'Vitodens 100-W / 111-W', varyantlar: [], durum: 'uretimde', url: VI + 'vitodens-100-w-vitodens-111-w.html' },
  { marka: 'viessmann', slug: 'vitodens-111-f', ad: 'Vitodens 111-F', varyantlar: [], durum: 'uretimde', url: VI + 'vitodens-111-f.html', not: 'Sıcak kullanım suyu depolu, yere duran kombi.' },
  { marka: 'viessmann', slug: 'vitodens-trend', ad: 'Vitodens Trend', varyantlar: ['19 kW', '25 kW'], durum: 'uretimde', url: VI + 'vitodens-trend.html' },
  { marka: 'viessmann', slug: 'vitodens-connect', ad: 'Vitodens Connect', varyantlar: [], durum: 'uretimde', url: VI + 'vitodens-connect.html' },
  { marka: 'viessmann', slug: 'vitodens-classic', ad: 'Vitodens Classic', varyantlar: [], durum: 'uretimde', url: VI + 'vitodens-classic.html' },
  { marka: 'viessmann', slug: 'vitodens-200-w', ad: 'Vitodens 200-W', varyantlar: [], durum: 'uretimde', url: VI + 'vitodens-200w.html',
    not: 'Hata kodu tablosu Viessmann Türkiye’nin Vitotronic kontrol üniteli Vitodens 200-W ve 300-W sayfasındandır.',
    kod: { tur: 'tablo', marka: 'viessmann' } },

  // ---------------------------------------------------------------- Ariston
  { marka: 'ariston', slug: 'clas-one', ad: 'Clas One', varyantlar: [], durum: 'uretimde', url: AR + 'clas-one/' },
  { marka: 'ariston', slug: 'genus-one', ad: 'Genus One', varyantlar: [], durum: 'uretimde', url: AR + 'genus-one/' },
  { marka: 'ariston', slug: 'cares-s', ad: 'Cares S', varyantlar: [], durum: 'uretimde', url: AR + 'cares-s/' },

  // ---------------------------------------------------------------- Ferroli
  { marka: 'ferroli', slug: 'bluehelix-tech', ad: 'Bluehelix Tech', varyantlar: [], durum: 'uretimde', url: 'https://www.ferroli.com.tr/bluehelix-tech-69902' },
  { marka: 'ferroli', slug: 'bluehelix-trio', ad: 'Bluehelix Trio', varyantlar: [], durum: 'uretimde', url: 'https://www.ferroli.com.tr/bluehelix-trio-d729b5' },
  { marka: 'ferroli', slug: 'bluehelix-prima-24-c', ad: 'BlueHelix Prima 24 C', varyantlar: ['24 kW'], durum: 'eski', url: 'https://media.ferroli.com/media/1583493420.pdf',
    kilavuzlar: [{ ad: 'Kullanım, montaj ve bakım kılavuzu (İngilizce)', url: 'https://media.ferroli.com/media/1583493420.pdf' }],
    kod: { tur: 'tablo', marka: 'ferroli' } },

  // ---------------------------------------------------------------- Airfel
  { marka: 'airfel', slug: 'maestro-optimum-premix', ad: 'Maestro Optimum Premix', varyantlar: ['20 kW', '24 kW'], durum: 'uretimde', url: AF + 'maestro-optimum' },
  { marka: 'airfel', slug: 'maestro-power-premix', ad: 'Maestro Power Premix', varyantlar: ['23 kW', '26 kW', '30 kW', '36 kW'], durum: 'uretimde', url: AF + 'maestro-power-premix',
    kilavuzlar: [{ ad: 'Kullanım kılavuzu', url: 'https://airfel.com/uploads/files/Maestro-power-kullanim_k%C4%B1lavuzu.pdf' }],
    kod: { tur: 'tablo', marka: 'airfel' } },
  { marka: 'airfel', slug: 'maestro-smart-premix', ad: 'Maestro Smart Premix', varyantlar: ['24 kW', '28 kW'], durum: 'uretimde', url: AF + 'maestro-smart-premix' },

  // ---------------------------------------------------------------- Alarko
  { marka: 'alarko', slug: 'smart-fit', ad: 'Smart Fit', varyantlar: ['25', '30', '35'], durum: 'uretimde', url: AL + 'alarko-smart-fit--25-premiks-tam-yogusmali-kombi',
    kilavuzlar: [{ ad: 'Montaj ve kullanma kılavuzu (İngilizce)', url: 'https://www.alarko-carrier.com.tr/Data/Files/Dokumanlar/kullanim-kilavuzu/en-kullanim-kilavuzu/SmartFit-Kombi-KK-2024-en.pdf' }],
    kod: { tur: 'tablo', marka: 'alarko' } },
  { marka: 'alarko', slug: 'super-fit', ad: 'Super Fit SUF', varyantlar: ['24', '28', '35'], durum: 'uretimde', url: AL + 'alarko-super-fit-suf-24-premiks-tam-yogusmali-kombi' },
  { marka: 'alarko', slug: 'seradens-super', ad: 'Seradens Super SRS', varyantlar: ['20', '24', '28', '36'], durum: 'uretimde', url: AL + 'alarko-seradens-super-srs-24-tam-yogusmali-kombi' },
  { marka: 'alarko', slug: 'seradens-super-plus', ad: 'Seradens Super Plus SSP', varyantlar: ['20'], durum: 'uretimde', url: AL + 'alarko-seradens-super-plus-ssp-20-cift-yogusmali-kombi', not: 'Üretici bu modeli “çift yoğuşmalı” olarak tanımlar.' },
];

export const modelYolu = (m) => `${MODELLER_YOLU}${m.marka}/${m.slug}/`;

// Üreticinin güncel listesinde artık yer almayan, Türkiye'de kullanılmış önceki modeller (yalnızca model adı;
// güç seçeneği yazılmaz). Kaynak: üretici fiyat listeleri ve kılavuzları, yedek parça uyumluluk listeleri ve
// servis kayıtlarında geçen model adları (2026-12-10 taraması).
// İşletme sahibinin onayıyla genişletilebilir; listede olmayan model servis kaydında elle yazılabilir.
export const ONCEKI_SERILER = {
  vaillant: [
    'turboTEC plus',
    'turboTEC pro',
    'atmoTEC plus',
    'atmoTEC pro',
    'turboMAX plus',
    'turboMAX pro',
    'atmoMAX plus',
    'atmoMAX pro',
    'ecoTEC classic',
  ],
  demirdokum: [
    'Nitron', 'Nitron Plus', 'Nitron Condense', 'Atron', 'Atron Condense', 'Sargon Condense',
    'Neva', 'Nepto', 'Kalisto', 'Adonis', 'Aden', 'Termostar', 'Milenyum Plus', 'Vinto',
  ],
  baymak: [
    'Luna Duo-tec',
    'Luna 3 Comfort',
    'Luna 3',
    'Luna',
    'Luna 5',
    'Eco Four',
    'Eco 3 Compact',
    'Eco 5',
    'Eco',
    'Main',
    'Ocean', 'Novadens', 'Lambert LPY',
    'Luna Eco', 'Falke', 'Star Instant', 'Lambert LX',
  ],
  bosch: ['Condens 2000 W', 'Condens 7000i W', 'Classic Condense', 'Eurosmart'],
  buderus: ['Logamax plus GB062', 'Logamax plus GB072', 'Logamax U072', 'Logamax U052', 'Logamax U054',
    'Logamax plus GB022', 'Logamax plus GB032', 'Logamax plus GB112', 'Logamax U042', 'Logamax U062', 'Logamax U122'],
  eca: ['Calora Premix', 'Proteus', 'Confeo', 'Calora', 'Fortius', 'White Plus', 'Arceus',
    'Confeo Plus', 'Calora Plus', 'Eurostar', 'Citius', 'Felis', 'Scot'],
  viessmann: ['Vitodens 100-W', 'Vitodens 050-W', 'Vitopend 100-W', 'Vitopend 200-W'],
  ariston: [
    'Clas Premium Evo', 'Genus Premium Evo', 'Alteas One',
    'Clas Evo', 'Genus Evo', 'Egis Plus', 'Matis',
    'Alteas X', 'Genus X', 'Clas X', 'Cares X',
    'Genus', 'Microtec', 'HS X',
  ],
  protherm: [
    'Gepard Condens', 'Jaguar Condens', 'Panther Condens', 'Panther', 'Tiger',
    'Lynx', 'Leopard', 'Gepard', 'Jaguar',
  ],
  ferroli: [
    'Bluehelix Pro', 'Divacondens', 'Divacondens D Plus', 'Domicondens', 'Domicompact', 'Divatop',
    'Divatech', 'Econcept', 'Econcept Tech', 'Domina N', 'Domina Oasi',
    'Diva', 'Divaproject', 'Modena', 'New Elite', 'Fereasy', 'Feb Comfort', 'Leone',
    'Domiproject', 'Divatop Micro', 'Arena',
  ],
  airfel: ['DigiFEL Premix', 'Digifix Duo', 'Compy MX2', 'Integrity', 'Integrity Plus', 'Integrity Instant', 'Dialog',
    'Digifel Duo', 'Digifix'],
  alarko: ['Serena', 'Atak', 'Minea'],
};

// Kombi model ve arıza kodu kataloğu ön araştırmasından (2026-12-11) eklenen seriler: üreticilerin Türkiye
// sayfaları ve servis model dizinlerinde geçen duvar tipi gazlı kombi aileleri. Güç seçeneği yazılmaz. Kazan,
// elektrikli kombi, şofben ve ürün türü doğrulanmamış adlar (ör. Vaillant ecoCOMPACT, Buderus GB162/GB272,
// E.C.A. Arceus yeni varyantları, Alarko Aldens/ATAG, Airfel Heatpro) listeye alınmadı.
export const KATALOG_SERILERI = {
  vaillant: ['turboMAX'],
  demirdokum: ['Isofast', 'Isomix', 'Nanomix', 'Nitromix Ioni', 'Sargon', 'Sargon Premix', 'Solaris', 'Tayros', 'Themafast', 'Ventomix Condense', 'Volto', 'Millennium Plus'],
  baymak: ['Eco Classic', 'Eco Nova', 'Eco 4', 'Luna 3 Avant', 'Luna 5 Avant', 'Nuvola 3 Comfort', 'Nuvola', 'Attivo', 'Energy', 'Falke Condense', 'Falke FX', 'Falke Master', 'İdee', 'Star', 'Star Bridge', 'Digitech', 'Quasar'],
  bosch: ['Cerastar', 'Class 2000 W', 'Class 6000 W', 'Classic', 'Classic Plus', 'Classic Silver', 'Comfort', 'Comfort Condense', 'Comfort Exclusive', 'Condens 2300i W', 'Condens 2500 W', 'Euromaxx', 'Eurosmile', 'Eurostar'],
  buderus: ['Logamax plus GB012', 'Logamax plus GB022i', 'Logamax plus GB042', 'Logamax plus GB122i', 'Logamax plus GB172', 'Logamax plus GB182i', 'Logamax U012', 'Logamax U022'],
  eca: ['Confeo Premix Premium', 'Citius Plus', 'Confeo Dijital', 'Fortius Plus', 'Proteus Plus', 'Proteus Plus Blue', 'Calora Digital', 'Europlus', 'Gelios', 'Gelios Plus', 'Plustech', 'Kronos'],
  viessmann: ['Vitodens 111-W', 'Vitodens 222-W', 'Vitopend 050-W', 'Vitopend 111-W'],
  ariston: ['Cares Premium', 'Clas', 'Clas HE', 'Egis', 'Egis Premium', 'Genus Premium', 'Microcombi', 'Microgenus', 'Microgenus Plus', 'UNO', 'HS Premium', 'Thermo Clas One', 'TX MFFI', 'BS II'],
  protherm: ['Leon'],
  ferroli: ['Domitech', 'Ferella'],
  airfel: ['Digifel Condense', 'Digifel Semi Condense', 'Ecofel', 'Family', 'Maestro Comfort', 'Maestro Optimum', 'Maestro Smart', 'Maestro Power', 'Minimax', 'Digifel KB2'],
  alarko: ['Harmony', 'Seradens', 'Seradens Super', 'Seradens Super Plus', 'Seradens Premix', 'Super Comfort', 'Super Fit', 'Trendy'],
};

// Servis derlemesi PDF'indeki (yedek parça satıcısı yayını) model adları; yalnızca sitedeki 12 marka.
// İşletme sahibinin kararıyla yalnızca model adı alınır: PDF'teki arıza kodu tabloları sitede gösterilmez.
// Güç seçeneği ve gösterge tipi notları yazılmaz; şofbenler listeye alınmaz.
export const PDF_SERILERI = {
  airfel: ['Alixia', 'Compy MX', 'Ecofel', 'Digifel', 'Digifel Duo', 'Digifix', 'Integrity', 'Auer Maxima',
    'Mira Green', 'Niagara Green', 'Digifel Premix', 'Auer Maximax', 'Logic', 'Dialog'],
  alarko: ['Serena', 'Seradens', 'Trendy', 'Trendy D', 'Harmony D'],
  ariston: ['Clas', 'Clas Premium', 'Genus', 'Genus Premium', 'Egis', 'Microgenus Plus'],
  baymak: ['Baxi Eco 240', 'Eco 3', 'Eco 4', 'Energy Digit', 'Baxi Eco 5', 'Baxi Luna 240', 'Luna 3', 'Luna 4',
    'Luna Avant', 'Baxi Luna 5', 'Baxi Main', 'Duotech', 'Lambert', 'Duotech Gruppo', 'Duotech Luna 3',
    'Novadens', 'Novadens Ekstra', 'Nuvola 3', 'Confort HT', 'Falke Master'],
  bosch: ['Classic', 'Classic Plus', 'Classic Silver', 'Classic Condense', 'Comfort Condense', 'Class 6000 W',
    'Condens 2000 W', 'Condens 2500 W', 'Condens 5000 W', 'Eurosmart', 'Euromaxx', 'Cerasmart', 'Cerapur',
    'Exclusive', 'Comfort', 'Eurosmile'],
  buderus: ['Logamax plus GB012', 'Logamax plus GB022', 'Logamax plus GB032', 'Logamax plus GB042',
    'Logamax plus GB062', 'Logamax plus GB072', 'Logamax plus GB112', 'Logamax plus GB122', 'Logamax plus GB162',
    'Logamax plus GB172', 'Logamax U012 Delta', 'Logamax U042', 'Logamax U052', 'Logamax U054', 'Logamax U062',
    'Logamax U072', 'Logamax U112', 'Logamax U114', 'Logamax U122', 'Logamax U124'],
  demirdokum: ['Aden', 'Solaris', 'Atron', 'Isofast', 'Kalisto', 'Millennium Plus', 'Nepto', 'Neva', 'Nitron',
    'Nitron Plus', 'Nitron Condense', 'Sargon Premix'],
  eca: ['Calora', 'Calora Premix', 'Confeo', 'Confeo Plus', 'Confeo Premix', 'Emas Power', 'Eurostar', 'Fortius',
    'Kronos', 'Novastar', 'Proteus', 'Proteus Blue', 'Proteus Premix', 'Scot', 'Whitestar', 'White Plus'],
  ferroli: ['Domicompact', 'Domiproject', 'Domiproject D', 'Domicondens', 'Divatop', 'Econcept', 'Energy Top', 'New Elite'],
  protherm: ['Leopard', 'Lynx', 'Panther'],
  vaillant: ['VCK', 'VUV Pro', 'VUV Plus Turbotec'],
};

// Teknik servis rehberi PDF'indeki (Kombi ve Şofben Hata Kodları Rehberi, 303 model) model adları; sitedeki 12 marka.
// Yalnızca model adı alınır: rehberdeki arıza kodu açıklamaları sitede gösterilmez. Şofbenler, kazanlar
// (ecoVIT, Vitodens 050-T) ve elektrikli kombiler (eloBLOCK) alınmadı; listede zaten olan adlar tekrar yazılmadı.
export const REHBER_SERILERI = {
  vaillant: ['atmoTEC', 'turboTEC', 'ecoFIT start', 'VUW Plus', 'VUW Pro'],
  baymak: ['Baxi Nuvola 240', 'Nuvola 3 Comfort HT', 'Blyss BX', 'Brötje Energy Digit 240', 'Brötje Novadens',
    'Brötje Novadens Extra', 'Brötje Star Bridge', 'Brötje StarTec', 'Dolcevita', 'Dolcevita DPY', 'Dolcevita Felice',
    'Falke HC/BC', 'Falke HCY/BCY', 'Falke HT', 'Lambert FN/BN', 'Lambert Attivo', 'Lectus', 'Luna HT',
    'Star Bridge Extra', 'Star Extra'],
  bosch: ['Comfort ZVC'],
  ariston: ['Alteas One Net', 'Genus Premium Evo HP'],
  ferroli: ['Bluehelix', 'Domicompact D', 'Econcept 50A', 'Econcept 51A'],
  airfel: ['AC24 / BC24', 'Compy', 'Riello Family Condense'],
  alarko: ['Serena 3 Yıldız', 'Atria Premix'],
};

// Aynı rehberdeki, sitede marka sayfası olmayan markaların kombi modelleri. Servis kaydında marka "Diğer" seçilince
// listelenir; model adı marka adıyla birlikte yazılır (ör. "Arçelik DGK 20 HK LCD"). Siteden kaldırılan markalar
// (Beko, Daikin, WarmHaus; tests/check.mjs) alınmadı.
export const DIGER_MARKALAR = [
  ['Alpha', ['CB 24 TF', 'ECO 28']],
  ['Altus', ['AL 20 KH', 'AL 24 KH Plus']],
  ['Arçelik', ['Atria Premix', 'DGK 20 EK', 'DGK 20 HK LCD', 'DGK 20 HP LCD', 'DGK 20 HR', 'DGK Y 20 HP LCD', 'DGK Y 20 LCD']],
  ['As Royal', ['']],
  ['Auer', ['Maximax']],
  ['Baykan', ['Ay', 'Güneş Premix', 'Lena', 'Luxury Lena', 'Mars', 'Nayla', 'Nayla Plus', 'Sky', 'Sunsmart', 'Yıldız', 'Yıldız Plus']],
  ['Beretta', ['Super Exclusive']],
  ['Blyss', ['CX 24']],
  ['Chaffoteaux', ['Alixia', 'Compy MX', 'Maury', 'Mira Green', 'Niagara Delta']],
  ['Copa', ['Adonis', 'Akis', 'CX 24 Fi', 'Eomix']],
  ['Dizayn', ['Ditroo Mix', 'Kombimix']],
  ['Emko', ['BEE 24']],
  ['Etna', ['']],
  ['Fondital', ['Delfis', 'Delfis Yoğuşmalı', 'Formentera', 'Formentera Yoğuşmalı', 'Panarea']],
  ['Hexel', ['Lina', 'Mina']],
  ['Immergas', ['Eolo Maior', 'Eolo Mini', 'Eolo Mini Ledli', 'Eolo Star', 'Nike Star', 'Victrix']],
  ['Kiturami', ['']],
  ['Liebe', ['Ecomix']],
  ['Maktek', ['Epsilon', 'Ruby LCD']],
  ['Newatherm', ['Dione', 'Triton']],
  ['Radiant', ['Xeta']],
  ['Remeha', ['Avant Plus', 'Calenta', 'Tzerra Ace Solo']],
  ['Sanica', ['Combo', 'Energy Gold', 'Fiji', 'Java', 'Kral Premix']],
  ['Silver', ['SBK']],
  ['Süsler', ['Dorlion']],
  ['Termodinamik', ['Bluetech', 'Dek', 'Termoalu', 'Termomini']],
  ['Termostar', ['Comfort']],
  ['Termoteknik', ['Logic']],
  ['Thermex', ['Rigel ErP Premix', 'Sirius ErP Premix']],
  ['Unical', ['Eve', 'Idea', 'Xeta']],
  ['Vessen', ['Condense', 'HRX 24', 'VX 24 Fi']],
];
/** Diğer markaların modelleri, marka adıyla: [[marka, ['Arçelik DGK 20 HK LCD', …]], …] */
export const digerMarkaModelleri = () => DIGER_MARKALAR.map(([m, l]) => [m, l.map((x) => (x ? m + ' ' + x : m))]);

// Listede güç seçeneği yazılmaz: adın içindeki güç/tip eki çıkarılır (ör. "Luna Avant 24 FX" → "Luna Avant").
const LISTE_ADI = { 'Luna Avant 24 FX': 'Luna Avant', 'BlueHelix Prima 24 C': 'Bluehelix Prima', 'Duotec 42 DHW': 'Duotec DHW' };

/** Markanın tüm modelleri (güncel + önceki), yalnızca ad: [{ ad, eski }] */
export const markaModelListesi = (marka) => {
  const gorulen = new Set();
  const out = [];
  const ekle = (ad, eski) => {
    const k = ad.toLocaleLowerCase('tr');
    if (!gorulen.has(k)) { gorulen.add(k); out.push({ ad, eski }); }
  };
  for (const m of modeller.filter((x) => x.marka === marka)) ekle(LISTE_ADI[m.ad] || m.ad, m.durum === 'eski');
  for (const ad of [...(ONCEKI_SERILER[marka] || []), ...(KATALOG_SERILERI[marka] || []), ...(PDF_SERILERI[marka] || []), ...(REHBER_SERILERI[marka] || [])]) ekle(ad, true);
  return out;
};
