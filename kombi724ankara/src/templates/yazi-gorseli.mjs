// Kendi fotoğrafı olmayan blog yazılarının 3D görselleri: kartlarda ve yazının başlığında kullanılır.
// Nesneler scripts/3d/yazilar.py ve esyalar.py ile çizilir. Sosyal medya paylaşım kartları ayrıdır (kapak.mjs, scripts/og-kartlari.mjs).
import { img } from './components.mjs';

const YAZI = {
  'ankara-kis-sartlarinda-verimli-isinma': ['yazi-ev', 'Çatısı karlı ev ve düşük sıcaklık gösteren termometre'],
  'bebekli-evde-kombi-ve-isitma': ['yazi-bebek', 'Petek ve önünde renkli oyuncak halkalar'],
  'dogal-gaz-faturasi-nasil-okunur': ['yazi-sayac', 'Doğal gaz sayacı ve tüketim grafiği olan fatura'],
  'evde-isi-kaybi-nasil-tespit-edilir': ['yazi-kayip', 'Çatısından ve duvarlarından ısı kaçan ev'],
  'kis-oncesi-kombi-bakimi': ['adim-randevu', 'Takvim ve saat'],
  'kis-ortasinda-kombi-bozulursa': ['is-petek', 'Soğuk petek, termometre ve kar tanesi'],
  'kombi-arizasini-servise-nasil-anlatirsiniz': ['adim-talep', 'Telefonda servis yazışması ve konuşma balonları'],
  'kombi-arizasinin-erken-belirtileri': ['is-ariza', 'Ekranında örnek hata kodu yazan kombi ve uyarı işareti'],
  'kombi-fotografi-ve-videosu-nasil-cekilir': ['uc-etiket', 'Kombinin bilgi etiketinin fotoğrafını çeken telefon'],
  'kombi-garantisi-nasil-isler': ['yazi-garanti', 'Kombi ve onay işaretli kalkan'],
  'kombi-hakkinda-dogru-bilinen-yanlislar': ['uc-soru', 'Soru ve onay işaretli iki konuşma balonu'],
  'kombi-kilavuzu-teknik-veriler-nasil-okunur': ['is-sozluk', 'Açık duran teknik kitap'],
  'kombi-kullaniminda-sik-yapilan-hatalar': ['yazi-hata', 'Kombi ve çarpı işareti'],
  'kombi-mi-isi-pompasi-mi': ['yazi-pompa', 'Duvar tipi kombi ve ısı pompası dış ünitesi'],
  'kombi-mi-merkezi-sistem-mi': ['yazi-apartman', 'Duvar tipi kombi ve ortak ısıtma hattı olan apartman'],
  'kombi-model-ve-seri-numarasi-nasil-bulunur': ['is-model', 'Üç farklı renkte duvar tipi kombi'],
  'kombi-onarim-ucreti-neden-cihaz-gorulmeden-soylenemez': ['is-teklif', 'Hesap makinesi ve fiyat etiketi'],
  'kombi-servis-fisi-ve-fatura': ['yazi-belge', 'Servis formu, fatura ve garanti belgesi'],
  'kombi-servisi-cagirmadan-once-kontrol-listesi': ['adim-teshis', 'Ölçü aleti ve işaretlenmiş kontrol listesi'],
  'kombi-servisi-secerken-dikkat-edilecekler': ['uc-arac', 'Kombi 7/24 Ankara servis aracı'],
  'kombi-ve-karbonmonoksit-guvenligi': ['yazi-co', 'Kombi ve karbon monoksit dedektörü'],
  'kombide-ayni-ariza-tekrarliyorsa': ['uc-multimetre', 'Teknisyenin kullandığı dijital ölçü aleti'],
  'kucuk-isyerlerinde-kombi-kullanimi': ['yazi-dukkan', 'Tenteli küçük dükkân ve saat'],
  'oda-termostati-secim-rehberi': ['is-kullanim', 'Duvar tipi kombi ve oda termostatı'],
  'petek-secimi-rehberi': ['yazi-petek', 'Panel petek ve krom havlupan'],
  'tadilatta-kalorifer-tesisati': ['yazi-tadilat', 'Petek, bakır boru ve boya rulosu'],
  'yasli-yakinlarin-evinde-kombi-guvenligi': ['yazi-yasli', 'Büyük rakamlı oda termostatı ve yakın gözlüğü'],
  'yaz-aylarinda-kombi': ['yazi-yaz', 'Duvar tipi kombi ve güneş'],
  'yeni-kombi-ilk-ay-rehberi': ['adim-teslim', 'Çalışan kombi, petek ve onay işareti'],
  'yeni-tasinilan-evde-kombi-kontrolu': ['yazi-tasinma', 'Ev ve anahtarı'],
};
// Listede olmayan yeni yazılar kategorisinin görselini alır
const KATEGORI = {
  'kombi-arizalari': ['is-ariza', 'Kombi ve uyarı işareti'], 'kombi-bakimi': ['is-bakim', 'Takım çantası, anahtar ve onay işareti'], 'kombi-kullanimi': ['is-kullanim', 'Duvar tipi kombi ve oda termostatı'],
  'kombi-parcalari': ['uc-ayrik', 'Parçaları ayrılmış yoğuşmalı kombi'], 'kombi-markalari': ['is-model', 'Üç farklı renkte duvar tipi kombi'], 'petek-temizligi': ['is-petek', 'Petek, termometre ve kar tanesi'],
  'kalorifer-tesisati': ['uc-sistem', 'Kombi, petekler ve tesisat boruları'], 'enerji-verimliligi': ['is-verim', 'Soldan sağa alçalan sütunlar ve para'], 'teknik-bilgiler': ['is-sozluk', 'Açık duran teknik kitap'],
  'kombi-karsilastirmalari': ['is-model', 'Üç farklı renkte duvar tipi kombi'], 'mevsimsel-bakim-rehberleri': ['adim-randevu', 'Takvim ve saat'],
};

const sec = (p) => YAZI[p.slug] || KATEGORI[p.category] || KATEGORI['teknik-bilgiler'];
/** Kart görseli (süs; ekran okuyucuya okunmaz) */
export const yaziKartGorseli = (p, { sizes = '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw', loading } = {}) => img(sec(p)[0], '', { sizes, loading, cls: 'uckapak' });
/** Yazının başlığındaki görsel */
export const yaziBaslikGorseli = (p) => html3d(sec(p));
const html3d = ([ad, alt]) => `<figure class="kb-fig kb-fig--uc kb-fig--kat">${img(ad, `${alt} (3D çizim)`, { loading: 'eager', sizes: '(min-width: 1000px) 520px, 92vw' })}</figure>`;
