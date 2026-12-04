// Özgün sahne çizimleri: tanımlar.
// Çizimler src/templates/sahne.mjs bileşenleriyle elle tasarlanmıştır; fotoğraf, stok görsel veya yapay zekâ çıktısı değildir.
// Gerçek bir marka/modelin çizimi değildir, logo içermez. Ekranda görünen hata kodları yalnızca
// content/hata-kodlari.mjs içinde doğrulanmış kodlardan alınır (tests/check.mjs denetler).
//
// Alanlar: key (dosya adı), grup, hedef (sayfa yolu veya kimlik), alt (açıklama), ton (arka plan), ciz (bileşen listesi)
import * as z from '../src/templates/sahne.mjs';

const { P } = z;
const K = '/kombi-teknik-bilgi-merkezi/';
const KB = (cat, slug) => `${K}${cat}/${slug}/`;
const tus = (x, y, t) => z.ci(x, y + 3, 26, P.navy, ' opacity=".14"') + z.ci(x, y, 26, '#fff', ` stroke="${P.navy}" stroke-width="3"`) + z.yazi(x, y + 10, t, { size: 30 });
const leke = (x, y, r) => z.ci(x, y, r, '#3b3b3b', ' opacity=".2"');
const zemin = (y = 330, w = 260) => z.golge(320, y, w, 12, 0.1);

export const GRUPLAR = {
  A: 'Bilgi merkezi rehberleri',
  B: 'Arıza belirtileri',
  C: 'Hizmet bölgeleri',
  D: 'Hizmet adımları',
  E: 'Ana sayfa',
  F: 'Hata kodu sayfaları',
  G: 'Kurumsal sayfalar',
};

// ---------------------------------------------------------------------------- A · Kombi bakımı
const bakim = [
  { key: 'bakim-nasil-yapilir', hedef: KB('kombi-bakimi', 'kombi-bakimi-nasil-yapilir'), ton: 'notr',
    alt: 'Ön kapağı açılmış kombinin iç parçalarını kontrol eden teknisyen; yanında alet çantası ve bakım kontrol listesi',
    ciz: () => [z.oda({ bitki: 606 }), z.kombi({ x: 80, y: 92, acik: true }), z.teknisyen(280, 350, { poz: 'uzan', alet: 'tornavida' }), z.canta(330, 254, { s: 0.8 }), z.pano(462, 96, { s: 0.85, baslik: 'BAKIM', n: 4, isaretli: 2 })] },
  { key: 'bakimin-onemi', hedef: KB('kombi-bakimi', 'bakimin-onemi'), ton: 'yesil',
    alt: 'Düzenli bakımın üç kazancı: güvenli çalışma, verimli yanma ve daha uzun cihaz ömrü',
    ciz: () => [zemin(332, 200), z.kombi({ x: 262, y: 96 }), z.kalkan(118, 150, 1.6), z.etiket(118, 236, 'GÜVENLİK', { bg: P.ok }), z.grafik(440, 60, { s: 0.72, degerler: [92, 80, 70, 58] }), z.etiket(505, 180, 'VERİM', { bg: P.ok }), z.saat(505, 268, 36), z.etiket(505, 338, 'UZUN ÖMÜR', { bg: P.ok })] },
  { key: 'bakimsiz-sorunlar', hedef: KB('kombi-bakimi', 'bakimsiz-kombide-gorulen-sorunlar'), ton: 'sicak',
    alt: 'Bakımsız kombide görülen sorunlar: gövdede is ve kurum, damlayan bağlantı, ses ve düşen basınç',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 90, y: 92, durum: 'uyari', semboller: ['uyari'], damla: true }), leke(126, 118, 22), leke(170, 140, 14), leke(110, 160, 12), z.ses(226, 150), z.manometre(352, 206, 56, 0.45), z.rozet(398, 146, 'uyari', 20)] },
  { key: 'servis-gelmeden-once', hedef: KB('kombi-bakimi', 'servis-gelmeden-once-yapilacaklar'), ton: 'notr',
    alt: 'Servis gelmeden önce: basıncı kontrol etmek, ekrandaki kodu not almak ve kombinin fotoğrafını çekmek',
    ciz: () => [z.oda({}), z.kombi({ x: 70, y: 92, ekran: '1,2' }), z.kisi(272, 350, { poz: 'el', alet: 'telefon', ters: true, ust: '#3a6ea5', sacTip: 'kisa' }), z.pano(392, 104, { baslik: 'HAZIRLIK', n: 4, isaretli: 3 }), z.bitki(592, 322)] },
  { key: 'bakim-revizyon-farki', hedef: KB('kombi-bakimi', 'kombi-ic-temizligi-ve-revizyon-farki'), ton: 'mor',
    alt: 'Bakım ile revizyon farkı: bakımda temizlik ve kontrol, revizyonda yıpranan parçaların birlikte yenilenmesi',
    ciz: () => [z.kart(24, 24, 284, 352), z.kart(332, 24, 284, 352), z.etiket(166, 64, 'BAKIM', { bg: P.ok }), z.etiket(474, 64, 'REVİZYON', { bg: P.ember }),
      z.kombi({ x: 70, y: 126, s: 0.7, acik: true, baca: false }), z.ik('brush', 186, 150, 70, P.ok, 2.2), z.rozet(230, 300, 'ok', 22),
      z.cark(430, 190, 48), z.cark(512, 262, 32, P.ember), z.tank(526, 108, { s: 0.55 }), z.ik('wrench', 380, 270, 56, P.navy3, 2.2)] },
];

