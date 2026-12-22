// Özgün sahne çizimleri: tanımlar.
// Beyaz zeminli teknik çizimler; bileşenler src/templates/sahne.mjs dosyasındadır. Fotoğraf veya stok görsel değildir.
// Gerçek bir marka/modelin çizimi değildir; logo ve insan figürü içermez.
//
// Alanlar: key (dosya adı), grup, hedef (sayfa yolu veya kimlik), alt (açıklama), ton (arka plan), ciz (bileşen listesi)
import * as z from '../src/templates/sahne.mjs';

const { P } = z;
const K = '/kombi-teknik-bilgi-merkezi/';
const KB = (cat, slug) => `${K}${cat}/${slug}/`;
const tus = (x, y, t) => z.ci(x + 2, y + 5, 25, P.navy, ' opacity=".12"') + z.ci(x, y, 25, '#ffffff', ` stroke="${P.navy}" stroke-width="2"`) + z.yazi(x, y + 9, t, { size: 27, w: 500 });
const leke = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="#2a2420" opacity=".34"/><ellipse cx="${x + 3}" cy="${y - 2}" rx="${r * 0.6}" ry="${r * 0.4}" fill="#1a1512" opacity=".32"/>`;
const zemin = (y = 330, w = 260) => z.golge(320, y, w, 11, 0.4);
/** Yılın on iki ayı: ısıtma sezonu ve bakım için uygun dönem */
const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const yil = (x, y, g = 32) => AYLAR.map((a, i) => {
  const bakimAy = i === 7 || i === 8, sicak = i < 4 || i > 8;
  return z.rr(x + i * g, y, g - 4, 46, 3, bakimAy ? P.ok : sicak ? '#ffcdb5' : '#dfe6ee') + z.yazi(x + i * g + (g - 4) / 2, y + 68, a, { size: 12, fill: bakimAy ? P.okL : P.navy3, w: 550 });
}).join('') + z.rr(x + 9 * g, y, 3 * g - 4, 3, 1.5, P.ember) + z.rr(x, y, 4 * g - 4, 3, 1.5, P.ember);

export const GRUPLAR = {
  A: 'Bilgi merkezi rehberleri',
  B: 'Arıza belirtileri',
  D: 'Hizmet adımları',
};

// ---------------------------------------------------------------------------- A · Kombi bakımı
const bakim = [
  { key: 'bakim-nasil-yapilir', hedef: KB('kombi-bakimi', 'kombi-bakimi-nasil-yapilir'), ton: 'notr',
    alt: 'Ön kapağı açılmış kombi, yakından gösterilen brülör ve bakım kontrol listesi',
    ciz: () => [z.oda(), z.kombi({ x: 62, y: 92, acik: true }), z.yakin(318, 178, 92, z.brulor(206, 182, { n: 7, alevli: false }) + z.st('M330 172l54-62', '#8796ab', 5) + z.rr(316, 168, 26, 9, 2, '#8b6a3c') + z.st('M318 177v9M323 177v9M328 177v9M333 177v9M338 177v9', '#d9c9a4', 1.6), { hedef: [124, 145] }), z.pano(470, 92, { baslik: 'BAKIM', n: 4, isaretli: 3 })] },
  { key: 'bakimin-onemi', hedef: KB('kombi-bakimi', 'bakimin-onemi'), ton: 'yesil',
    alt: 'Düzenli bakımın üç kazancı: güvenli çalışma, verimli yanma ve daha uzun cihaz ömrü',
    ciz: () => [zemin(332, 200), z.kombi({ x: 262, y: 100, ekran: '60°', semboller: ['alev'] }), z.kalkan(128, 170, 1.7), z.etiket(128, 262, 'GÜVENLİK', { bg: P.ok }), z.grafik(440, 62, { s: 0.78, degerler: [92, 80, 70, 58] }), z.etiket(510, 192, 'VERİM', { bg: P.ok }), z.saat(510, 272, 34), z.etiket(510, 340, 'UZUN ÖMÜR', { bg: P.ok })] },
  { key: 'bakimsiz-sorunlar', hedef: KB('kombi-bakimi', 'bakimsiz-kombide-gorulen-sorunlar'), ton: 'sicak',
    alt: 'Bakımsız kombide görülen sorunlar: gövdede is ve kurum, damlayan bağlantı, ses ve düşen basınç',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 90, y: 92, durum: 'uyari', semboller: ['uyari'], damla: true }), leke(126, 118, 22), leke(170, 140, 14), leke(110, 160, 12), z.ses(226, 150), z.manometre(352, 206, 56, 0.45), z.rozet(398, 146, 'uyari', 20)] },
  { key: 'servis-gelmeden-once', hedef: KB('kombi-bakimi', 'servis-gelmeden-once-yapilacaklar'), ton: 'notr',
    alt: 'Servis gelmeden önce: basıncı kontrol etmek, ekrandaki kodu not almak ve kombinin fotoğrafını çekmek',
    ciz: () => [z.oda(), z.kombi({ x: 74, y: 92, ekran: '1,2' }), z.telefon(268, 120, { ekran: 'kamera', s: 1.12 }), z.pano(436, 104, { baslik: 'HAZIRLIK', n: 4, isaretli: 3 })] },
  { key: 'bakim-revizyon-farki', hedef: KB('kombi-bakimi', 'kombi-ic-temizligi-ve-revizyon-farki'), ton: 'mor',
    alt: 'Bakım ile revizyon farkı: bakımda temizlik ve kontrol, revizyonda yıpranan parçaların birlikte yenilenmesi',
    ciz: () => [z.kart(24, 24, 284, 352), z.kart(332, 24, 284, 352), z.etiket(166, 64, 'BAKIM', { bg: P.ok }), z.etiket(474, 64, 'REVİZYON', { bg: P.ember }),
      z.kombi({ x: 70, y: 126, s: 0.7, acik: true, baca: false }), z.pano(180, 128, { s: 0.86, n: 4, isaretli: 4 }),
      z.tank(376, 128, { s: 0.92 }), z.pervane(516, 172, 44), z.rr(454, 246, 124, 62, 3, 'url(#gMetalY)'), z.st('M454 262h124M454 277h124M454 292h124', '#66768c', 1.6)] },
];

// ---------------------------------------------------------------------------- A · Kombi kullanımı
const U = (slug) => KB('kombi-kullanimi', slug);
const kullanim = [
  { key: 'kullanim-nasil-acilir', hedef: U('kombi-nasil-acilir'), ton: 'sicak',
    alt: 'Kombinin açma düğmesiyle çalıştırılması: ekranda alev simgesi ve kalorifer sıcaklığı görünür',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 104, y: 92, ekran: '60°', semboller: ['alev'], isaret: true }), z.petek(292, 190, { n: 7, h: 112 }), z.etiket(346, 62, 'AÇMA DÜĞMESİ', { bg: P.ember }), z.ok(300, 84, 182, 246, { egri: 0.32, kalin: 3.5 })] },
  { key: 'kullanim-nasil-kapatilir', hedef: U('kombi-nasil-kapatilir'), ton: 'notr',
    alt: 'Bekleme konumundaki kombi ve tamamen kapatmada kullanılan, kombinin altındaki gaz vanası',
    ciz: () => [z.oda(), z.kombi({ x: 110, y: 92, ekran: 'OFF', durum: 'off', isaret: true }), z.yakin(430, 190, 98, z.boru('M300 206H560', '#d8b45c', 22) + z.vana(430, 206, { acik: false, s: 2.6, kol: P.gas }), { hedef: [170, 279] }), z.etiket(430, 326, 'GAZ VANASI', { bg: P.gas })] },
  { key: 'kullanim-kis-modu', hedef: U('kombi-kis-moduna-nasil-alinir'), ton: 'soguk',
    alt: 'Kış modunda kombi: ekranda ısıtma ve sıcak su simgeleri, petek sıcak, dışarıda kar',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 80, y: 92, ekran: '60°', semboller: ['petek', 'musluk'] }), z.petek(262, 190, { n: 8, h: 112 }), z.etiket(330, 58, 'KIŞ MODU', { bg: P.cold, ikon: 'radiator' })] },
  { key: 'kullanim-yaz-modu', hedef: U('kombi-yaz-modunda-nasil-kullanilir'), ton: 'gunes',
    alt: 'Yaz modunda kombi yalnızca sıcak su verir: musluktan sıcak su akar, petekler kapalıdır',
    ciz: () => [z.oda({ pencere: 'gunes' }), z.kombi({ x: 66, y: 92, ekran: '45°', semboller: ['musluk'] }), z.musluk(216, 128), z.petek(332, 198, { n: 6, h: 104, durum: 'kapali' }), z.etiket(360, 60, 'YAZ MODU', { bg: P.warn, ikon: 'tap' })] },
  { key: 'kullanim-basinc-kontrol', hedef: U('kombi-basinci-nasil-kontrol-edilir'), ton: 'notr',
    alt: 'Kombi manometresinde basınç kontrolü: ibre yeşil bölgede, yaklaşık 1,5 bar',
    ciz: () => [z.oda(), z.kombi({ x: 60, y: 92, ekran: '1,5' }), z.manometre(418, 176, 100, 1.5, { etiketler: true }), z.ok(196, 252, 300, 222, { egri: -0.25, renk: P.navy, kalin: 3 })] },
  { key: 'kullanim-sicaklik-ayari', hedef: U('kombi-sicakligi-nasil-ayarlanir'), ton: 'sicak',
    alt: 'Kombi ekranında kalorifer suyu sıcaklığının artı ve eksi tuşlarıyla ayarlanması',
    ciz: () => [zemin(336, 280), z.kombi({ x: 56, y: 116, s: 0.9, ekran: '60°', semboller: ['petek'] }), z.ekran(250, 46, { w: 250, h: 130, metin: '60°', semboller: ['petek'] }), tus(318, 224, '−'), tus(432, 224, '+'), z.ok(352, 224, 398, 224, { renk: P.ember, kalin: 3 }), z.etiket(375, 300, 'KALORİFER SICAKLIĞI', { size: 14 })] },
  { key: 'kullanim-petek-sicakligi', hedef: U('petek-sicakligi-nasil-ayarlanir'), ton: 'sicak',
    alt: 'Petek sıcaklığı ayarı: kombideki ısıtma sıcaklığı yükseldikçe petek daha sıcak çalışır',
    ciz: () => [z.oda({ pencere: 'kar', px: 476 }), z.kombi({ x: 50, y: 92, ekran: '55°', semboller: ['petek'] }), z.termometre(208, 176, { seviye: 0.6 }), z.petek(258, 184, { n: 9, h: 118 })] },
  { key: 'kullanim-oda-termostati', hedef: U('oda-termostati-nasil-kullanilir'), ton: 'notr',
    alt: 'Duvardaki oda termostatı 21 °C’ye ayarlı; termostat kombiye çalış-dur sinyali gönderir',
    ciz: () => [z.oda(), z.termostat(82, 96, { s: 1.6, deger: '21°', dalga: true }), z.ok(268, 176, 404, 176, { renk: P.ember, kesik: true, kalin: 3.4 }), z.etiket(336, 136, 'Çalış, dur'), z.kombi({ x: 438, y: 92, ekran: '60°', semboller: ['alev'] })] },
  { key: 'kullanim-ekonomik', hedef: U('kombi-ekonomik-nasil-kullanilir'), ton: 'yesil',
    alt: 'Ekonomik kullanım: oda termostatı, termostatik vanalı petek ve azalan tüketim grafiği',
    ciz: () => [zemin(330, 300), z.termostat(52, 96, { s: 1.15, deger: '21°' }), z.grafik(196, 92, { w: 196, h: 146 }), z.etiket(294, 290, 'TASARRUF', { bg: P.ok, ikon: 'leaf' }), z.petek(456, 196, { n: 6, h: 108, vana: false }), z.trv(438, 298)] },
  { key: 'kullanim-uzun-sure', hedef: U('kombi-uzun-sure-kullanilmayacaksa'), ton: 'soguk',
    alt: 'Kışın ev uzun süre boş kalacaksa kombi açık kalır; oda termostatı 10–12 °C gibi düşük bir koruma sıcaklığına ayarlanır',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 66, y: 92, semboller: ['kar'] }), z.termostat(236, 104, { deger: '12°' }), z.bavul(338, 320), z.takvim(232, 230, { s: 0.55, ay: 'OCAK', isaret: [3, 4, 5, 6, 7, 8] })] },
  { key: 'kullanim-donma', hedef: U('kombi-donmaya-karsi-nasil-korunur'), ton: 'soguk',
    alt: 'Dondurucu soğukta kombi: ekranda donma koruması simgesi, yalıtılmış borular ve düşük sıcaklık',
    ciz: () => [z.oda({ pencere: 'kar' }), z.boru('M144 300V312H430', '#c3cedb', 22), '<path d="M190 312h230" fill="none" stroke="#8796ab" stroke-width="22" stroke-dasharray="2.5 14" opacity=".75"/>', z.boru('M430 312H470', '#c67a48', 9), z.kombi({ x: 70, y: 92, semboller: ['kar'] }), z.termometre(318, 230, { seviye: 0.1 }), z.kar(390, 140, 1.5, P.cold, 3)] },
  { key: 'kullanim-bakim-zamani', hedef: U('kombi-bakimi-ne-zaman-yapilir'), ton: 'notr',
    alt: 'Kombi bakımı için en uygun dönem: ısıtma sezonu başlamadan önce, ağustos ve eylül ayları; ısıtma sezonu ekimden nisana sürer',
    ciz: () => [zemin(306, 280), z.kombi({ x: 66, y: 76, s: 0.94, ekran: '--' }), z.takvim(262, 66, { s: 1.06, ay: 'EYLÜL', isaret: [7] }), z.etiket(520, 108, 'BAKIM DÖNEMİ', { bg: P.ok }), z.etiket(520, 154, 'ISITMA SEZONU', { bg: P.ember }), yil(216, 262)] },
  { key: 'kullanim-surekli-acik', hedef: U('kombi-surekli-acik-kalmali-mi'), ton: 'notr',
    alt: 'Gün boyu oda termostatının kontrolünde çalışan kombi: saat, termostat ve dengeli oda sıcaklığı',
    ciz: () => [zemin(336, 300), z.saat(126, 150, 66), z.etiket(126, 262, '24 saat', { bg: P.navy3 }), z.kombi({ x: 262, y: 96, ekran: '50°', semboller: ['alev'] }), z.termostat(462, 76, { deger: '21°' }), z.cizgi(446, 236, { w: 140, h: 50, tip: 'sabit', renk: P.ok })] },
  { key: 'kullanim-gece', hedef: U('kombi-gece-kapatilmali-mi'), ton: 'gece',
    alt: 'Gece kombiyi kapatmak yerine oda sıcaklığını 2–4 °C düşürmek: 18 °C’ye ayarlı termostat',
    ciz: () => [z.oda({ pencere: 'gece' }), z.termostat(96, 104, { s: 1.25, deger: '18°' }), z.ok(150, 250, 150, 300, { renk: P.emberL, kalin: 3.5 }), z.kombi({ x: 270, y: 92, ekran: '45°', semboller: ['alev'] })] },
  { key: 'kullanim-yazin', hedef: U('kombi-yazin-kapatilir-mi'), ton: 'gunes',
    alt: 'Yazın kombi kapatılmaz, yaz moduna alınır: sıcak su açık, ısıtma kapalı',
    ciz: () => [z.oda({ pencere: 'gunes' }), z.kombi({ x: 104, y: 92, ekran: '45°', semboller: ['musluk'] }), z.dus(268, 182), z.etiket(352, 258, 'SICAK SU AÇIK', { bg: P.ok }), z.etiket(352, 298, 'ISITMA KAPALI', { bg: P.steel })] },
  { key: 'kullanim-basinc-okunur', hedef: U('kombide-basinc-nasil-okunur'), ton: 'notr',
    alt: 'Manometre nasıl okunur: düşük, normal ve yüksek basınç bölgeleri; ibre yaklaşık 1,5 barda',
    ciz: () => [z.manometre(320, 214, 136, 1.5, { etiketler: true })] },
  { key: 'kullanim-ekran-sembolleri', hedef: U('kombi-ekranindaki-semboller'), ton: 'lacivert',
    alt: 'Kombi ekranında sık görülen semboller: brülör alevi, ısıtma, sıcak su, donma koruması, servis ve arıza',
    ciz: () => [z.rr(34, 34, 572, 332, 14, 'url(#gMetalY)'), z.rr(38, 38, 564, 324, 11, 'url(#gCam)'),
      ...[['alev', 'Alev', '#ff9a5c'], ['petek', 'Isıtma', '#ffffff'], ['musluk', 'Sıcak su', '#8fc4ef'], ['kar', 'Donma koruması', '#b3d4f2'], ['anahtar', 'Servis', '#ffc46b'], ['uyari', 'Arıza', '#ff8a4b']]
        .map(([s, t, c], i) => { const cx = 134 + (i % 3) * 186, cy = 118 + Math.floor(i / 3) * 146; return z.sembol(s, cx, cy, 3.8, c) + z.yazi(cx, cy + 66, t, { size: 16, fill: '#dbe5f2', w: 550 }); })] },
  { key: 'kullanim-su-basinci', hedef: U('kombi-su-basinci-ne-kadar-olmali'), ton: 'notr',
    alt: 'Kombi su basıncı ne kadar olmalı: soğukken yaklaşık 1–1,5 bar, çalışırken ısınan su genleştiği için biraz daha yüksek, yaklaşık 2 bar',
    ciz: () => [zemin(338, 300), z.manometre(176, 196, 96, 1.2), z.manometre(464, 196, 96, 1.9), z.etiket(176, 334, 'SOĞUKKEN ~1–1,5 BAR', { bg: P.cold, size: 13 }), z.etiket(464, 334, 'ÇALIŞIRKEN ~2 BAR', { bg: P.ember, size: 13 }), z.kar(176, 60, 1.1, P.cold, 3), z.alev(464, 84, 0.9, 'turuncu'), z.ok(288, 196, 352, 196, { renk: P.muted, kalin: 3 })] },
  { key: 'kullanim-sicak-su-ayari', hedef: U('kombi-sicak-su-ayari-nasil-yapilir'), ton: 'sicak',
    alt: 'Sıcak su sıcaklığının kombi ekranından ayarlanması: musluk simgesi ve 45 °C',
    ciz: () => [zemin(340, 280), z.ekran(52, 56, { w: 236, h: 132, metin: '45°', semboller: ['musluk'] }), tus(112, 250, '−'), tus(228, 250, '+'), z.musluk(382, 116, { s: 1.5 })] },
  { key: 'kullanim-yogusmali', hedef: U('yogusmali-kombi-nasil-kullanilir'), ton: 'yesil',
    alt: 'Yoğuşmalı kombi: düşük kalorifer sıcaklığında daha verimli çalışır; yoğuşma suyu gider borusundan akar',
    ciz: () => [z.oda(), z.boru('M146 292V306H300V322', '#aebccc', 9), z.kombi({ x: 86, y: 92, ekran: '50°', semboller: ['alev'] }), z.damla(300, 344, 0.6), z.etiket(330, 262, 'YOĞUŞMA SUYU', { bg: P.cold, size: 13 }), z.termometre(300, 176, { seviye: 0.45, renk: P.ok }), z.grafik(384, 82, { w: 196, h: 142, degerler: [94, 84, 74, 66] })] },
];

// ---------------------------------------------------------------------------- A · Petek ve tesisat
const PT = (slug) => KB('petek-ve-kalorifer-tesisati', slug);
const hava = (cx, cy) => z.g(cx, cy, z.rr(-120, -40, 120, 230, 5, 'url(#gTopCold)') + z.st('M-96-24V190M-66-24V190M-36-24V190', P.navy, 2.4, ' opacity=".2"') + z.rr(0, -20, 30, 34, 3, 'url(#gPirinc)') + z.ci(46, -3, 18, '#ffffff', ` stroke="#8796ab" stroke-width="3"`) + z.rr(41, -8, 10, 10, 1.5, P.navy) + z.st('M50-7l42-37', '#8796ab', 7) + z.rr(82, -66, 28, 26, 5, '#1f4472') +
  z.st('M70 18q10 8 4 18M84 12q14 10 6 24', '#7ba4d1', 2.4) + z.damla(62, 62, 1) + z.rr(34, 112, 62, 20, 2, 'url(#gClean)') + z.st('M30 94v36a4 4 0 0 0 4 4h62a4 4 0 0 0 4-4V94', '#5a6b85', 2.4) + z.kabarcik(-60, 0, 9) + z.kabarcik(-30, 24, 6) + z.kabarcik(-80, 34, 7));
const petek = [
  { key: 'petek-nasil-calisir', hedef: PT('petek-nasil-calisir'), ton: 'sicak',
    alt: 'Petek nasıl çalışır: sıcak su üstten girer, ısısını odaya verir ve soğuyarak alttan döner; ısınan hava yükselir',
    ciz: () => [z.oda({ pencere: 'kar', px: 482 }), z.petek(132, 168, { n: 11, h: 134, dalga: false }), z.ok(50, 186, 118, 186, { renk: P.ember }), z.etiket(92, 150, 'SICAK SU', { bg: P.ember, size: 12 }), z.ok(372, 282, 440, 282, { renk: P.cold }), z.etiket(410, 246, 'DÖNÜŞ', { bg: P.cold, size: 12 }), z.ok(196, 150, 176, 60, { renk: P.emberL, kalin: 3.5, egri: 0.2 }), z.ok(250, 150, 250, 50, { renk: P.emberL, kalin: 3.5 }), z.ok(304, 150, 326, 60, { renk: P.emberL, kalin: 3.5, egri: -0.2 })] },
  { key: 'petek-temizligi-nedir', hedef: PT('petek-temizligi-nedir'), ton: 'notr',
    alt: 'Makineli petek temizliği: makine tesisata bağlanır, tortulu su kapalı hortumla kovaya tahliye edilir',
    ciz: () => [z.oda(), z.boru('M160 262C214 262 224 288 284 288', '#5a6b85', 7), z.boru('M480 196C540 196 562 210 566 246', '#5a6b85', 7), z.makine(24, 186), z.petek(306, 184, { n: 8, h: 118, durum: 'altsoguk', dalga: false }), z.kova(526, 226, { kirli: true, s: 0.88 })] },
  { key: 'petek-isinmiyor', hedef: PT('petek-neden-isinmaz'), ton: 'soguk',
    alt: 'Isınmayan petek: soğuk petek, düşük oda sıcaklığı ve nedenini soran işaret',
    ciz: () => [z.oda({ pencere: 'kar' }), z.petek(76, 178, { n: 11, h: 126, durum: 'soguk', karlar: true }), z.termometre(376, 300, { seviye: 0.15 }), z.rozet(376, 128, 'soru', 22)] },
  { key: 'petek-ustten-soguk', hedef: PT('petek-neden-ustten-soguk-kalir'), ton: 'soguk',
    alt: 'Üstten soğuk kalan petek: üst kısımda biriken hava; hava alma tapasından alınarak giderilir',
    ciz: () => [z.oda(), z.petek(96, 172, { n: 10, h: 134, durum: 'ustsoguk', dalga: false }), z.kabarcik(130, 196, 7), z.kabarcik(196, 190, 5), z.kabarcik(250, 200, 6), z.yakin(470, 158, 92, hava(456, 150), { hedef: [314, 186] }), z.etiket(470, 290, 'ÜST KISIM SOĞUK', { bg: P.cold, size: 13 })] },
  { key: 'petek-alttan-soguk', hedef: PT('petek-neden-alttan-soguk-kalir'), ton: 'sicak',
    alt: 'Alttan soğuk kalan petek: alt kısımda biriken tortu ve çamur sıcak suyun dolaşımını engeller',
    ciz: () => [z.oda(), z.petek(96, 172, { n: 10, h: 134, durum: 'altsoguk', dalga: false }), ...Array.from({ length: 14 }, (_, i) => z.ci(104 + i * 15, 290 + (i % 3) * 4, 2.6, '#2c1d0c')),
      z.yakin(480, 182, 92, z.rr(380, 90, 200, 190, 0, 'url(#gDirty)') + Array.from({ length: 16 }, (_, i) => z.ci(410 + (i % 6) * 26, 160 + Math.floor(i / 6) * 30 + (i % 2) * 8, 4 + (i % 3), '#1f1408')).join(''), { hedef: [230, 290] }), z.etiket(480, 318, 'TORTU VE ÇAMUR', { bg: '#c79b5b', size: 13 })] },
  { key: 'petek-yarim-isinir', hedef: PT('petek-neden-yarim-isinir'), ton: 'notr',
    alt: 'Yarım ısınan petek: bir yanı sıcak, diğer yanı soğuk; vana ve tesisat dengesi kontrol edilir',
    ciz: () => [z.oda({ pencere: 'gun' }), z.petek(150, 178, { n: 10, h: 130, durum: 'yari', dalga: false }), z.dalga(164, 166, { n: 3, ara: 30 }), z.kar(312, 146, 1, P.cold, 3), z.rozet(376, 148, 'uyari', 18), z.etiket(258, 82, 'YARIM ISINIYOR', { bg: P.warn })] },
  { key: 'petek-hava-alma', hedef: PT('peteklerde-hava-nasil-olusur'), ton: 'soguk',
    alt: 'Petekten hava alma: hava alma tapası anahtarla açılır, önce hava sonra su gelince kapatılır',
    ciz: () => [z.oda(), z.petek(56, 150, { n: 7, h: 158, durum: 'ustsoguk', dalga: false }), z.yakin(418, 176, 128, hava(398, 158), { hedef: [210, 165] }), z.etiket(418, 342, 'HAVA ALMA', { bg: P.cold })] },
  { key: 'petek-temizlik-belirtileri', hedef: PT('petek-temizligi-ne-zaman-gerekir'), ton: 'notr',
    alt: 'Petek temizliği gerektiğini gösteren belirtiler: alttan soğuk petekler, koyu renkli tesisat suyu ve geç ısınma',
    ciz: () => [zemin(334, 300), z.pano(50, 76, { baslik: 'BELİRTİLER', n: 4, isaretli: 4, s: 1.05 }), z.petek(240, 186, { n: 7, h: 118, durum: 'altsoguk', dalga: false }), z.kova(468, 214, { kirli: true }), z.saat(540, 104, 36)] },
  { key: 'kalorifer-tesisati', hedef: PT('kalorifer-tesisati-nasil-calisir'), ton: 'sicak',
    alt: 'Kalorifer tesisatı: kombiden çıkan sıcak su borularla peteklere gider, soğuyan su kombiye döner',
    ciz: () => [z.st('M84 128 320 40l236 88', P.navy, 3), z.rr(98, 128, 444, 226, 2, '#ffffff', ` stroke="#0b2545" stroke-width="2"`), z.st('M98 241H542', '#8796ab', 1.8),
      z.boru('M150 232V264H284V160H440', P.ember, 6), z.boru('M284 264V338H440', P.ember, 6), z.boru('M166 232V280H268V218H440', '#6d9cc7', 5), z.boru('M268 280V326', '#6d9cc7', 5),
      z.kombi({ x: 122, y: 150, s: 0.46, ekran: '60°', boru: false, baca: false }),
      z.petek(306, 162, { n: 5, h: 54, vana: false, purjor: false, dalga: false }), z.petek(428, 162, { n: 5, h: 54, vana: false, purjor: false, dalga: false }),
      z.petek(306, 278, { n: 5, h: 54, vana: false, purjor: false, dalga: false }), z.petek(428, 278, { n: 5, h: 54, vana: false, purjor: false, dalga: false }),
      z.etiket(180, 326, 'Gidiş', { bg: P.ember, size: 13 }), z.etiket(180, 296, 'Dönüş', { bg: P.cold, size: 13 })] },
  { key: 'sirkulasyon-pompasi', hedef: PT('sirkulasyon-pompasi-nasil-calisir'), ton: 'notr',
    alt: 'Sirkülasyon pompası: tesisat suyunu kombi ile petekler arasında dolaştırır',
    ciz: () => [zemin(332, 280), z.kombi({ x: 30, y: 110, s: 0.62, ekran: '60°', boru: false }), z.pompa(320, 236, { s: 1.4 }), z.petek(476, 196, { n: 6, h: 100, vana: false }), z.etiket(320, 92, 'SİRKÜLASYON POMPASI', { size: 14 })] },
  { key: 'tesisat-suyu', hedef: PT('tesisat-suyu-neden-kirlenir'), ton: 'notr',
    alt: 'Tesisat suyu neden kirlenir: zamanla oluşan demir oksit (pas) ve çamur suyu koyulaştırır; temiz ve kirli su karşılaştırması',
    ciz: () => [zemin(312, 260), z.kova(86, 150, { kirli: false, w: 120, h: 140 }), z.etiket(146, 340, 'TEMİZ', { bg: P.cold }), z.ok(240, 220, 340, 220, { renk: P.muted, kalin: 4 }), z.ik('clock', 270, 160, 40, P.muted, 2.2), z.kova(370, 150, { kirli: true, w: 120, h: 140 }), z.etiket(430, 340, 'PAS VE ÇAMUR', { bg: '#c79b5b' })] },
  { key: 'petek-verimli', hedef: PT('peteklerin-verimli-calismasi'), ton: 'sicak',
    alt: 'Verimli çalışan petek: önü açık, havası alınmış, termostatik vanayla oda sıcaklığına göre ayarlı',
    ciz: () => [z.oda({ pencere: 'kar', px: 474 }), z.petek(188, 184, { n: 9, h: 118, vana: false }), z.trv(170, 300), z.ok(232, 150, 150, 70, { renk: P.emberL, kalin: 3.5, egri: 0.3 }), z.ok(330, 150, 420, 70, { renk: P.emberL, kalin: 3.5, egri: -0.3 }), z.rozet(410, 248, 'ok', 22)] },
  { key: 'petek-vanalari', hedef: PT('petek-vanalari-nasil-calisir'), ton: 'notr',
    alt: 'Petek vanaları: giriş vanası suyu açıp kapatır, dönüş (ayar) vanası debiyi sınırlar, üst köşede hava alma tapası bulunur',
    ciz: () => [zemin(338, 280), z.boru('M140 248V336', '#aebccc', 9), z.boru('M406 248V336', '#aebccc', 9), z.petek(180, 110, { n: 9, h: 150, vana: false, dalga: false }), z.vana(140, 248), z.vana(406, 248, { kol: P.navy3 }), z.etiket(140, 360, 'GİRİŞ VANASI', { size: 13, bg: P.ember }), z.etiket(406, 360, 'DÖNÜŞ VANASI', { size: 13, bg: P.navy3 }), z.etiket(486, 88, 'HAVA ALMA', { size: 13, bg: P.cold }), z.ok(436, 100, 388, 120, { renk: P.cold, kalin: 3 })] },
  { key: 'termostatik-vana', hedef: PT('termostatik-vana-nedir'), ton: 'notr',
    alt: 'Termostatik vana: kafasındaki ayara göre oda sıcaklığını algılar, petekten geçen suyu kendiliğinden kısar ya da açar',
    ciz: () => [zemin(370, 200), z.boru('M60 344H180', '#aebccc', 14), z.trv(230, 334, { s: 3.1, deger: '3' }), z.termometre(430, 236, { seviye: 0.5 }), z.ok(300, 200, 392, 170, { renk: P.ember, kalin: 3.5, egri: -0.2 }), z.etiket(480, 80, 'ODA SICAKLIĞINA GÖRE', { size: 13 })] },
  { key: 'isinma-verimsiz', hedef: PT('isinma-sistemi-neden-verimsiz-calisir'), ton: 'sicak',
    alt: 'Verimsiz ısınma: ısı kaybeden ev, yarım ısınan petek ve artan tüketim',
    ciz: () => [z.ev(64, 124, { kayip: true }), z.petek(382, 214, { n: 6, h: 100, durum: 'yari', dalga: false }), z.grafik(452, 30, { s: 0.8, degerler: [48, 62, 76, 92], renk: P.ember, yon: 'yukari' })] },
];

// ---------------------------------------------------------------------------- A · Enerji verimliliği
const E = (slug) => KB('enerji-verimliligi', slug);
const oda = (x, y, w, h, ad, derece, sicak) => z.rr(x, y, w, h, 0, sicak ? '#fff3ed' : '#f0f5fb', ` stroke="#0b2545" stroke-width="3"`) + z.yazi(x + 20, y + 34, ad, { size: 14, anchor: 'start', fill: P.navy3 }) + z.yazi(x + w - 24, y + h - 26, derece, { size: 34, anchor: 'end', fill: sicak ? P.ember : P.cold, w: 600 }) + z.petek(x + 26, y + h - 66, { n: 4, h: 38, vana: false, purjor: false, dalga: false, durum: sicak ? 'sicak' : 'yari' });
const enerji = [
  { key: 'enerji-dogalgaz', hedef: E('kombi-dogal-gaz-tuketimi-nasil-azaltilir'), ton: 'yesil',
    alt: 'Doğal gaz tüketimini azaltmak: gaz sayacı, düşen tüketim grafiği ve uygun sıcaklığa ayarlı oda termostatı',
    ciz: () => [zemin(326, 290), z.sayac(54, 110), z.grafik(216, 106, { w: 192, h: 144 }), z.termostat(462, 112, { deger: '21°', s: 1.1 }), z.ok(500, 246, 500, 300, { renk: P.ok, kalin: 3.4 })] },
  { key: 'enerji-termostat', hedef: E('oda-termostati-tuketimi-nasil-etkiler'), ton: 'notr',
    alt: 'Oda termostatı ile tüketim: termostat, zaman programı ve ihtiyaç kadar çalışan kombi',
    ciz: () => [zemin(332, 290), z.termostat(56, 96, { s: 1.35, deger: '20°' }), z.saat(306, 186, 68), z.cizgi(438, 150, { w: 150, h: 80, tip: 'nabiz', renk: P.ok })] },
  { key: 'enerji-oda-bazli', hedef: E('termostatik-vana-ile-oda-bazli-isitma'), ton: 'notr',
    alt: 'Termostatik vanayla oda bazlı ısıtma: kat planında her odada farklı sıcaklık ayarı',
    ciz: () => [z.rr(48, 50, 560, 310, 2, P.navy, ' opacity=".1"'), oda(40, 40, 300, 160, 'SALON', '21°', true), oda(340, 40, 260, 160, 'YATAK ODASI', '18°', false), oda(40, 200, 230, 150, 'MUTFAK', '19°', false), oda(270, 200, 330, 150, 'ÇOCUK ODASI', '22°', true)] },
  { key: 'enerji-kapasite', hedef: E('kombi-kapasitesi-nasil-secilir'), ton: 'mor',
    alt: 'Kombi kapasitesi seçimi: evin büyüklüğü, yalıtımı ve ısı ihtiyacı birlikte değerlendirilir',
    ciz: () => [zemin(330, 280), z.evKucuk(86, 316, { s: 1.5 }), z.ik('gauge', 114, 72, 64, P.navy3, 1), z.etiket(146, 362, 'KÜÇÜK EV', { size: 13 }), z.ev(312, 120, { s: 1.05 }), z.ik('gauge', 388, 18, 84, P.ember, 1), z.etiket(428, 362, 'BÜYÜK EV', { size: 13, bg: P.ember })] },
  { key: 'enerji-dis-hava', hedef: E('dis-hava-sensoru-ve-isitma-egrisi'), ton: 'soguk',
    alt: 'Dış hava sensörü ve ısıtma eğrisi: dışarısı soğudukça kombi kalorifer suyunu daha sıcak gönderir, hava ılıdıkça sıcaklığı düşürür',
    ciz: () => [z.rr(0, 0, 150, 400, 0, 'url(#gSkyKar)', ' opacity=".55"'), z.rr(150, 0, 9, 400, 0, '#8796ab'), z.kar(54, 70, 1.2), z.kar(104, 138, 0.8), z.kar(34, 172, 0.7), z.rr(112, 196, 38, 54, 5, 'url(#gGovde)'), z.ci(131, 213, 5, P.ember), z.st('M121 230h20M121 237h20', '#9fb0c5', 1.6), z.etiket(76, 292, 'Sensör', { size: 13, bg: P.ember }),
      z.kart(196, 40, 416, 316), z.st('M246 150H582M246 200H582M246 250H582', '#e6ecf2', 1.2), z.st('M246 80V300H582', '#8796ab', 1.8), z.st('M252 282C340 268 430 220 572 104', P.ember, 4), ...[[300, 268], [400, 228], [500, 164]].map(([x, y]) => z.ci(x, y, 5.5, '#ffffff', ` stroke="${P.ember}" stroke-width="3"`)),
      z.yazi(252, 324, '+15°', { size: 14, anchor: 'start', fill: P.navy3, w: 550 }), z.yazi(580, 324, '−10°', { size: 14, anchor: 'end', fill: P.coldL, w: 550 }), z.yazi(414, 342, 'Dış hava sıcaklığı', { size: 13, fill: P.navy3, w: 500 }), z.yazi(258, 72, 'Kalorifer suyu', { size: 13, anchor: 'start', fill: P.emberL, w: 550 })] },
  { key: 'enerji-isi-kayiplari', hedef: E('isi-kayiplari-nereden-olur'), ton: 'sicak',
    alt: 'Isı kayıpları nereden olur: çatı, dış duvarlar, pencereler ve zemin',
    ciz: () => [z.ev(206, 126, { s: 1.04, kayip: true }), z.etiket(326, 40, 'ÇATI', { bg: P.ember }), z.etiket(104, 186, 'DUVAR', { bg: P.ember }), z.etiket(540, 232, 'PENCERE', { bg: P.ember }), z.etiket(442, 370, 'ZEMİN', { bg: P.emberL })] },
];

// ---------------------------------------------------------------------------- A · Marka rehberleri (genel kombi, doğrulanmış örnek kod)
export const MARKA_KODLARI = { vaillant: 'F.00', demirdokum: 'F.022', baymak: 'E01', bosch: 'EA', buderus: '2E', eca: 'E01', viessmann: '10', ariston: '101', protherm: 'F.00', ferroli: 'A01', airfel: '10-64', alarko: 'E01' };
const MARKA_ADI = { vaillant: 'Vaillant', demirdokum: 'DemirDöküm', baymak: 'Baymak', bosch: 'Bosch', buderus: 'Buderus', eca: 'E.C.A.', viessmann: 'Viessmann', ariston: 'Ariston', protherm: 'Protherm', ferroli: 'Ferroli', airfel: 'Airfel', alarko: 'Alarko' };
const MARKA_TON = ['notr', 'soguk', 'sicak', 'mor', 'yesil', 'gunes'];
const markaDuzen = [
  (kod) => [z.oda(), z.kombi({ x: 60, y: 92, ekran: kod, durum: 'hata' }), z.yakin(318, 178, 84, z.ekran(246, 136, { w: 144, h: 84, metin: kod, renk: '#ff8a4b' }), { hedef: [120, 232] }), z.kilavuz(460, 130, { s: 1.05 })],
  (kod) => [zemin(334, 280), z.ekran(52, 84, { w: 316, h: 176, metin: kod, renk: '#ff8a4b', alt: 'Ekrandaki kod' }), z.kilavuz(436, 92, { s: 1.35 })],
  (kod) => [zemin(334, 280), z.kilavuz(96, 104, { s: 1.4 }), z.kombi({ x: 372, y: 92, ekran: kod, durum: 'hata', isaret: true })],
  (kod) => [z.oda(), z.kombi({ x: 76, y: 92, ekran: kod, durum: 'hata', isaret: true }), z.pano(268, 100, { baslik: 'KONTROL', isaretli: 2 }), z.telefon(476, 112, { ekran: 'kamera', s: 1.12 })],
];
const marka = Object.keys(MARKA_KODLARI).map((slug, i) => ({
  key: `marka-${slug}`, hedef: KB('kombi-markalari', slug), ton: MARKA_TON[i % MARKA_TON.length],
  alt: `${MARKA_ADI[slug]} kombi rehberi için özgün çizim: ekranında ${MARKA_KODLARI[slug]} kodu görünen genel bir duvar tipi kombi ve kullanma kılavuzu (logo içermez)`,
  ciz: () => markaDuzen[i % markaDuzen.length](MARKA_KODLARI[slug]),
}));

// ---------------------------------------------------------------------------- B · Arıza belirtileri
const A = (slug) => KB('kombi-arizalari', slug);
const ariza = [
  ['kombi-sicak-su-vermiyor', 'soguk', 'Kombi sıcak su vermiyor: musluktan soğuk su akıyor, ekranda sıcak su simgesi',
    () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 70, y: 92, ekran: '--', semboller: ['musluk'], durum: 'uyari' }), z.musluk(240, 130, { sicak: false }), z.rozet(370, 100, 'soru', 22)]],
  ['kombi-petekleri-isitmiyor', 'soguk', 'Kombi çalışıyor ama petekleri ısıtmıyor: soğuk petek ve düşük oda sıcaklığı',
    () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 60, y: 92, ekran: '60°', semboller: ['alev'] }), z.petek(236, 186, { n: 8, h: 116, durum: 'soguk', karlar: true }), z.termometre(428, 300, { seviye: 0.15 })]],
  ['kombi-su-eksiltiyor', 'notr', 'Kombi su eksiltiyor: manometre ibresi zamanla düşüyor, bir bağlantıdan su damlıyor',
    () => [z.oda(), z.kombi({ x: 70, y: 92, ekran: '0,8', durum: 'uyari', damla: true }), z.manometre(378, 180, 92, 0.8), z.ok(524, 118, 524, 214, { renk: P.ember, kalin: 5 }), z.damla(524, 262, 1)]],
  ['kombi-basinc-dusuruyor', 'soguk', 'Kombi basınç düşürüyor: manometre ibresi düşük bölgede',
    () => [z.manometre(240, 196, 124, 0.4, { etiketler: true }), z.ok(520, 110, 520, 230, { renk: P.ember, kalin: 6 }), z.damla(520, 300, 1.2)]],
  ['kombi-basinc-yukseltiyor', 'sicak', 'Kombi basınç yükseltiyor: manometre ibresi yüksek bölgede, emniyet ventilinden su damlıyor',
    () => [z.manometre(240, 196, 124, 3.2, { etiketler: true }), z.ok(512, 300, 512, 120, { renk: P.ember, kalin: 6 }), z.tank(548, 220, { s: 0.6 })]],
  ['kombi-ses-yapiyor', 'sicak', 'Kombi ses yapıyor: kombiden yayılan ses dalgaları',
    () => [z.oda({ pencere: 'gece' }), z.kombi({ x: 150, y: 92, ekran: '60°', semboller: ['alev'] }), z.ses(300, 180, { s: 1.4 }), z.ses(126, 180, { s: 1.4, ters: true }), z.etiket(400, 300, 'Tıkırtı, uğultu, çıtırtı', { size: 14 })]],
  ['kombi-calisip-duruyor', 'notr', 'Kombi çalışıp duruyor: alev sık sık yanıp sönüyor',
    () => [zemin(330, 280), z.kombi({ x: 80, y: 96, ekran: '60°', semboller: ['alev'] }), z.alev(330, 180, 1.6, 'turuncu'), z.ok(382, 140, 462, 140, { egri: -0.3, renk: P.navy3 }), z.g(500, 180, z.alev(0, 0, 1.6, 'turuncu'), { op: 0.25 }), z.ok(460, 230, 380, 230, { egri: -0.3, renk: P.navy3 }), z.saat(420, 310, 30)]],
  ['kombi-atesleme-yapmiyor', 'notr', 'Kombi ateşleme yapmıyor: brülörde kıvılcım var ama alev oluşmuyor',
    () => [zemin(320, 260), z.kart(60, 90, 520, 230), z.brulor(130, 220, { alevli: false, kivilcimli: true, s: 1.6, n: 7 }), z.rozet(520, 140, 'hayir', 26)]],
  ['kombi-reset-istiyor', 'sicak', 'Kombi sürekli reset istiyor: ekranda reset simgesi, reset tuşu işaretlenmiş',
    () => [z.oda(), z.kombi({ x: 92, y: 92, semboller: ['reset'], durum: 'hata', isaret: true }), z.ekran(316, 104, { w: 240, h: 132, metin: 'RESET', renk: '#ff8a4b' }), z.ok(308, 262, 182, 258, { renk: P.ember, kalin: 3.4, egri: 0.12 })]],
  ['kombi-su-akitiyor', 'soguk', 'Kombi su akıtıyor: kombinin altından damlayan su ve yerde birikinti',
    () => [z.oda(), z.kombi({ x: 200, y: 92, ekran: '1,0', durum: 'uyari', damla: true }), `<ellipse cx="268" cy="352" rx="86" ry="10" fill="#6fb1ea" opacity=".5"/><ellipse cx="250" cy="350" rx="40" ry="3" fill="#fff" opacity=".35"/>`, z.kova(400, 270, { kirli: false, w: 60, h: 50 })]],
  ['kombi-gec-isitiyor', 'sicak', 'Kombi geç ısıtıyor: petek yavaş ısınıyor, saat ilerliyor',
    () => [z.oda({ pencere: 'kar', px: 496 }), z.saat(110, 150, 58), z.petek(206, 190, { n: 8, h: 112, durum: 'altsoguk', dalga: false }), z.termometre(416, 300, { seviye: 0.4 }), z.ok(456, 284, 456, 206, { renk: P.ember, kalin: 3, kesik: true })]],
  ['kombi-fazla-gaz-yakiyor', 'sicak', 'Kombi fazla gaz yakıyor: hızla dönen gaz sayacı ve artan tüketim grafiği',
    () => [zemin(326, 280), z.sayac(70, 110, { akis: true }), z.grafik(300, 96, { w: 200, h: 150, degerler: [40, 56, 74, 94], renk: P.ember, yon: 'yukari' }), z.alev(560, 300, 1.4, 'turuncu')]],
  ['kombi-hata-kodu-veriyor', 'notr', 'Kombi hata kodu veriyor: ekranda uyarı simgesi ve servis anahtarı',
    () => [z.oda(), z.kombi({ x: 80, y: 92, semboller: ['uyari', 'anahtar'], durum: 'hata' }), z.yakin(400, 180, 104, z.ekran(310, 128, { w: 180, h: 104, semboller: ['uyari', 'anahtar'], metin: '!', renk: '#ff8a4b' }), { hedef: [140, 232] })]],
  ['kombi-alev-algilamiyor', 'notr', 'Kombi alev algılamıyor: alev var ama algılama elektrodu sinyal vermiyor',
    () => [zemin(320, 260), z.kart(60, 90, 520, 230), z.brulor(110, 220, { s: 1.4, n: 7 }), z.st('M460 300V170l-20-14', '#8796ab', 5), z.rr(453, 232, 14, 30, 3, '#ffffff', ' stroke="#8796ab" stroke-width="1.4"'), z.st('M470 170h48', P.ember, 2.6, ' stroke-dasharray="7 7"'), z.rozet(540, 150, 'hayir', 22)]],
  ['kombi-devreye-girmiyor', 'soguk', 'Kombi devreye girmiyor: oda termostatı ısı istiyor ama kombi çalışmıyor',
    () => [z.oda({ pencere: 'kar' }), z.termostat(90, 110, { deger: '22°', dalga: true, s: 1.2 }), z.kombi({ x: 252, y: 92, ekran: '', durum: 'kapali' }), z.rozet(416, 180, 'soru', 22)]],
  ['kombi-surekli-kapaniyor', 'notr', 'Kombi sürekli kapanıyor: ekran tekrar tekrar sönüyor',
    () => [zemin(330, 280), z.kombi({ x: 70, y: 96, ekran: 'OFF', durum: 'kapali' }), ...[0, 1, 2].map((i) => z.g(300 + i * 96, 150, z.ci(0, 0, 34, '#ffffff', ` stroke="${i === 2 ? P.ember : P.steel}" stroke-width="2"`) + z.st('M0-16v14M-11-9a14 14 0 1 0 22 0', i === 2 ? P.ember : P.navy3, 3.2))), z.ok(290, 230, 508, 230, { renk: P.ember })]],
  ['kombi-sicak-su-dalgali', 'sicak', 'Sıcak su dalgalı geliyor: duştan gelen suyun sıcaklığı bir ısınıp bir soğuyor',
    () => [z.oda(), z.dus(80, 180), z.cizgi(300, 140, { w: 250, h: 100, tip: 'dalgali', renk: P.ember }), z.etiket(424, 300, 'Bir sıcak, bir soğuk', { size: 14 })]],
  ['kombi-dusuk-basincta-calismiyor', 'soguk', 'Kombi düşük basınçta çalışmıyor: manometre sıfıra yakın, kombi kendini kilitlemiş',
    () => [z.oda(), z.kombi({ x: 70, y: 92, ekran: '0,3', durum: 'hata' }), z.kilit(236, 164, 1.3, P.ember), z.manometre(424, 186, 100, 0.3, { etiketler: true })]],
  ['kombi-yuksek-basinca-cikiyor', 'sicak', 'Kombi yüksek basınca çıkıyor: manometre kırmızı bölgede, genleşme tankı kontrol edilmeli',
    () => [z.oda(), z.tank(70, 120, { s: 1 }), z.manometre(330, 186, 100, 3.3, { etiketler: true }), z.ok(520, 250, 520, 120, { renk: P.ember, kalin: 5 })]],
  ['kombi-peteklerin-tamamini-isitmiyor', 'soguk', 'Kombi peteklerin tamamını ısıtmıyor: iki petek sıcak, biri soğuk',
    () => [z.oda(), z.petek(60, 200, { n: 6, h: 100 }), z.petek(250, 200, { n: 6, h: 100 }), z.petek(440, 200, { n: 6, h: 100, durum: 'soguk', karlar: true })]],
  ['kombi-kisa-araliklarla-calisiyor', 'notr', 'Kombi kısa aralıklarla çalışıyor: zaman çizgisinde sık açılıp kapanan alev',
    () => [zemin(320, 280), z.cizgi(80, 110, { w: 480, h: 90, tip: 'nabiz', renk: P.ember }), ...[0, 1, 2, 3, 4, 5].map((i) => z.alev(110 + i * 80, 290, 0.8, i % 2 ? 'mavi' : 'turuncu')), z.ik('clock', 300, 318, 40, P.navy3, 1.6)]],
  ['kombi-pompa-sesi', 'notr', 'Kombide pompa sesi: sirkülasyon pompasından gelen uğultu ve tesisattaki hava kabarcıkları',
    () => [zemin(326, 260), z.pompa(320, 210, { s: 1.6, ses: true, oklar: false }), z.kabarcik(140, 180, 9, P.cold), z.kabarcik(506, 176, 9, P.cold), z.kabarcik(530, 150, 6, P.cold), z.kabarcik(120, 152, 5, P.cold)]],
  ['kombi-suyu-isitmadan-devreden-cikiyor', 'soguk', 'Kombi suyu ısıtmadan devreden çıkıyor: alev yanıyor, sonra sönüyor; su soğuk kalıyor',
    () => [zemin(326, 260), z.alev(140, 240, 2, 'turuncu'), z.ok(220, 190, 330, 190, { renk: P.navy3 }), z.g(410, 240, z.alev(0, 0, 2, 'turuncu'), { op: 0.2 }), z.rozet(440, 130, 'hayir', 22), z.termometre(552, 280, { seviye: 0.18 })]],
  ['kombi-sicak-suya-gecmiyor', 'soguk', 'Kombi sıcak suya geçmiyor: üç yollu vana ısıtma konumunda takılı kalmış, musluktan soğuk su akıyor',
    () => [zemin(330, 260), z.boru('M60 200H300V84M300 200V316', '#aebccc', 14), z.rr(264, 168, 72, 64, 4, 'url(#gPirinc)'), z.ci(300, 200, 19, P.navy, ' stroke="#7a5d22" stroke-width="1.5"'), z.st('M282 200H300V182', P.ember, 5), z.rozet(362, 150, 'hayir', 18), z.etiket(150, 156, 'ÜÇ YOLLU VANA', { size: 13 }), z.etiket(196, 96, 'Kalorifer', { size: 13, bg: P.ember }), z.etiket(196, 306, 'Sıcak su', { size: 13, bg: P.cold }), z.musluk(410, 150, { sicak: false })]],
  ['kombi-ekranda-hata-gosteriyor', 'lacivert', 'Kombi ekranda hata gösteriyor: yanıp sönen uyarı simgesi; ekranın fotoğrafını çekmek servise yardımcı olur',
    () => [z.ekran(70, 76, { w: 260, h: 150, semboller: ['uyari'], metin: '!', renk: '#ff8a4b', alt: 'EKRANDA UYARI' }), z.telefon(428, 82, { ekran: 'kamera', s: 1.45 })]],
  ['kombi-elektrik-almiyor', 'notr', 'Kombi elektrik almıyor: fiş prizden çıkmış, ekran kapalı',
    () => [z.oda(), z.kombi({ x: 70, y: 92, ekran: '', durum: 'kapali' }), z.fis(270, 140, { s: 1.2 }), z.rozet(310, 104, 'uyari', 18)]],
  ['kombi-sigorta-attiriyor', 'sicak', 'Kombi sigorta attırıyor: sigorta kutusunda inmiş şalter ve kıvılcım',
    () => [z.oda(), z.kombi({ x: 60, y: 92, ekran: '', durum: 'kapali' }), z.sigortaKutusu(300, 90, { s: 1.15, atik: 2 }), z.kivilcim(470, 96, 1.6), z.rozet(480, 260, 'uyari', 20)]],
  ['kombi-alevi-kesiyor', 'notr', 'Kombi alevi kesiyor: alev giderek küçülüp sönüyor',
    () => [zemin(326, 280), ...[2.2, 1.7, 1.2, 0.7].map((s, i) => z.g(120 + i * 120, 290, z.alev(0, 0, s, 'turuncu'), { op: 1 - i * 0.2 })), z.ok(100, 120, 520, 210, { renk: P.navy3, kesik: true, egri: -0.08 })]],
  ['kombi-asiri-isiniyor', 'sicak', 'Kombi aşırı ısınıyor: termometre kırmızı bölgede, kombiden sıcaklık dalgaları yayılıyor',
    () => [z.oda(), z.kombi({ x: 90, y: 92, ekran: '90°', durum: 'hata', semboller: ['uyari'] }), z.dalga(232, 178, { n: 3, ara: 24, boy: 1.7 }), z.termometre(400, 274, { seviye: 0.95, s: 1.35 }), z.rozet(476, 128, 'uyari', 24)]],
  ['kombi-donma-korumasina-geciyor', 'soguk', 'Kombi donma korumasına geçiyor: ekranda kar tanesi simgesi, dışarıda kar ve düşük sıcaklık',
    () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 80, y: 92, semboller: ['kar'] }), z.kar(274, 178, 2.2, P.cold, 3), z.termometre(376, 268, { seviye: 0.08, s: 1.2 })]],
  ['kombi-yaz-modunda-petekleri-isitiyor', 'gunes', 'Yaz modundaki kombi: ekranda yalnızca musluk simgesi yanıyor ama petek sıcak; dışarıda yaz güneşi',
    () => [z.oda({ pencere: 'gun' }), z.kombi({ x: 50, y: 92, ekran: '45°', semboller: ['musluk'] }), z.petek(236, 196, { n: 7, h: 110, durum: 'sicak' }), z.rozet(410, 150, 'soru', 22)]],
  ['kombi-oda-termostatina-tepki-vermiyor', 'soguk', 'Oda termostatı ısı istiyor ama komut kombiye ulaşmıyor: kesik sinyal çizgisi ve beklemedeki kombi',
    () => [z.oda({ pencere: 'kar', px: 500 }), z.termostat(60, 120, { deger: '23°', dalga: true, s: 1.2 }), z.st('M186 176H300', P.navy3, 3.5, ' stroke-dasharray="9 11"'), z.rozet(243, 176, 'hayir', 18), z.kombi({ x: 320, y: 92, ekran: '20°' })]],
  ['kombi-uzun-sure-kapali-kaldiktan-sonra-calismiyor', 'notr', 'Aylarca kapalı kalan kombi: takvimde geçen aylar, düşmüş basınç ve uyarı veren ekran',
    () => [z.oda(), z.takvim(50, 90, { ay: 'EYLÜL', isaret: [1] }), z.kombi({ x: 236, y: 92, ekran: '0,6', durum: 'uyari' }), z.manometre(520, 238, 60, 0.6)]],
  ['kombi-musluk-kapaninca-calismaya-devam-ediyor', 'sicak', 'Musluk kapalı ama kombi hâlâ sıcak su modunda yanıyor; bataryadan su damlıyor',
    () => [z.oda(), z.kombi({ x: 50, y: 92, ekran: '50°', semboller: ['musluk', 'alev'] }), z.musluk(272, 130, { sicak: true, akis: false, s: 1.6 }), z.rozet(388, 98, 'hayir', 18), z.damla(367, 236, 0.9), z.saat(518, 190, 56)]],
  ['kombi-sicak-su-cok-sicak-geliyor', 'sicak', 'Musluktan yoğun buharla çok sıcak su akıyor; termometre kırmızı bölgede',
    () => [z.oda(), z.musluk(132, 118, { sicak: true, buhar: true, s: 1.7 }), z.termometre(404, 286, { seviye: 0.95, s: 1.45 }), z.rozet(490, 120, 'uyari', 24)]],
  ['kombi-fani-surekli-calisiyor', 'notr', 'Kombinin fanı durmadan dönüyor: yakınlaştırılmış fan çarkı, ses dalgaları ve geçen süre',
    () => [z.oda(), z.kombi({ x: 60, y: 92, ekran: '--' }), z.yakin(410, 176, 96, z.pervane(410, 176, 74), { hedef: [130, 120] }), z.ses(522, 176, { s: 1.2 }), z.saat(566, 318, 26)]],
  ['kombi-pompasi-surekli-calisiyor', 'soguk', 'Gece saatlerinde ısıtma kapalıyken sirkülasyon pompası dönmeye devam ediyor',
    () => [zemin(330, 240), z.ay(540, 70, 24), z.pompa(320, 220, { s: 1.5, ses: true }), z.saat(110, 110, 40)]],
].map(([slug, ton, alt, ciz]) => ({ key: `ariza-${slug.replace(/^kombi-/, '')}`, hedef: A(slug), ton, alt, ciz }));

// ---------------------------------------------------------------------------- D · Hizmet infografikleri
// Başlık 13 karakteri aşarsa ortaya en yakın boşluktan iki satıra bölünür.
const bol = (t) => {
  if (t.length <= 13 || !t.includes(' ')) return [t];
  const bosluklar = [...t.matchAll(/ /g)].map((m) => m.index);
  const i = bosluklar.reduce((a, b) => (Math.abs(b - t.length / 2) < Math.abs(a - t.length / 2) ? b : a));
  return [t.slice(0, i), t.slice(i + 1)];
};
const adim = (i, baslik, icerik) => {
  const x = 22 + i * 152;
  const satir = bol(baslik);
  return z.kart(x, 66, 136, 268) + z.yazi(x + 14, 92, String(i + 1), { size: 17, fill: P.emberL, w: 700, anchor: 'start' }) + z.rr(x, 66, 136, 3, 1.5, P.ember, ` opacity="${1 - i * 0.2}"`) +
    z.g(x + 68, 176, icerik) + satir.map((t, j) => z.yazi(x + 68, (satir.length > 1 ? 286 : 298) + j * 21, t, { size: 15, w: 600 })).join('');
};
/** Kontrol kartı: yeşil devre kartı, röleler, işlemci ve bağlantı uçları */
const kartYuz = (ust) => z.g(0, 0, z.rr(-52, -44, 104, 88, 3, P.navy, ' opacity=".12"') + z.rr(-54, -48, 104, 88, 3, '#1c6f47') + z.st('M-46-6H-20V26M-8 32V4H28M36-38V-8M-46 14h12v18', '#4fae80', 1.2) + z.rr(-46, -40, 20, 16, 1.5, '#0b2545') + z.rr(-22, -40, 20, 16, 1.5, '#0b2545') + z.rr(-14, -12, 22, 22, 1, '#0b2545') + z.st('M-17-8h3M-17-3h3M-17 2h3M-17 7h3M8-8h3M8-3h3M8 2h3M8 7h3', '#c3cedb', 1.2) + z.rr(8, -42, 34, 9, 1, '#e8e4d6') + z.st('M13-37.500h0M20-37.500h0M27-37.500h0M34-37.500h0', '#0b2545', 2.4) + z.ci(-38, 26, 7, '#1f4472', ' stroke="#8796ab" stroke-width="1.4"') + ust);
const mini = {
  telefon: z.g(-28, -58, z.telefon(0, 0, { s: 0.75, ekran: 'wa' })),
  buyutec: z.g(0, 0, z.kombi({ x: -36, y: -66, s: 0.5, ekran: '!', durum: 'hata', boru: false, baca: false }) + z.buyutec(18, 16, { r: 26 })),
  pano: z.pano(-48, -62, { s: 0.72, n: 3, isaretli: 3 }),
  test: z.g(0, 0, z.kombi({ x: -34, y: -70, s: 0.5, ekran: '60°', boru: false, baca: false }) + z.rozet(36, 34, 'ok', 20)),
  damla: z.g(0, 0, z.boru('M-56 0H56', '#c3cedb', 12) + z.vana(0, 0, { s: 1.25 }) + z.damla(-34, 40, 0.75) + z.damla(-34, 66, 0.45)),
  brulor: z.brulor(-56, -10, { s: 0.55, n: 6 }),
  tank: z.g(0, 0, z.tank(-36, -66, { s: 0.6 }) + z.manometre(30, 30, 26, 1.0, { renkli: true })),
  gerilim: kartYuz(z.g(18, -30, z.rr(0, 0, 40, 62, 5, '#e6b93f') + z.rr(5, 7, 30, 18, 2, '#dfe8e0') + z.yazi(20, 21, '230', { size: 12, fill: '#0b2545', w: 700 }) + z.ci(20, 40, 8, '#13315c')) + z.st('M24 32C10 60-22 54-28 14', P.ember, 2.6) + z.st('M52 32C40 74-6 62-6 14', '#0b2545', 2.6)),
  kart: kartYuz(z.buyutec(22, 14, { r: 24 })),
  havya: kartYuz(z.st('M6 2L22-14', '#c3cedb', 3) + z.st('M22-14L36-28', '#8796ab', 7) + z.st('M36-28L56-48', P.navy, 11) + z.st('M40-32L46-38', P.ember, 11) + z.ci(5, 3, 3.4, '#ffffff')),
  makine: z.makine(-60, -78, { s: 0.85 }),
  tortu: z.kova(-40, -50, { w: 80, h: 90, kirli: true }),
  yikama: z.g(0, 0, z.petek(-50, -50, { n: 5, h: 84, durum: 'kapali', dalga: false, vana: false, purjor: false }) + z.ok(-62, 24, -52, 24, { renk: P.cold, kalin: 3 }) + z.st('M-40 48q14-9 28 0t28 0t28 0', P.cold, 2.6) + z.st('M-40 58q14-9 28 0t28 0t28 0', P.cold, 2.6, ' opacity=".5"')),
  hava: z.g(0, 0, z.manometre(-14, 4, 36, 1.5) + z.kabarcik(42, -34, 7) + z.kabarcik(54, -52, 4.5)),
  baglanti: z.g(0, 0, [P.ember, P.gas, '#6d9cc7'].map((c, i) => z.boru(`M-56 ${-34 + i * 34}H56`, c, 8) + z.rr(-10, -43 + i * 34, 20, 18, 2, 'url(#gPirinc)')).join('')),
  rapor: z.pano(-48, -62, { s: 0.72, n: 3, isaretli: 2 }),
  plan: z.g(0, 0, z.pano(-48, -62, { s: 0.72, n: 3, isaretli: 1 }) + z.rozet(40, 44, 'bilgi', 15)),
  cark: z.g(0, 0, z.pervane(-12, -22, 36) + z.rr(-30, 26, 78, 34, 2.5, 'url(#gMetalY)') + z.st('M-30 35h78M-30 43h78M-30 51h78', '#66768c', 1.3)),
};
const hizmet = [
  ['kombi-tamirati', 'sicak', 'Kombi tamirinde dört adım: belirti ve hata kodu alınır, yerinde teşhis yapılır, ücret onaylanır, onarım sonrası test edilir',
    [['Belirti ve kod', mini.telefon], ['Yerinde teşhis', mini.buyutec], ['Ücret onayı', mini.pano], ['Onarım ve test', mini.test]]],
  ['kombi-bakimi', 'yesil', 'Kombi bakımında başlıca işlemler: sızıntı kontrolü, brülör temizliği, genleşme tankı ön basıncı ve çalışma testi',
    [['Sızıntı kontrolü', mini.damla], ['Brülör temizliği', mini.brulor], ['Tank ön basıncı', mini.tank], ['Çalışma testi', mini.test]]],
  ['kombi-revizyonu', 'mor', 'Kombi revizyonu süreci: genel kontrol, parça listesi, onayla yenileme ve test ederek teslim',
    [['Genel kontrol', mini.buyutec], ['Parça listesi', mini.plan], ['Onayla yenileme', mini.cark], ['Test ve teslim', mini.test]]],
  ['kombi-anakart-tamiri', 'notr', 'Kombi anakart tamiri: gerilim ölçümü, kart incelemesi, bileşen onarımı ve bağlantı testi',
    [['Gerilim ölçümü', mini.gerilim], ['Kart incelemesi', mini.kart], ['Bileşen onarımı', mini.havya], ['Bağlantı testi', mini.test]]],
  ['petek-temizligi', 'soguk', 'Makineli petek temizliği: makine banyodaki petekten bağlanır, petekler sökülmeden sırayla basınçlı hava ve suyla yıkanır, kirli su gidere akar, hava alınıp basınç ayarlanır',
    [['Banyodan bağlanır', mini.makine], ['Hava ve su ile yıkama', mini.yikama], ['Kirli su çıkar', mini.tortu], ['Hava ve basınç', mini.hava]]],
  ['kombi-ariza-tespiti', 'notr', 'Kombi arıza tespitinde bakılan noktalar: bağlantılar, yanma gözlemi, basınç ve genleşme tankı, durum raporu',
    [['Bağlantılar', mini.baglanti], ['Yanma gözlemi', mini.brulor], ['Basınç ve tank', mini.tank], ['Durum raporu', mini.rapor]]],
].map(([slug, ton, alt, adimlar]) => ({ key: `hizmet-${slug}`, hedef: `/hizmetler/${slug}/`, ton, alt, ciz: () => adimlar.map(([t, ic], i) => adim(i, t, ic)) }));

const tanimlar = [
  ...bakim.map((x) => ({ ...x, grup: 'A' })), ...kullanim.map((x) => ({ ...x, grup: 'A' })), ...petek.map((x) => ({ ...x, grup: 'A' })), ...enerji.map((x) => ({ ...x, grup: 'A' })), ...marka.map((x) => ({ ...x, grup: 'A' })),
  ...ariza.map((x) => ({ ...x, grup: 'B' })), ...hizmet.map((x) => ({ ...x, grup: 'D' })),
];

/** Tüm sahneler: { key, grup, hedef, alt, ton, svg } */
export const sahneler = tanimlar.map((t) => ({ key: t.key, grup: t.grup, hedef: t.hedef, alt: t.alt, ton: t.ton, svg: z.sahneSvg(t, t.ciz()) }));
export const sahneByKey = Object.fromEntries(sahneler.map((s) => [s.key, s]));
export const sahneByHedef = Object.fromEntries(sahneler.map((s) => [s.hedef, s]));