// ---------------------------------------------------------------------------- A · Kombi kullanımı
const U = (slug) => KB('kombi-kullanimi', slug);
const kullanim = [
  { key: 'kullanim-nasil-acilir', hedef: U('kombi-nasil-acilir'), ton: 'sicak',
    alt: 'Kombinin açma düğmesiyle çalıştırılması: ekranda alev simgesi ve kalorifer sıcaklığı görünür',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 104, y: 92, ekran: '60°', semboller: ['alev'], isaret: true }), z.petek(292, 190, { n: 7, h: 112 }), z.etiket(346, 62, 'AÇMA DÜĞMESİ', { bg: P.ember }), z.ok(300, 84, 182, 246, { egri: 0.32, kalin: 3.5 })] },
  { key: 'kullanim-nasil-kapatilir', hedef: U('kombi-nasil-kapatilir'), ton: 'notr',
    alt: 'Bekleme konumundaki kombi ve tamamen kapatmada kullanılan, kombinin altındaki gaz vanası',
    ciz: () => [z.oda({ pencere: 'gun', bitki: 610 }), z.kombi({ x: 90, y: 92, ekran: 'OFF', durum: 'kapali', isaret: true }), z.yakin(352, 222, 74, z.vana(352, 222, { acik: false, s: 2, kol: P.gas }), { hedef: [152, 285] }), z.etiket(352, 122, 'GAZ VANASI', { bg: P.gas })] },
  { key: 'kullanim-kis-modu', hedef: U('kombi-kis-moduna-nasil-alinir'), ton: 'soguk',
    alt: 'Kış modunda kombi: ekranda ısıtma ve sıcak su simgeleri, petek sıcak, dışarıda kar',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 80, y: 92, ekran: '60°', semboller: ['petek', 'musluk'] }), z.petek(262, 190, { n: 8, h: 112 }), z.etiket(330, 58, 'KIŞ MODU', { bg: P.cold, ikon: 'radiator' })] },
  { key: 'kullanim-yaz-modu', hedef: U('kombi-yaz-modunda-nasil-kullanilir'), ton: 'gunes',
    alt: 'Yaz modunda kombi yalnızca sıcak su verir: musluktan sıcak su akar, petekler kapalıdır',
    ciz: () => [z.oda({ pencere: 'gunes' }), z.kombi({ x: 66, y: 92, ekran: '45°', semboller: ['musluk'] }), z.musluk(216, 128), z.petek(332, 198, { n: 6, h: 104, durum: 'kapali' }), z.etiket(360, 60, 'YAZ MODU', { bg: P.warn, ikon: 'tap' })] },
  { key: 'kullanim-basinc-kontrol', hedef: U('kombi-basinci-nasil-kontrol-edilir'), ton: 'notr',
    alt: 'Kombi manometresinde basınç kontrolü: ibre yeşil bölgede, yaklaşık 1,5 bar',
    ciz: () => [z.oda({ zemin: 'karo' }), z.kombi({ x: 60, y: 92, ekran: '1,5' }), z.manometre(418, 176, 100, 1.5, { etiketler: true }), z.ok(196, 252, 300, 222, { egri: -0.25, renk: P.navy, kalin: 3 })] },
  { key: 'kullanim-sicaklik-ayari', hedef: U('kombi-sicakligi-nasil-ayarlanir'), ton: 'sicak',
    alt: 'Kombi ekranında kalorifer suyu sıcaklığının artı ve eksi tuşlarıyla ayarlanması',
    ciz: () => [zemin(336, 280), z.kombi({ x: 56, y: 116, s: 0.9, ekran: '60°', semboller: ['petek'] }), z.ekran(250, 46, { w: 250, h: 130, metin: '60°', semboller: ['petek'] }), tus(318, 224, '−'), tus(432, 224, '+'), z.ok(352, 224, 398, 224, { renk: P.ember, kalin: 3 }), z.etiket(375, 300, 'KALORİFER SICAKLIĞI', { size: 14 })] },
  { key: 'kullanim-petek-sicakligi', hedef: U('petek-sicakligi-nasil-ayarlanir'), ton: 'sicak',
    alt: 'Petek sıcaklığı ayarı: kombideki ısıtma sıcaklığı yükseldikçe petek daha sıcak çalışır',
    ciz: () => [z.oda({ pencere: 'kar', px: 476 }), z.kombi({ x: 50, y: 92, ekran: '55°', semboller: ['petek'] }), z.termometre(208, 176, { seviye: 0.6 }), z.petek(258, 184, { n: 9, h: 118 })] },
  { key: 'kullanim-oda-termostati', hedef: U('oda-termostati-nasil-kullanilir'), ton: 'notr',
    alt: 'Duvardaki oda termostatı 21 °C’ye ayarlı; termostat kombiye çalış-dur sinyali gönderir',
    ciz: () => [z.oda({ bitki: 40 }), z.termostat(104, 104, { s: 1.25, deger: '21°', dalga: true }), z.kisi(302, 350, { poz: 'isaret', ters: true, sacTip: 'topuz', ust: '#7a4bd1' }), z.kombi({ x: 456, y: 92, ekran: '60°', semboller: ['alev'] })] },
  { key: 'kullanim-ekonomik', hedef: U('kombi-ekonomik-nasil-kullanilir'), ton: 'yesil',
    alt: 'Ekonomik kullanım: oda termostatı, termostatik vanalı petek ve azalan tüketim grafiği',
    ciz: () => [zemin(330, 300), z.termostat(52, 96, { s: 1.15, deger: '21°' }), z.grafik(196, 92, { w: 196, h: 146 }), z.etiket(294, 290, 'TASARRUF', { bg: P.ok, ikon: 'leaf' }), z.petek(452, 196, { n: 6, h: 108, vana: false }), z.trv(434, 296), z.yaprak(574, 120, 1.2, -60)] },
  { key: 'kullanim-uzun-sure', hedef: U('kombi-uzun-sure-kullanilmayacaksa'), ton: 'soguk',
    alt: 'Kışın ev uzun süre boş kalacaksa kombi açık kalır; oda termostatı 10–12 °C gibi düşük bir koruma sıcaklığına ayarlanır',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 66, y: 92, semboller: ['kar'] }), z.termostat(236, 104, { deger: '12°' }), z.bavul(338, 320), z.takvim(232, 230, { s: 0.55, ay: 'OCAK', isaret: [3, 4, 5, 6, 7, 8] })] },
  { key: 'kullanim-donma', hedef: U('kombi-donmaya-karsi-nasil-korunur'), ton: 'soguk',
    alt: 'Dondurucu soğukta kombi: ekranda donma koruması simgesi, yalıtılmış borular ve düşük sıcaklık',
    ciz: () => [z.oda({ pencere: 'kar' }), z.boru('M150 296V306H430', '#c3cdd9', 22), z.st('M190 306h230', '#9fb0c4', 22, ' stroke-dasharray="3 9" opacity=".5"'), z.kombi({ x: 70, y: 92, semboller: ['kar'] }), z.termometre(318, 230, { seviye: 0.1 }), z.kar(390, 140, 1.5, P.cold, 3)] },
  { key: 'kullanim-bakim-zamani', hedef: U('kombi-bakimi-ne-zaman-yapilir'), ton: 'gunes',
    alt: 'Kombi bakımı için en uygun dönem: ısıtma sezonu başlamadan önce, yaz sonu ve sonbahar başı',
    ciz: () => [zemin(336, 300), z.takvim(56, 92, { s: 1.2, ay: 'EYLÜL', isaret: [12] }), z.yaprak(270, 80, 1.2, 30, '#e08a3c'), z.yaprak(250, 210, 0.9, -20, '#e03400'), z.yaprak(300, 300, 1, 60, '#e0a030'), z.kombi({ x: 330, y: 92, ekran: '--' }), z.teknisyen(538, 350, { poz: 'tablet', s: 0.95 })] },
  { key: 'kullanim-surekli-acik', hedef: U('kombi-surekli-acik-kalmali-mi'), ton: 'notr',
    alt: 'Gün boyu oda termostatının kontrolünde çalışan kombi: saat, termostat ve dengeli oda sıcaklığı',
    ciz: () => [zemin(336, 300), z.saat(126, 150, 66), z.etiket(126, 268, '24 SAAT', { bg: P.navy3 }), z.kombi({ x: 262, y: 96, ekran: '50°', semboller: ['alev'] }), z.termostat(462, 76, { deger: '21°' }), z.cizgi(446, 236, { w: 140, h: 50, tip: 'sabit', renk: P.ok })] },
  { key: 'kullanim-gece', hedef: U('kombi-gece-kapatilmali-mi'), ton: 'gece',
    alt: 'Gece kombiyi kapatmak yerine oda sıcaklığını 2–4 °C düşürmek: 18 °C’ye ayarlı termostat',
    ciz: () => [z.oda({ pencere: 'gece' }), z.termostat(96, 104, { s: 1.25, deger: '18°' }), z.ok(150, 250, 150, 300, { renk: P.emberL, kalin: 3.5 }), z.kombi({ x: 270, y: 92, ekran: '45°', semboller: ['alev'] })] },
  { key: 'kullanim-yazin', hedef: U('kombi-yazin-kapatilir-mi'), ton: 'gunes',
    alt: 'Yazın kombi kapatılmaz, yaz moduna alınır: sıcak su açık, ısıtma kapalı',
    ciz: () => [z.oda({ pencere: 'gunes', bitki: 40 }), z.kombi({ x: 104, y: 92, ekran: '45°', semboller: ['musluk'] }), z.dus(268, 182), z.etiket(352, 258, 'SICAK SU AÇIK', { bg: P.ok }), z.etiket(352, 298, 'ISITMA KAPALI', { bg: P.steel })] },
  { key: 'kullanim-basinc-okunur', hedef: U('kombide-basinc-nasil-okunur'), ton: 'notr',
    alt: 'Manometre nasıl okunur: düşük, normal ve yüksek basınç bölgeleri; ibre yaklaşık 1,5 barda',
    ciz: () => [z.manometre(320, 214, 136, 1.5, { etiketler: true })] },
  { key: 'kullanim-ekran-sembolleri', hedef: U('kombi-ekranindaki-semboller'), ton: 'lacivert',
    alt: 'Kombi ekranında sık görülen semboller: brülör alevi, ısıtma, sıcak su, donma koruması, servis ve arıza',
    ciz: () => [z.kart(36, 36, 568, 328, { renk: '#071a33', cizgi: '#33547d', golgeli: false }),
      ...[['alev', 'ALEV', '#ff7a45'], ['petek', 'ISITMA', '#7fe0a8'], ['musluk', 'SICAK SU', '#7fc4ff'], ['kar', 'DONMA KORUMASI', '#bfe3ff'], ['anahtar', 'SERVİS', '#ffd166'], ['uyari', 'ARIZA', '#ff7a45']]
        .map(([s, t, c], i) => { const cx = 134 + (i % 3) * 186, cy = 128 + Math.floor(i / 3) * 140; return z.ci(cx, cy, 40, '#0e2a4f') + z.sembol(s, cx, cy, 3.4, c) + z.yazi(cx, cy + 68, t, { size: 15, fill: '#c9d4e5' }); })] },
  { key: 'kullanim-su-basinci', hedef: U('kombi-su-basinci-ne-kadar-olmali'), ton: 'notr',
    alt: 'Kombi su basıncı ne kadar olmalı: soğukken yaklaşık 1–1,5 bar, çalışırken ısınan su genleştiği için biraz daha yüksek, yaklaşık 2 bar',
    ciz: () => [zemin(338, 300), z.manometre(176, 196, 96, 1.2), z.manometre(464, 196, 96, 1.9), z.etiket(176, 334, 'SOĞUKKEN ~1–1,5 BAR', { bg: P.cold, size: 13 }), z.etiket(464, 334, 'ÇALIŞIRKEN ~2 BAR', { bg: P.ember, size: 13 }), z.kar(176, 62, 1.2, P.cold, 3), z.alev(464, 78, 1, 'turuncu'), z.ok(288, 196, 352, 196, { renk: P.muted, kalin: 3 })] },
  { key: 'kullanim-sicak-su-ayari', hedef: U('kombi-sicak-su-ayari-nasil-yapilir'), ton: 'sicak',
    alt: 'Sıcak su sıcaklığının kombi ekranından ayarlanması: musluk simgesi ve 45 °C',
    ciz: () => [zemin(340, 280), z.ekran(52, 56, { w: 236, h: 132, metin: '45°', semboller: ['musluk'] }), tus(112, 250, '−'), tus(228, 250, '+'), z.musluk(372, 116, { s: 1.15 }), z.kart(408, 250, 150, 44, { rx: 14 })] },
  { key: 'kullanim-yogusmali', hedef: U('yogusmali-kombi-nasil-kullanilir'), ton: 'yesil',
    alt: 'Yoğuşmalı kombi: düşük kalorifer sıcaklığında daha verimli çalışır; yoğuşma suyu gider borusundan akar',
    ciz: () => [z.oda({ bitki: 606 }), z.boru('M146 292V306H300V322', '#9fb0c4', 9), z.kombi({ x: 86, y: 92, ekran: '50°', semboller: ['alev'] }), z.damla(300, 296, 0.45, '#7fb0e6'), z.etiket(330, 236, 'YOĞUŞMA SUYU', { bg: P.cold, size: 13 }), z.yaprak(410, 150, 1.5, -40), z.termometre(522, 230, { seviye: 0.45, renk: P.ok })] },
];

// ---------------------------------------------------------------------------- A · Petek ve tesisat
const PT = (slug) => KB('petek-ve-kalorifer-tesisati', slug);
const hava = (cx, cy) => z.g(cx, cy, z.rr(-120, -40, 120, 230, 30, 'url(#gTopCold)') + z.rr(0, -20, 30, 34, 4, '#9fb0c4') + z.ci(46, -3, 18, '#fff', ` stroke="#9fb0c4" stroke-width="4"`) + z.st('M46-3l50-44', P.navy, 9) + z.rr(84, -66, 26, 26, 6, P.navy) +
  z.st('M70 18q10 8 4 18M84 12q14 10 6 24', '#9fb0c4', 3) + z.damla(62, 60, 1, '#5aa0e6') + z.rr(30, 92, 70, 40, 8, '#e8f1fb', ` stroke="#9fb0c4" stroke-width="3"`) + z.rr(34, 112, 62, 18, 4, '#9cc7ec') + z.kabarcik(-60, 0, 9) + z.kabarcik(-30, 24, 6) + z.kabarcik(-80, 34, 7));
const petek = [
  { key: 'petek-nasil-calisir', hedef: PT('petek-nasil-calisir'), ton: 'sicak',
    alt: 'Petek nasıl çalışır: sıcak su üstten girer, ısısını odaya verir ve soğuyarak alttan döner; ısınan hava yükselir',
    ciz: () => [z.oda({ pencere: 'kar', px: 482 }), z.petek(132, 168, { n: 11, h: 134, dalga: false }), z.ok(50, 186, 118, 186, { renk: P.ember }), z.etiket(92, 150, 'SICAK SU', { bg: P.ember, size: 12 }), z.ok(372, 282, 440, 282, { renk: P.cold }), z.etiket(410, 246, 'DÖNÜŞ', { bg: P.cold, size: 12 }), z.ok(196, 150, 176, 60, { renk: '#ef8a5a', kalin: 3.5, egri: 0.2 }), z.ok(250, 150, 250, 50, { renk: '#ef8a5a', kalin: 3.5 }), z.ok(304, 150, 326, 60, { renk: '#ef8a5a', kalin: 3.5, egri: -0.2 })] },
  { key: 'petek-temizligi-nedir', hedef: PT('petek-temizligi-nedir'), ton: 'notr',
    alt: 'Makineli petek temizliği: makine tesisata bağlanır, tortulu su kapalı hortumla kovaya tahliye edilir',
    ciz: () => [z.oda({ zemin: 'karo' }), z.boru('M140 262C200 262 210 286 272 286', P.navy3, 7), z.boru('M480 196C540 196 556 212 566 232', P.navy3, 7), z.makine(24, 186), z.petek(302, 184, { n: 8, h: 118, durum: 'altsoguk', dalga: false }), z.kova(520, 226, { kirli: true, s: 0.85 })] },
  { key: 'petek-isinmiyor', hedef: PT('petek-neden-isinmaz'), ton: 'soguk',
    alt: 'Isınmayan petek: soğuk petek, düşük oda sıcaklığı ve nedenini soran işaret',
    ciz: () => [z.oda({ pencere: 'kar' }), z.kisi(96, 350, { ust: '#b85c38', sacTip: 'uzun', sac: '#3b2618' }), z.petek(196, 184, { n: 9, h: 118, durum: 'soguk', karlar: true }), z.termometre(430, 290, { seviye: 0.15 }), z.rozet(430, 132, 'soru', 22)] },
  { key: 'petek-ustten-soguk', hedef: PT('petek-neden-ustten-soguk-kalir'), ton: 'soguk',
    alt: 'Üstten soğuk kalan petek: üst kısımda biriken hava; hava alma tapasından alınarak giderilir',
    ciz: () => [z.oda({}), z.petek(96, 172, { n: 10, h: 134, durum: 'ustsoguk', dalga: false }), z.kabarcik(130, 196, 7), z.kabarcik(196, 190, 5), z.kabarcik(250, 200, 6), z.yakin(470, 158, 92, hava(456, 150), { hedef: [314, 186] }), z.etiket(470, 290, 'ÜST KISIM SOĞUK', { bg: P.cold, size: 13 })] },
  { key: 'petek-alttan-soguk', hedef: PT('petek-neden-alttan-soguk-kalir'), ton: 'sicak',
    alt: 'Alttan soğuk kalan petek: alt kısımda biriken tortu ve çamur sıcak suyun dolaşımını engeller',
    ciz: () => [z.oda({}), z.petek(96, 172, { n: 10, h: 134, durum: 'altsoguk', dalga: false }), ...Array.from({ length: 14 }, (_, i) => z.ci(104 + i * 15, 286 + (i % 3) * 5, 3, '#5d4325')),
      z.yakin(480, 182, 92, z.rr(380, 90, 200, 190, 0, 'url(#gDirty)') + Array.from({ length: 16 }, (_, i) => z.ci(410 + (i % 6) * 26, 160 + Math.floor(i / 6) * 30 + (i % 2) * 8, 5 + (i % 3), '#3c2a15')).join(''), { hedef: [230, 290] }), z.etiket(480, 318, 'TORTU VE ÇAMUR', { bg: '#7a5230', size: 13 })] },
  { key: 'petek-yarim-isinir', hedef: PT('petek-neden-yarim-isinir'), ton: 'notr',
    alt: 'Yarım ısınan petek: bir yanı sıcak, diğer yanı soğuk; vana ve tesisat dengesi kontrol edilir',
    ciz: () => [z.oda({ pencere: 'gun' }), z.petek(150, 178, { n: 10, h: 130, durum: 'yari', dalga: false }), z.dalga(164, 166, { n: 3, ara: 30 }), z.kar(312, 146, 1, P.cold, 3), z.rozet(376, 148, 'uyari', 18), z.etiket(258, 78, 'YARIM ISINIYOR', { bg: P.navy })] },
  { key: 'petek-hava-alma', hedef: PT('peteklerde-hava-nasil-olusur'), ton: 'soguk',
    alt: 'Petekten hava alma: hava alma tapası anahtarla açılır, önce hava sonra su gelince kapatılır',
    ciz: () => [z.oda({}), z.petek(56, 150, { n: 7, h: 158, durum: 'ustsoguk', dalga: false }), z.yakin(418, 176, 128, hava(398, 158), { hedef: [210, 165] }), z.etiket(418, 342, 'HAVA ALMA', { bg: P.cold })] },
  { key: 'petek-temizlik-belirtileri', hedef: PT('petek-temizligi-ne-zaman-gerekir'), ton: 'notr',
    alt: 'Petek temizliği gerektiğini gösteren belirtiler: alttan soğuk petekler, koyu renkli tesisat suyu ve geç ısınma',
    ciz: () => [zemin(334, 300), z.pano(50, 76, { baslik: 'BELİRTİLER', n: 4, isaretli: 4, s: 1.05 }), z.petek(240, 186, { n: 7, h: 118, durum: 'altsoguk', dalga: false }), z.kova(468, 214, { kirli: true }), z.saat(540, 104, 36)] },
  { key: 'kalorifer-tesisati', hedef: PT('kalorifer-tesisati-nasil-calisir'), ton: 'sicak',
    alt: 'Kalorifer tesisatı: kombiden çıkan sıcak su borularla peteklere gider, soğuyan su kombiye döner',
    ciz: () => [z.golge(320, 362, 250, 12), z.pa('M78 132 320 36l242 96Z', P.navy3), z.rr(98, 128, 444, 230, 6, '#fff', ` stroke="${P.line}" stroke-width="2"`), z.rr(98, 240, 444, 6, 0, P.line),
      z.boru('M150 232V266H520V170H270', P.ember, 7), z.boru('M170 232V280H530V200H300', P.cold, 6),
      z.kombi({ x: 122, y: 150, s: 0.44, ekran: '60°', boru: false, baca: false }),
      z.petek(300, 168, { n: 5, h: 50, vana: false, purjor: false, dalga: false }), z.petek(430, 168, { n: 5, h: 50, vana: false, purjor: false, dalga: false }),
      z.petek(300, 290, { n: 5, h: 50, vana: false, purjor: false, dalga: false }), z.petek(430, 290, { n: 5, h: 50, vana: false, purjor: false, dalga: false }),
      z.boru('M520 266V320H300', P.ember, 7), z.ok(360, 266, 420, 266, { renk: P.ember, kalin: 3 })] },
  { key: 'sirkulasyon-pompasi', hedef: PT('sirkulasyon-pompasi-nasil-calisir'), ton: 'notr',
    alt: 'Sirkülasyon pompası: tesisat suyunu kombi ile petekler arasında dolaştırır',
    ciz: () => [zemin(332, 280), z.kombi({ x: 30, y: 110, s: 0.62, ekran: '60°', boru: false }), z.pompa(320, 236, { s: 1.4 }), z.petek(476, 196, { n: 6, h: 100, vana: false }), z.etiket(320, 92, 'SİRKÜLASYON POMPASI', { size: 14 })] },
  { key: 'tesisat-suyu', hedef: PT('tesisat-suyu-neden-kirlenir'), ton: 'notr',
    alt: 'Tesisat suyu neden kirlenir: zamanla oluşan demir oksit (pas) ve çamur suyu koyulaştırır; temiz ve kirli su karşılaştırması',
    ciz: () => [zemin(312, 260), z.kova(86, 150, { kirli: false, w: 120, h: 140 }), z.etiket(146, 340, 'TEMİZ', { bg: P.cold }), z.ok(240, 220, 340, 220, { renk: P.muted, kalin: 4 }), z.ik('clock', 270, 160, 40, P.muted, 2.2), z.kova(370, 150, { kirli: true, w: 120, h: 140 }), z.etiket(430, 340, 'PAS VE ÇAMUR', { bg: '#7a5230' })] },
  { key: 'petek-verimli', hedef: PT('peteklerin-verimli-calismasi'), ton: 'sicak',
    alt: 'Verimli çalışan petek: önü açık, havası alınmış, termostatik vanayla oda sıcaklığına göre ayarlı',
    ciz: () => [z.oda({ pencere: 'kar', px: 474 }), z.petek(188, 184, { n: 9, h: 118, vana: false }), z.trv(170, 300), z.ok(232, 150, 150, 70, { renk: '#ef8a5a', kalin: 3.5, egri: 0.3 }), z.ok(330, 150, 420, 70, { renk: '#ef8a5a', kalin: 3.5, egri: -0.3 }), z.rozet(410, 248, 'ok', 22)] },
  { key: 'petek-vanalari', hedef: PT('petek-vanalari-nasil-calisir'), ton: 'notr',
    alt: 'Petek vanaları: giriş vanası suyu açıp kapatır, dönüş (ayar) vanası debiyi sınırlar, üst köşede hava alma tapası bulunur',
    ciz: () => [zemin(338, 280), z.boru('M140 248V336', '#9fb0c4', 9), z.boru('M406 248V336', '#9fb0c4', 9), z.petek(180, 110, { n: 9, h: 150, vana: false, dalga: false }), z.vana(140, 248), z.vana(406, 248, { kol: P.navy3 }), z.etiket(140, 360, 'GİRİŞ VANASI', { size: 12 }), z.etiket(406, 360, 'DÖNÜŞ VANASI', { size: 12, bg: P.navy3 }), z.etiket(452, 96, 'HAVA ALMA', { size: 12, bg: P.cold }), z.ok(420, 104, 376, 122, { renk: P.cold, kalin: 3 })] },
  { key: 'termostatik-vana', hedef: PT('termostatik-vana-nedir'), ton: 'notr',
    alt: 'Termostatik vana: kafasındaki ayara göre oda sıcaklığını algılar, petekten geçen suyu kendiliğinden kısar ya da açar',
    ciz: () => [zemin(370, 200), z.boru('M60 344H180', '#9fb0c4', 14), z.trv(230, 334, { s: 3.1, deger: '3' }), z.termometre(430, 236, { seviye: 0.5 }), z.ok(300, 200, 392, 170, { renk: P.ember, kalin: 3.5, egri: -0.2 }), z.etiket(480, 80, 'ODA SICAKLIĞINA GÖRE', { size: 13 })] },
  { key: 'isinma-verimsiz', hedef: PT('isinma-sistemi-neden-verimsiz-calisir'), ton: 'sicak',
    alt: 'Verimsiz ısınma: ısı kaybeden ev, yarım ısınan petek ve artan tüketim',
    ciz: () => [z.ev(64, 124, { kayip: true }), z.petek(382, 214, { n: 6, h: 100, durum: 'yari', dalga: false }), z.grafik(452, 30, { s: 0.8, degerler: [48, 62, 76, 92], renk: P.ember, yon: 'yukari' })] },
];

// ---------------------------------------------------------------------------- A · Enerji verimliliği
const E = (slug) => KB('enerji-verimliligi', slug);
const oda = (x, y, w, h, ad, derece, sicak) => z.rr(x, y, w, h, 0, sicak ? '#fde7dc' : '#e3eefa', ` stroke="${P.navy3}" stroke-width="4"`) + z.yazi(x + 20, y + 34, ad, { size: 14, anchor: 'start', fill: P.navy3 }) + z.yazi(x + w - 24, y + h - 26, derece, { size: 34, anchor: 'end', fill: sicak ? P.ember : P.cold }) + z.petek(x + 26, y + h - 64, { n: 4, h: 36, vana: false, purjor: false, dalga: false, durum: sicak ? 'sicak' : 'ustsoguk' });
const enerji = [
  { key: 'enerji-dogalgaz', hedef: E('kombi-dogal-gaz-tuketimi-nasil-azaltilir'), ton: 'yesil',
    alt: 'Doğal gaz tüketimini azaltmak: gaz sayacı, düşen tüketim grafiği ve uygun sıcaklığa ayarlı oda termostatı',
    ciz: () => [zemin(326, 290), z.sayac(54, 110), z.grafik(216, 106, { w: 192, h: 144 }), z.termostat(462, 112, { deger: '21°', s: 1.1 }), z.yaprak(570, 312, 1.1, -40)] },
  { key: 'enerji-termostat', hedef: E('oda-termostati-tuketimi-nasil-etkiler'), ton: 'notr',
    alt: 'Oda termostatı ile tüketim: termostat, zaman programı ve ihtiyaç kadar çalışan kombi',
    ciz: () => [zemin(332, 290), z.termostat(56, 96, { s: 1.35, deger: '20°' }), z.saat(306, 186, 68), z.cizgi(438, 150, { w: 150, h: 80, tip: 'nabiz', renk: P.ok })] },
  { key: 'enerji-oda-bazli', hedef: E('termostatik-vana-ile-oda-bazli-isitma'), ton: 'notr',
    alt: 'Termostatik vanayla oda bazlı ısıtma: kat planında her odada farklı sıcaklık ayarı',
    ciz: () => [z.rr(44, 48, 556, 308, 8, P.navy, ' opacity=".1"'), oda(40, 40, 300, 160, 'SALON', '21°', true), oda(340, 40, 260, 160, 'YATAK ODASI', '18°', false), oda(40, 200, 230, 150, 'MUTFAK', '19°', false), oda(270, 200, 330, 150, 'ÇOCUK ODASI', '22°', true)] },
  { key: 'enerji-kapasite', hedef: E('kombi-kapasitesi-nasil-secilir'), ton: 'mor',
    alt: 'Kombi kapasitesi seçimi: evin büyüklüğü, yalıtımı ve ısı ihtiyacı birlikte değerlendirilir',
    ciz: () => [zemin(330, 280), z.evKucuk(86, 316, { s: 1.5 }), z.ik('gauge', 120, 70, 70, P.navy3, 2), z.etiket(146, 362, 'KÜÇÜK EV', { size: 13 }), z.ev(312, 120, { s: 1.05 }), z.ik('gauge', 395, 20, 90, P.ember, 2), z.etiket(428, 362, 'BÜYÜK EV', { size: 13, bg: P.ember })] },
  { key: 'enerji-dis-hava', hedef: E('dis-hava-sensoru-ve-isitma-egrisi'), ton: 'soguk',
    alt: 'Dış hava sensörü ve ısıtma eğrisi: dışarısı soğudukça kombi kalorifer suyunu daha sıcak gönderir, hava ılıdıkça sıcaklığı düşürür',
    ciz: () => [z.rr(0, 0, 150, 400, 0, '#dfe6ee'), z.rr(150, 0, 8, 400, 0, '#c3cdd9'), z.kar(60, 70, 1.4, '#fff', 3), z.kar(104, 150, 1, '#fff', 3), z.rr(118, 196, 40, 54, 8, '#fff', ` stroke="${P.navy3}" stroke-width="3"`), z.ci(138, 214, 6, P.ember), z.yazi(138, 240, 'SENSÖR', { size: 8, fill: P.navy3 }), z.termometre(60, 300, { seviye: 0.12 }),
      z.kart(196, 40, 416, 316), z.st('M246 80V300H582', P.navy3, 3), z.st('M252 282C340 268 430 220 572 104', P.ember, 6), ...[[300, 266], [400, 228], [500, 170]].map(([x, y]) => z.ci(x, y, 7, '#fff', ` stroke="${P.ember}" stroke-width="4"`)),
      z.yazi(262, 330, '+15°', { size: 14, anchor: 'start', fill: P.muted }), z.yazi(580, 330, '−10°', { size: 14, anchor: 'end', fill: P.cold }), z.yazi(414, 348, 'DIŞ HAVA SICAKLIĞI', { size: 12, fill: P.muted }), z.yazi(258, 72, 'KALORİFER SUYU', { size: 12, anchor: 'start', fill: P.ember })] },
  { key: 'enerji-isi-kayiplari', hedef: E('isi-kayiplari-nereden-olur'), ton: 'sicak',
    alt: 'Isı kayıpları nereden olur: çatı, dış duvarlar, pencereler ve zemin',
    ciz: () => [z.ev(206, 126, { s: 1.04, kayip: true }), z.etiket(326, 40, 'ÇATI', { bg: P.ember }), z.etiket(104, 186, 'DUVAR', { bg: P.ember }), z.etiket(540, 232, 'PENCERE', { bg: P.ember }), z.etiket(442, 370, 'ZEMİN', { bg: '#ef8a5a' })] },
];

// ---------------------------------------------------------------------------- A · Marka rehberleri (genel kombi, doğrulanmış örnek kod)
export const MARKA_KODLARI = { vaillant: 'F.00', demirdokum: 'F.022', baymak: 'E01', bosch: 'EA', buderus: '2E', eca: 'E01', viessmann: '10', ariston: '101', protherm: 'F.00', ferroli: 'A01', airfel: '10-64', alarko: 'E01' };
const MARKA_ADI = { vaillant: 'Vaillant', demirdokum: 'DemirDöküm', baymak: 'Baymak', bosch: 'Bosch', buderus: 'Buderus', eca: 'E.C.A.', viessmann: 'Viessmann', ariston: 'Ariston', protherm: 'Protherm', ferroli: 'Ferroli', airfel: 'Airfel', alarko: 'Alarko' };
const MARKA_TON = ['notr', 'soguk', 'sicak', 'mor', 'yesil', 'gunes'];
const markaDuzen = [
  (kod) => [z.oda({ bitki: 596 }), z.kombi({ x: 60, y: 92, ekran: kod, durum: 'hata' }), z.yakin(318, 178, 84, z.ekran(246, 136, { w: 144, h: 84, metin: kod, renk: '#ff7a45' }), { hedef: [120, 232] }), z.kilavuz(448, 150, { s: 0.85 }), z.rozet(536, 132, 'bilgi', 18)],
  (kod) => [zemin(334, 280), z.ekran(52, 70, { w: 270, h: 144, metin: kod, renk: '#ff7a45', alt: 'EKRANDAKİ KOD' }), z.kilavuz(106, 230, { s: 0.7 }), z.teknisyen(470, 350, { poz: 'tablet' })],
  (kod) => [zemin(334, 280), z.kilavuz(70, 104, { s: 1.4 }), z.kombi({ x: 330, y: 92, ekran: kod, durum: 'hata' }), z.rozet(484, 126, 'bilgi', 22)],
  (kod) => [z.oda({ zemin: 'karo' }), z.kombi({ x: 76, y: 92, ekran: kod, durum: 'hata', isaret: true }), z.pano(290, 100, { baslik: 'KONTROL', isaretli: 2 }), z.kisi(520, 350, { poz: 'el', alet: 'telefon', ust: '#2f8f8a' })],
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
    () => [z.oda({}), z.kombi({ x: 70, y: 92, ekran: '0,8', durum: 'uyari', damla: true }), z.manometre(388, 170, 88, 0.8), z.ok(470, 96, 470, 168, { renk: P.ember }), z.damla(300, 300, 0.8)]],
  ['kombi-basinc-dusuruyor', 'soguk', 'Kombi basınç düşürüyor: manometre ibresi düşük bölgede',
    () => [z.manometre(240, 196, 124, 0.4, { etiketler: true }), z.ok(520, 110, 520, 230, { renk: P.ember, kalin: 6 }), z.damla(520, 300, 1.2)]],
  ['kombi-basinc-yukseltiyor', 'sicak', 'Kombi basınç yükseltiyor: manometre ibresi yüksek bölgede, emniyet ventilinden su damlıyor',
    () => [z.manometre(240, 196, 124, 3.2, { etiketler: true }), z.ok(512, 300, 512, 120, { renk: P.ember, kalin: 6 }), z.tank(548, 220, { s: 0.6 })]],
  ['kombi-ses-yapiyor', 'sicak', 'Kombi ses yapıyor: kombiden yayılan ses dalgaları',
    () => [z.oda({ pencere: 'gece' }), z.kombi({ x: 150, y: 92, ekran: '60°', semboller: ['alev'] }), z.ses(300, 180, { s: 1.4 }), z.ses(126, 180, { s: 1.4, ters: true }), z.etiket(370, 300, 'TIK · UĞULTU · ÇITIRTI', { size: 13 })]],
  ['kombi-calisip-duruyor', 'notr', 'Kombi çalışıp duruyor: alev sık sık yanıp sönüyor',
    () => [zemin(330, 280), z.kombi({ x: 80, y: 96, ekran: '60°', semboller: ['alev'] }), z.alev(330, 180, 1.6, 'turuncu'), z.ok(382, 140, 462, 140, { egri: -0.3, renk: P.navy3 }), z.g(500, 180, z.alev(0, 0, 1.6, 'turuncu'), { op: 0.25 }), z.ok(460, 230, 380, 230, { egri: -0.3, renk: P.navy3 }), z.saat(420, 310, 30)]],
  ['kombi-atesleme-yapmiyor', 'notr', 'Kombi ateşleme yapmıyor: brülörde kıvılcım var ama alev oluşmuyor',
    () => [zemin(320, 260), z.kart(60, 90, 520, 230), z.brulor(130, 220, { alevli: false, kivilcimli: true, s: 1.6, n: 7 }), z.rozet(520, 140, 'hayir', 26)]],
  ['kombi-reset-istiyor', 'sicak', 'Kombi sürekli reset istiyor: ekranda reset simgesi, kullanıcı reset tuşuna basıyor',
    () => [z.oda({}), z.kombi({ x: 80, y: 92, semboller: ['reset'], durum: 'hata', isaret: true }), z.kisi(300, 350, { poz: 'isaret', ters: true, ust: '#3a6ea5' }), z.ekran(380, 70, { w: 200, h: 110, metin: 'RESET', renk: '#ff7a45' })]],
  ['kombi-su-akitiyor', 'soguk', 'Kombi su akıtıyor: kombinin altından damlayan su ve yerde birikinti',
    () => [z.oda({ zemin: 'karo' }), z.kombi({ x: 200, y: 92, ekran: '1,0', durum: 'uyari', damla: true }), `<ellipse cx="268" cy="352" rx="86" ry="11" fill="#7fb0e6" opacity=".7"/>`, z.kova(400, 270, { kirli: false, w: 60, h: 50 })]],
  ['kombi-gec-isitiyor', 'sicak', 'Kombi geç ısıtıyor: petek yavaş ısınıyor, saat ilerliyor',
    () => [z.oda({ pencere: 'kar' }), z.saat(110, 150, 58), z.petek(220, 190, { n: 8, h: 112, durum: 'altsoguk', dalga: false }), z.termometre(430, 300, { seviye: 0.4 }), z.ok(466, 280, 466, 196, { renk: P.ember, kalin: 3, kesik: true })]],
  ['kombi-fazla-gaz-yakiyor', 'sicak', 'Kombi fazla gaz yakıyor: hızla dönen gaz sayacı ve artan tüketim grafiği',
    () => [zemin(326, 280), z.sayac(70, 110, { akis: true }), z.grafik(300, 96, { w: 200, h: 150, degerler: [40, 56, 74, 94], renk: P.ember, yon: 'yukari' }), z.alev(560, 300, 1.4, 'turuncu')]],
  ['kombi-hata-kodu-veriyor', 'notr', 'Kombi hata kodu veriyor: ekranda uyarı simgesi ve servis anahtarı',
    () => [z.oda({}), z.kombi({ x: 80, y: 92, semboller: ['uyari', 'anahtar'], durum: 'hata' }), z.yakin(400, 180, 104, z.ekran(310, 128, { w: 180, h: 104, semboller: ['uyari', 'anahtar'], metin: '!', renk: '#ff7a45' }), { hedef: [140, 232] })]],
  ['kombi-alev-algilamiyor', 'notr', 'Kombi alev algılamıyor: alev var ama algılama elektrodu sinyal vermiyor',
    () => [zemin(320, 260), z.kart(60, 90, 520, 230), z.brulor(110, 220, { s: 1.4, n: 7 }), z.st('M460 300V170l-20-14', '#5a6b85', 6), z.st('M470 170h60', P.ember, 3, ' stroke-dasharray="8 8"'), z.rozet(540, 150, 'hayir', 22)]],
  ['kombi-devreye-girmiyor', 'soguk', 'Kombi devreye girmiyor: oda termostatı ısı istiyor ama kombi çalışmıyor',
    () => [z.oda({ pencere: 'kar' }), z.termostat(90, 110, { deger: '22°', dalga: true, s: 1.2 }), z.kombi({ x: 270, y: 92, ekran: '', durum: 'kapali' }), z.rozet(410, 110, 'soru', 22)]],
  ['kombi-surekli-kapaniyor', 'notr', 'Kombi sürekli kapanıyor: ekran tekrar tekrar sönüyor',
    () => [zemin(330, 280), z.kombi({ x: 70, y: 96, ekran: 'OFF', durum: 'kapali' }), ...[0, 1, 2].map((i) => z.g(300 + i * 96, 150, z.ci(0, 0, 34, '#fff', ` stroke="${P.navy3}" stroke-width="4"`) + z.st('M0-16v14M-11-9a14 14 0 1 0 22 0', i === 2 ? P.ember : P.navy3, 4), { op: 1 - i * 0.18 })), z.ok(300, 230, 500, 230, { renk: P.ember })]],
  ['kombi-sicak-su-dalgali', 'sicak', 'Sıcak su dalgalı geliyor: duştan gelen suyun sıcaklığı bir ısınıp bir soğuyor',
    () => [z.oda({}), z.dus(80, 180), z.cizgi(300, 140, { w: 250, h: 100, tip: 'dalgali', renk: P.ember }), z.etiket(424, 300, 'SICAK · SOĞUK · SICAK', { size: 13 })]],
  ['kombi-dusuk-basincta-calismiyor', 'soguk', 'Kombi düşük basınçta çalışmıyor: manometre sıfıra yakın, kombi kendini kilitlemiş',
    () => [z.oda({}), z.kombi({ x: 70, y: 92, ekran: '0,3', durum: 'hata' }), z.kilit(150, 50, 1.1, P.ember), z.manometre(410, 186, 100, 0.3, { etiketler: true })]],
  ['kombi-yuksek-basinca-cikiyor', 'sicak', 'Kombi yüksek basınca çıkıyor: manometre kırmızı bölgede, genleşme tankı kontrol edilmeli',
    () => [z.oda({}), z.tank(70, 120, { s: 1 }), z.manometre(330, 186, 100, 3.3, { etiketler: true }), z.ok(520, 250, 520, 120, { renk: P.ember, kalin: 5 })]],
  ['kombi-peteklerin-tamamini-isitmiyor', 'soguk', 'Kombi peteklerin tamamını ısıtmıyor: iki petek sıcak, biri soğuk',
    () => [z.oda({}), z.petek(60, 200, { n: 6, h: 100 }), z.petek(250, 200, { n: 6, h: 100 }), z.petek(440, 200, { n: 6, h: 100, durum: 'soguk', karlar: true })]],
  ['kombi-kisa-araliklarla-calisiyor', 'notr', 'Kombi kısa aralıklarla çalışıyor: zaman çizgisinde sık açılıp kapanan alev',
    () => [zemin(320, 280), z.cizgi(80, 110, { w: 480, h: 90, tip: 'nabiz', renk: P.ember }), ...[0, 1, 2, 3, 4, 5].map((i) => z.alev(110 + i * 80, 290, 0.8, i % 2 ? 'mavi' : 'turuncu')), z.ik('clock', 296, 300, 48, P.navy3, 2.2)]],
  ['kombi-pompa-sesi', 'notr', 'Kombide pompa sesi: sirkülasyon pompasından gelen uğultu ve tesisattaki hava kabarcıkları',
    () => [zemin(326, 260), z.pompa(320, 210, { s: 1.6, ses: true, oklar: false }), z.kabarcik(150, 196, 8, P.cold), z.kabarcik(500, 200, 7, P.cold), z.kabarcik(470, 220, 5, P.cold)]],
  ['kombi-suyu-isitmadan-devreden-cikiyor', 'soguk', 'Kombi suyu ısıtmadan devreden çıkıyor: alev yanıyor, sonra sönüyor; su soğuk kalıyor',
    () => [zemin(326, 260), z.alev(140, 240, 2, 'turuncu'), z.ok(220, 190, 330, 190, { renk: P.navy3 }), z.g(410, 240, z.alev(0, 0, 2, 'turuncu'), { op: 0.2 }), z.rozet(440, 130, 'hayir', 22), z.termometre(552, 280, { seviye: 0.18 })]],
  ['kombi-sicak-suya-gecmiyor', 'soguk', 'Kombi sıcak suya geçmiyor: üç yollu vana ısıtma konumunda takılı kalmış, musluktan soğuk su akıyor',
    () => [zemin(330, 260), z.boru('M60 200H300V100M300 200V300', '#9fb0c4', 14), z.rr(268, 168, 64, 64, 12, P.navy3), z.ci(300, 200, 18, '#fff'), z.st('M300 200V180', P.ember, 5), z.rozet(352, 150, 'hayir', 18), z.etiket(160, 160, 'ÜÇ YOLLU VANA', { size: 13 }), z.musluk(410, 150, { sicak: false })]],
  ['kombi-ekranda-hata-gosteriyor', 'lacivert', 'Kombi ekranda hata gösteriyor: yanıp sönen uyarı simgesi; ekranın fotoğrafını çekmek servise yardımcı olur',
    () => [z.ekran(70, 76, { w: 260, h: 150, semboller: ['uyari'], metin: '!', renk: '#ff7a45', alt: 'EKRANDA UYARI' }), z.ci(200, 150, 112, 'none', ` stroke="${P.emberL}" stroke-width="3" opacity=".35"`), z.telefon(420, 120, { ekran: 'kamera' }), z.rozet(520, 120, 'bilgi', 18)]],
  ['kombi-elektrik-almiyor', 'notr', 'Kombi elektrik almıyor: fiş prizden çıkmış, ekran kapalı',
    () => [z.oda({}), z.kombi({ x: 70, y: 92, ekran: '', durum: 'kapali' }), z.fis(270, 140, { s: 1.2 }), z.rozet(310, 104, 'uyari', 18)]],
  ['kombi-sigorta-attiriyor', 'sicak', 'Kombi sigorta attırıyor: sigorta kutusunda inmiş şalter ve kıvılcım',
    () => [z.oda({}), z.kombi({ x: 60, y: 92, ekran: '', durum: 'kapali' }), z.sigortaKutusu(300, 90, { s: 1.15, atik: 2 }), z.kivilcim(470, 96, 1.6), z.rozet(480, 260, 'uyari', 20)]],
  ['kombi-alevi-kesiyor', 'notr', 'Kombi alevi kesiyor: alev giderek küçülüp sönüyor',
    () => [zemin(326, 280), ...[2.2, 1.7, 1.2, 0.7].map((s, i) => z.g(120 + i * 120, 290, z.alev(0, 0, s, 'turuncu'), { op: 1 - i * 0.2 })), z.ok(100, 120, 520, 210, { renk: P.navy3, kesik: true, egri: -0.08 })]],
  ['kombi-asiri-isiniyor', 'sicak', 'Kombi aşırı ısınıyor: termometre kırmızı bölgede, kombiden sıcaklık dalgaları yayılıyor',
    () => [z.oda({}), z.kombi({ x: 90, y: 92, ekran: '90°', durum: 'hata', semboller: ['uyari'] }), z.dalga(104, 60, { n: 4, ara: 30 }), z.termometre(340, 250, { seviye: 0.95 }), z.rozet(380, 120, 'uyari', 22)]],
  ['kombi-donma-korumasina-geciyor', 'soguk', 'Kombi donma korumasına geçiyor: ekranda kar tanesi simgesi, dışarıda kar ve düşük sıcaklık',
    () => [z.oda({ pencere: 'kar' }), z.kombi({ x: 80, y: 92, semboller: ['kar'] }), z.kar(280, 150, 1.8, P.cold, 3), z.termometre(360, 290, { seviye: 0.08 })]],
  ['kombi-yaz-modunda-petekleri-isitiyor', 'gunes', 'Yaz modundaki kombi: ekranda yalnızca musluk simgesi yanıyor ama petek sıcak; dışarıda yaz güneşi',
    () => [z.oda({ pencere: 'gun' }), z.kombi({ x: 50, y: 92, ekran: '45°', semboller: ['musluk'] }), z.petek(236, 196, { n: 7, h: 110, durum: 'sicak' }), z.rozet(410, 150, 'soru', 22)]],
  ['kombi-oda-termostatina-tepki-vermiyor', 'soguk', 'Oda termostatı ısı istiyor ama komut kombiye ulaşmıyor: kesik sinyal çizgisi ve beklemedeki kombi',
    () => [z.oda({ pencere: 'kar', px: 500 }), z.termostat(60, 120, { deger: '23°', dalga: true, s: 1.2 }), z.st('M186 176H300', P.navy3, 3.5, ' stroke-dasharray="9 11"'), z.rozet(243, 176, 'hayir', 18), z.kombi({ x: 320, y: 92, ekran: '20°' })]],
  ['kombi-uzun-sure-kapali-kaldiktan-sonra-calismiyor', 'notr', 'Aylarca kapalı kalan kombi: takvimde geçen aylar, düşmüş basınç ve uyarı veren ekran',
    () => [z.oda({}), z.takvim(50, 90, { ay: 'EYLÜL', isaret: [1] }), z.kombi({ x: 236, y: 92, ekran: '0,6', durum: 'uyari' }), z.manometre(520, 238, 60, 0.6)]],
  ['kombi-musluk-kapaninca-calismaya-devam-ediyor', 'sicak', 'Musluk kapalı ama kombi hâlâ sıcak su modunda yanıyor; bataryadan su damlıyor',
    () => [z.oda({}), z.kombi({ x: 50, y: 92, ekran: '50°', semboller: ['musluk', 'alev'] }), z.musluk(286, 140, { sicak: true, akis: false }), z.rozet(318, 98, 'hayir', 16), z.damla(346, 232, 0.7), z.saat(520, 240, 42)]],
  ['kombi-sicak-su-cok-sicak-geliyor', 'sicak', 'Musluktan yoğun buharla çok sıcak su akıyor; termometre kırmızı bölgede',
    () => [z.oda({ zemin: 'karo' }), z.musluk(110, 120, { sicak: true, buhar: true }), z.dalga(300, 150, { n: 3, ara: 26 }), z.termometre(400, 300, { seviye: 0.95 }), z.rozet(470, 128, 'uyari', 22)]],
  ['kombi-fani-surekli-calisiyor', 'notr', 'Kombinin fanı durmadan dönüyor: yakınlaştırılmış fan çarkı, ses dalgaları ve geçen süre',
    () => [z.oda({}), z.kombi({ x: 60, y: 92, ekran: '--' }), z.yakin(410, 176, 96, z.cark(410, 176, 52, P.navy3), { hedef: [130, 120] }), z.ses(522, 176, { s: 1.2 }), z.saat(566, 318, 26)]],
  ['kombi-pompasi-surekli-calisiyor', 'soguk', 'Gece saatlerinde ısıtma kapalıyken sirkülasyon pompası dönmeye devam ediyor',
    () => [zemin(330, 240), z.ay(540, 70, 24), z.pompa(320, 220, { s: 1.5, ses: true }), z.saat(110, 110, 40)]],
].map(([slug, ton, alt, ciz]) => ({ key: `ariza-${slug.replace(/^kombi-/, '')}`, hedef: A(slug), ton, alt, ciz }));

// ---------------------------------------------------------------------------- C · İlçeler
const ilceAdi = (ad, extra = '') => z.etiket(30 + (ad.length * 10.5 + 34) / 2, 46, ad, { bg: P.navy, size: 17 }) + extra;
const aksam = () => z.rr(0, 0, 640, 400, 0, 'url(#gSkyAksam)', ' opacity=".55"');
const ilce = [
  { key: 'ilce-kecioren', hedef: '/bolgeler/kecioren-kombi-servisi/', ton: 'gunes', alt: 'Keçiören için çizim: Estergon Kalesi silüeti, apartmanlar ve servis aracı; merkezimiz Keçiören’de',
    ciz: () => [z.gunes(560, 70, 26), z.sehirDokusu(330), z.estergon(320, 280, { s: 0.95 }), z.rr(0, 322, 640, 78, 0, '#c9d3de'), z.arac(380, 300, { s: 0.85 }), ilceAdi('KEÇİÖREN')] },
  { key: 'ilce-cankaya', hedef: '/bolgeler/cankaya-kombi-servisi/', ton: 'soguk', alt: 'Çankaya için çizim: Atakule silüeti ve şehir dokusu',
    ciz: () => [z.sehirDokusu(330, { renk: '#b9c8da' }), z.atakule(250, 330, { s: 0.9 }), z.rr(0, 322, 640, 78, 0, '#c9d3de'), z.agac(420, 330, 1), z.agac(470, 330, 0.8), z.arac(450, 302, { s: 0.7 }), ilceAdi('ÇANKAYA')] },
  { key: 'ilce-yenimahalle', hedef: '/bolgeler/yenimahalle-kombi-servisi/', ton: 'sicak', alt: 'Yenimahalle için çizim: akşamüstü apartman blokları, ağaçlar ve servis aracı',
    ciz: () => [aksam(), z.gunes(140, 230, 40), z.sehirDokusu(334, { isik: true }), z.rr(0, 322, 640, 78, 0, '#c9c3c0'), z.agac(80, 340, 1.1), z.agac(560, 340, 1.2), z.arac(240, 302, { s: 0.8 }), ilceAdi('YENİMAHALLE')] },
  { key: 'ilce-etimesgut', hedef: '/bolgeler/etimesgut-kombi-servisi/', ton: 'gunes', alt: 'Etimesgut için çizim: geniş caddeler boyunca apartmanlar, müstakil evler ve servis aracı',
    ciz: () => [z.gunes(520, 80, 30), z.apartman(40, 140, { w: 110, h: 190 }), z.apartman(170, 170, { w: 90, h: 160 }), z.evKucuk(300, 330, { s: 1.1 }), z.evKucuk(420, 330, { s: 1, cati: '#8c4a33' }), z.agac(540, 330, 1.2), z.rr(0, 322, 640, 78, 0, '#cdd5df'), z.rr(0, 352, 640, 6, 0, '#fff', ' opacity=".7"'), z.arac(380, 302, { s: 0.7 }), ilceAdi('ETİMESGUT')] },
  { key: 'ilce-mamak', hedef: '/bolgeler/mamak-kombi-servisi/', ton: 'notr', alt: 'Mamak için çizim: yamaçlara yayılan evler ve apartmanlar',
    ciz: () => [z.tepe(240, 'url(#gHill)', 70), z.evKucuk(80, 260, { s: 0.8 }), z.evKucuk(170, 240, { s: 0.7, cati: '#8c4a33' }), z.evKucuk(260, 252, { s: 0.75 }), z.apartman(380, 150, { w: 90, h: 130 }), z.apartman(480, 120, { w: 100, h: 160 }), z.rr(0, 322, 640, 78, 0, '#c9d3de'), z.arac(70, 300, { s: 0.75 }), ilceAdi('MAMAK')] },
  { key: 'ilce-sincan', hedef: '/bolgeler/sincan-kombi-servisi/', ton: 'gunes', alt: 'Sincan için çizim: yeni yerleşim blokları, ağaçlar ve servis aracı',
    ciz: () => [z.gunes(110, 90, 28), z.apartman(220, 110, { w: 100, h: 220 }), z.apartman(336, 150, { w: 110, h: 180 }), z.apartman(462, 130, { w: 96, h: 200 }), z.agac(170, 330, 1.1), z.agac(590, 330, 1.1), z.rr(0, 322, 640, 78, 0, '#cdd5df'), z.arac(60, 302, { s: 0.75 }), ilceAdi('SİNCAN')] },
  { key: 'ilce-altindag', hedef: '/bolgeler/altindag-kombi-servisi/', ton: 'notr', alt: 'Altındağ için çizim: tepe üzerinde Ankara Kalesi surları ve kuleleri',
    ciz: () => [z.sehirDokusu(330, { renk: '#c7d2df' }), z.kale(320, 270, { s: 1.05 }), z.rr(0, 322, 640, 78, 0, '#c9d3de'), z.arac(420, 302, { s: 0.75 }), ilceAdi('ALTINDAĞ')] },
  { key: 'ilce-pursaklar', hedef: '/bolgeler/pursaklar-kombi-servisi/', ton: 'yesil', alt: 'Pursaklar için çizim: yeşil alanlar arasında konutlar ve servis aracı',
    ciz: () => [z.tepe(250), z.evKucuk(90, 300, { s: 1.1 }), z.evKucuk(220, 290, { s: 0.95, cati: '#8c4a33' }), z.apartman(360, 150, { w: 100, h: 160 }), z.agac(500, 320, 1.3), z.agac(560, 320, 1), z.rr(0, 322, 640, 78, 0, '#c9d3de'), z.arac(250, 304, { s: 0.7 }), ilceAdi('PURSAKLAR')] },
  { key: 'ilce-golbasi', hedef: '/bolgeler/golbasi-kombi-servisi/', ton: 'soguk', alt: 'Gölbaşı için çizim: Mogan Gölü, sazlıklar, kuşlar ve göl kıyısındaki evler',
    ciz: () => [z.evKucuk(420, 220, { s: 0.8 }), z.evKucuk(500, 214, { s: 0.7, cati: '#8c4a33' }), z.gol(220), z.agac(90, 230, 0.9), ilceAdi('GÖLBAŞI')] },
];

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
  return z.kart(x, 70, 136, 262) + z.ci(x + 68, 70, 20, P.ember, ' stroke="#fff" stroke-width="4"') + z.yazi(x + 68, 77, String(i + 1), { size: 18, fill: '#fff' }) +
    z.g(x + 68, 170, icerik) + satir.map((t, j) => z.yazi(x + 68, (satir.length > 1 ? 282 : 294) + j * 22, t, { size: 15 })).join('') +
    (i < 3 ? z.ok(x + 138, 200, x + 150, 200, { renk: P.ember, kalin: 3 }) : '');
};
const mini = {
  telefon: z.g(-28, -58, z.telefon(0, 0, { s: 0.75, ekran: 'wa' })),
  buyutec: z.g(0, 0, z.kombi({ x: -36, y: -66, s: 0.5, ekran: '!', durum: 'hata', boru: false, baca: false }) + z.buyutec(18, 16, { r: 26 })),
  pano: z.pano(-48, -62, { s: 0.72, n: 3, isaretli: 3 }),
  test: z.g(0, 0, z.kombi({ x: -34, y: -70, s: 0.5, ekran: '60°', boru: false, baca: false }) + z.rozet(36, 34, 'ok', 20)),
  damla: z.g(0, 0, z.boru('M-50 10H50', '#9fb0c4', 12) + z.vana(0, 10) + z.damla(-20, 48, 0.8) + z.buyutec(30, -36, { r: 22 })),
  brulor: z.brulor(-56, -10, { s: 0.55, n: 6 }),
  tank: z.g(0, 0, z.tank(-36, -66, { s: 0.6 }) + z.manometre(30, 30, 26, 1.0, { renkli: true })),
  gerilim: z.g(0, 0, z.rr(-50, -40, 100, 70, 8, '#1d6b3a') + z.rr(-38, -28, 26, 18, 2, '#0f3d21') + z.rr(-4, -28, 18, 18, 2, '#0f3d21') + z.ci(30, 10, 8, '#ffd166') + z.st('M-40 20h70', '#d9b25e', 3) + z.kivilcim(34, -44, 0.9)),
  kart: z.g(0, 0, z.rr(-50, -40, 100, 70, 8, '#1d6b3a') + Array.from({ length: 4 }, (_, i) => z.rr(-40 + i * 22, -26, 14, 10, 1, '#0f3d21')).join('') + z.buyutec(26, 18, { r: 22 })),
  havya: z.g(0, 0, z.rr(-50, -30, 100, 60, 8, '#1d6b3a') + z.st('M10-10l40-40', '#5a6b85', 7) + z.st('M50-50l12-12', P.ember, 7) + z.ci(6, -6, 5, '#d9d9d9')),
  makine: z.makine(-60, -78, { s: 0.85 }),
  tortu: z.kova(-40, -50, { w: 80, h: 90, kirli: true }),
  yikama: z.g(0, 0, z.petek(-50, -50, { n: 5, h: 84, durum: 'kapali', dalga: false, vana: false, purjor: false }) + z.st('M-60 46q30-18 60 0t60 0', '#5aa0e6', 5)),
  hava: z.g(0, 0, z.manometre(-14, 4, 36, 1.5) + z.damla(44, -30, 0.7)),
  baglanti: z.g(0, 0, z.boru('M-56-30H56', P.ember, 10) + z.boru('M-56 0H56', P.gas, 10) + z.boru('M-56 30H56', P.cold, 10) + z.buyutec(30, -6, { r: 22 })),
  rapor: z.pano(-48, -62, { s: 0.72, n: 3, isaretli: 2 }),
  plan: z.g(0, 0, z.pano(-48, -62, { s: 0.72, n: 3, isaretli: 1 }) + z.cark(40, 40, 20, P.ember)),
  cark: z.g(0, 0, z.cark(-16, -8, 34) + z.cark(34, 34, 22, P.ember)),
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
  ['petek-temizligi', 'soguk', 'Makineli petek temizliği: makine bağlanır, tortu çözülür, petekler basınçlı suyla yıkanır, hava alınıp basınç ayarlanır',
    [['Makine bağlanır', mini.makine], ['Tortu çözülür', mini.tortu], ['Basınçlı yıkama', mini.yikama], ['Hava ve basınç', mini.hava]]],
  ['kombi-ariza-tespiti', 'notr', 'Kombi arıza tespitinde bakılan noktalar: bağlantılar, yanma gözlemi, basınç ve genleşme tankı, durum raporu',
    [['Bağlantılar', mini.baglanti], ['Yanma gözlemi', mini.brulor], ['Basınç ve tank', mini.tank], ['Durum raporu', mini.rapor]]],
].map(([slug, ton, alt, adimlar]) => ({ key: `hizmet-${slug}`, hedef: `/hizmetler/${slug}/`, ton, alt, ciz: () => adimlar.map(([t, ic], i) => adim(i, t, ic)) }));

// ---------------------------------------------------------------------------- E · Ana sayfa
const anaSayfa = [
  { key: 'ana-rota-calismiyor', hedef: 'ana:rota:0', ton: 'soguk', alt: 'Çalışmayan kombi: ekranda uyarı, dışarıda kar',
    ciz: () => [z.oda({ pencere: 'kar', px: 400 }), z.kombi({ x: 150, y: 92, s: 1.05, semboller: ['uyari'], durum: 'hata' }), z.rozet(300, 96, 'uyari', 26)] },
  { key: 'ana-rota-bakim', hedef: 'ana:rota:1', ton: 'yesil', alt: 'Bakım zamanı: ön kapağı açık kombi ve teknisyen',
    ciz: () => [z.oda({ bitki: 590 }), z.kombi({ x: 150, y: 92, acik: true }), z.teknisyen(380, 350, { poz: 'uzan', alet: 'tornavida' })] },
  { key: 'ana-rota-petek', hedef: 'ana:rota:2', ton: 'soguk', alt: 'Isınmayan petek ve kar tanesi',
    ciz: () => [z.oda({ pencere: 'kar', px: 470 }), z.petek(120, 160, { n: 12, h: 146, durum: 'soguk', karlar: true })] },
  { key: 'ana-rota-kod', hedef: 'ana:rota:3', ton: 'lacivert', alt: 'Kombi ekranında hata kodu',
    ciz: () => [z.ekran(120, 90, { w: 400, h: 210, metin: 'F.28', renk: '#ff7a45', alt: 'EKRANDAKİ KOD' })] },
  { key: 'ana-rota-su', hedef: 'ana:rota:4', ton: 'notr', alt: 'Su damlatan kombi ve düşük basınç gösteren manometre',
    ciz: () => [z.oda({ zemin: 'karo' }), z.kombi({ x: 100, y: 92, ekran: '0,5', durum: 'uyari', damla: true }), z.manometre(430, 180, 104, 0.5)] },
  { key: 'ana-rota-ucret', hedef: 'ana:rota:5', ton: 'gunes', alt: 'Ücretin işlemden önce bildirilmesi: onaylı iş listesi',
    ciz: () => [zemin(340, 220), z.pano(150, 70, { s: 1.4, baslik: 'İŞLEM LİSTESİ', n: 4, isaretli: 4 }), z.rozet(470, 150, 'ok', 40), z.etiket(470, 260, 'ÖNCE BİLGİ, SONRA İŞLEM', { size: 13, bg: P.ok })] },
  { key: 'ana-surec-talep', hedef: 'ana:surec:0', ton: 'yesil', alt: 'Servis talebi: telefonla arama, WhatsApp mesajı veya online servis kaydı',
    ciz: () => [zemin(330, 260), z.telefon(110, 110, { ekran: 'ara' }), z.telefon(280, 90, { ekran: 'wa', s: 1.12 }), z.telefon(460, 110, { ekran: 'form' })] },
  { key: 'ana-surec-randevu', hedef: 'ana:surec:1', ton: 'gunes', alt: 'Ön bilgi ve randevu: takvimde işaretli gün ve saat',
    ciz: () => [zemin(336, 260), z.takvim(130, 96, { s: 1.4, ay: 'RANDEVU', isaret: [8] }), z.saat(470, 196, 72)] },
  { key: 'ana-surec-teshis', hedef: 'ana:surec:2', ton: 'notr', alt: 'Yerinde teşhis: kombiyi kontrol eden ve ücret bilgisini tabletten paylaşan teknisyen',
    ciz: () => [z.oda({}), z.kombi({ x: 120, y: 92, ekran: '60°', semboller: ['alev'] }), z.teknisyen(380, 350, { poz: 'tablet' }), z.rozet(470, 130, 'bilgi', 22)] },
  { key: 'ana-surec-teslim', hedef: 'ana:surec:3', ton: 'sicak', alt: 'İşlem, test ve teslim: sıcak petekler ve onay işareti',
    ciz: () => [z.oda({ pencere: 'kar', px: 480 }), z.kombi({ x: 60, y: 92, ekran: '60°', semboller: ['alev', 'musluk'] }), z.petek(236, 186, { n: 9, h: 118 }), z.rozet(430, 110, 'ok', 30)] },
];

// ---------------------------------------------------------------------------- F · Hata kodu akışı (332 sayfada ortak)
const kodAkisi = [
  { key: 'kod-ariza', hedef: 'kod:ariza', ton: 'sicak', alt: 'Arıza: kombi ekranında hata kodu görünür',
    ciz: () => [z.oda({}), z.kombi({ x: 110, y: 92, semboller: ['uyari'], durum: 'hata', isaret: true }), z.ci(170, 232, 70, 'none', ` stroke="${P.ember}" stroke-width="3" opacity=".3"`), z.rozet(330, 130, 'uyari', 30), z.ekran(380, 160, { w: 200, h: 104, metin: '!', renk: '#ff7a45' })] },
  { key: 'kod-sebep', hedef: 'kod:sebep', ton: 'notr', alt: 'Sebebi: büyüteçle incelenen kombi iç parçaları',
    ciz: () => [zemin(336, 220), z.kombi({ x: 150, y: 92, acik: true }), z.buyutec(330, 150, { r: 62 }), z.cark(470, 250, 36), z.ik('search', 450, 70, 40, P.navy3, 2.4)] },
  { key: 'kod-siz', hedef: 'kod:siz', ton: 'yesil', alt: 'Siz ne yapabilirsiniz: basıncı kontrol etmek ve kılavuzdaki güvenli adımları uygulamak',
    ciz: () => [z.oda({}), z.manometre(150, 176, 82, 1.5), z.kisi(330, 350, { poz: 'isaret', ters: true, ust: '#2f8f8a', sacTip: 'uzun' }), z.kilavuz(430, 150, { s: 0.9 })] },
  { key: 'kod-biz', hedef: 'kod:biz', ton: 'gunes', alt: 'Ekiplerimiz gelsin baksın: servis aracı, alet çantası ve teknisyen',
    ciz: () => [z.rr(0, 322, 640, 78, 0, '#cdd5df'), z.apartman(420, 120, { w: 130, h: 210 }), z.arac(30, 290, { s: 0.92 }), z.teknisyen(330, 350, { poz: 'el', alet: 'anahtar' }), z.canta(360, 278, { s: 0.6 })] },
];

// ---------------------------------------------------------------------------- G · Kurumsal sayfalar
const kurumsal = [
  { key: 'sayfa-404', hedef: '/404.html', ton: 'notr', alt: 'Aranan sayfa bulunamadı: ekranında 404 yazan kombi ve büyüteçle bakan teknisyen',
    ciz: () => [z.oda({}), z.ekran(90, 70, { w: 250, h: 140, metin: '404', renk: '#ffd166' }), z.teknisyen(470, 350, { poz: 'isaret', ters: true }), z.buyutec(370, 270, { r: 34 })] },
  { key: 'sayfa-servis-kaydi', hedef: '/servis-kaydi/', ton: 'sicak', alt: 'Online servis kaydı: telefondaki form, takvim ve onay listesi',
    ciz: () => [zemin(336, 260), z.telefon(110, 110, { ekran: 'form', s: 1.2 }), z.takvim(260, 104, { ay: 'SERVİS', isaret: [11] }), z.pano(450, 90, { n: 4, isaretli: 3 })] },
  { key: 'sayfa-iletisim', hedef: '/iletisim/', ton: 'soguk', alt: 'İletişim: telefon, WhatsApp mesajı, konum işareti ve servis aracı',
    ciz: () => [z.rr(0, 322, 640, 78, 0, '#cdd5df'), z.telefon(80, 96, { ekran: 'ara' }), z.balon(180, 80, { metin: 'Merhaba!', w: 130, h: 54 }), z.ik('pin', 400, 40, 110, P.ember, 2), z.arac(360, 300, { s: 0.9 })] },
  { key: 'sayfa-hizmetler', hedef: '/hizmetler/', ton: 'sicak', alt: 'Hizmetlerimiz: çalışan kombi, ısınan petek ve alet çantasıyla teknisyen',
    ciz: () => [z.oda({ pencere: 'kar', px: 500 }), z.kombi({ x: 60, y: 92, ekran: '60°', semboller: ['alev'] }), z.petek(236, 196, { n: 7, h: 110 }), z.teknisyen(452, 350, { poz: 'el', alet: 'anahtar' }), z.canta(500, 292, { s: 0.6 })] },
  { key: 'sayfa-hata-kodlari', hedef: '/kombi-hata-kodlari/', ton: 'lacivert', alt: 'Hata kodu merkezi: kombi ekranındaki kod, üretici kılavuzu ve büyüteç',
    ciz: () => [z.ekran(60, 96, { w: 300, h: 160, metin: 'F.28', renk: '#ff7a45', alt: 'EKRANDAKİ KOD' }), z.kilavuz(410, 110, { s: 1.05 }), z.buyutec(520, 270, { r: 44 })] },
  { key: 'sayfa-hakkimizda', hedef: '/hakkimizda/', ton: 'gunes', alt: 'Ekibimiz: Keçiören’deki merkezimizden yola çıkan teknisyenler, servis aracı ve alet çantası',
    ciz: () => [z.estergon(548, 300, { s: 0.6 }), z.rr(0, 322, 640, 78, 0, '#cdd5df'), z.arac(24, 290, { s: 0.92 }), z.teknisyen(300, 350, { poz: 'tablet' }), z.teknisyen(392, 350, { poz: 'el', alet: 'anahtar', ten: P.skin2 }), z.canta(440, 290, { s: 0.6 })] },
];

const tanimlar = [
  ...bakim.map((x) => ({ ...x, grup: 'A' })), ...kullanim.map((x) => ({ ...x, grup: 'A' })), ...petek.map((x) => ({ ...x, grup: 'A' })), ...enerji.map((x) => ({ ...x, grup: 'A' })), ...marka.map((x) => ({ ...x, grup: 'A' })),
  ...ariza.map((x) => ({ ...x, grup: 'B' })), ...ilce.map((x) => ({ ...x, grup: 'C' })), ...hizmet.map((x) => ({ ...x, grup: 'D' })),
  ...anaSayfa.map((x) => ({ ...x, grup: 'E' })), ...kodAkisi.map((x) => ({ ...x, grup: 'F' })), ...kurumsal.map((x) => ({ ...x, grup: 'G' })),
];

/** Tüm sahneler: { key, grup, hedef, alt, ton, svg } */
export const sahneler = tanimlar.map((t) => ({ key: t.key, grup: t.grup, hedef: t.hedef, alt: t.alt, ton: t.ton, svg: z.sahneSvg(t, t.ciz()) }));
export const sahneByKey = Object.fromEntries(sahneler.map((s) => [s.key, s]));
export const sahneByHedef = Object.fromEntries(sahneler.map((s) => [s.hedef, s]));
