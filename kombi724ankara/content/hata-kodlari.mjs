import { BRAND_SLUGS } from '../src/content/markalar.mjs';
// Kombi hata kodları kütüphanesi.
//
// KURAL: Yalnızca üreticinin kendi yayımladığı belgeden doğrulanan kodlar listelenir.
// Her tablo belirli model(ler)e ait kaynağı gösterir; aynı markanın başka modellerinde
// kodların anlamı farklı olabilir. Açıklamalar kaynaktaki tanımın özgün, sadeleştirilmiş
// Türkçe ifadesidir. "user" alanı yalnızca kullanıcının güvenle yapabileceği kontrolleri içerir.
// Doğrulanmış kaynağı bulunamayan markalarda kod uydurulmaz (verified: false).
//
// part: ilgili parça sayfası (content/parcalar) kısa adı

const SAFE_PRESSURE = 'Basınç göstergesini kontrol edin; soğuk kombide 1–1,5 bar aralığına kullanma kılavuzundaki doldurma musluğuyla getirilebilir.';
const SAFE_GAS = 'Gaz vanasının açık olduğundan ve evdeki diğer gazlı cihazların (ocak gibi) çalıştığından emin olun; ardından bir kez reset deneyin.';
const SAFE_RESET = 'Bir kez reset deneyin. Kod tekrar ederse kombiyi kullanmaya zorlamayın.';
const SERVICE = 'Teknik servis gerektirir; cihazın iç aksamına müdahale etmeyin.';

export const brands = [
  {
    slug: 'vaillant',
    name: 'Vaillant',
    verified: true,
    intro:
      'Vaillant kombiler arıza kodlarını “F.” ile başlayan iki basamaklı kodlarla gösterir (örneğin F.28). Aynı kod mantığı Vaillant Grubu’na ait bazı markalarda da kullanılır; yine de kodun anlamını kendi modelinizin kılavuzundan doğrulayın.',
    sources: [
      { title: 'Vaillant ecoTEC intro montaj ve bakım kılavuzu (8000037569_02), Ek C “Arıza kodları”', url: 'https://www.vaillant.com.tr/downloads/ecotec-intro-0020289236-08-2753413.pdf', models: 'ecoTEC intro (VUW)' },
    ],
    codes: [
      { code: 'F.00', meaning: 'Gidiş suyu sıcaklık sensörü devresinde kesinti', causes: 'Sensör fişi gevşek, sensör arızalı veya kablo demetinde kopukluk', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'F.01', meaning: 'Dönüş suyu sıcaklık sensörü devresinde kesinti', causes: 'Sensör fişi gevşek, sensör arızalı veya kablo demetinde kopukluk', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'F.10', meaning: 'Gidiş suyu sıcaklık sensöründe kısa devre', causes: 'Sensör veya kablosu arızalı, kablo demetinde kısa devre', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.11', meaning: 'Dönüş suyu sıcaklık sensöründe kısa devre', causes: 'Sensör veya kablosu arızalı, kablo demetinde kısa devre', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.13', meaning: 'Boyler (depolu sıcak su) sıcaklık sensöründe kısa devre', causes: 'Boyler sensörü, kablo demeti veya bağlantı kablosu arızalı', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'F.20', meaning: 'Sıcaklık sınırlayıcı emniyet kapatması', causes: 'Gidiş/dönüş sensörü arızası, şasi bağlantısı hatası veya ateşleme devresinde kaçak deşarj', user: SAFE_RESET, part: 'limit-termostat' },
      { code: 'F.22', meaning: 'Tesisat basıncı çok düşük, kombide su az veya yok', causes: 'Tesisatta su eksikliği, su basıncı sensörü veya kablosu arızası', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: 'F.23', meaning: 'Emniyet kapatması: gidiş ve dönüş arasındaki sıcaklık farkı çok büyük', causes: 'Pompa bloke veya düşük güçte, kombide hava, sensör bağlantıları karışmış', user: SERVICE, part: 'sirkulasyon-pompasi' },
      { code: 'F.24', meaning: 'Emniyet kapatması: sıcaklık çok hızlı yükseliyor', causes: 'Pompa bloke, kombide hava, tesisat basıncı düşük, çek valf bloke veya yanlış monte', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: 'F.25', meaning: 'Emniyet kapatması: atık gaz sıcaklığı çok yüksek', causes: 'Atık gaz limit termostatı fişi gevşek veya kablo demetinde kesinti', user: SERVICE, part: 'baca-sistemi' },
      { code: 'F.27', meaning: 'Sahte alev: brülör kapalıyken alev sinyali algılanıyor', causes: 'Elektronik kartta nemlenme veya arıza, gaz valfinin sızdırması', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'F.28', meaning: 'Ateşleme başarısız (çalışmaya başlarken)', causes: 'Gaz vanası kapalı, gaz giriş basıncı düşük, gaz hattında hava, yoğuşma gideri tıkalı, gaz armatürü/ateşleme sistemi arızası, topraklama hatası, baca tıkanıklığı', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: 'F.29', meaning: 'Çalışma sırasında alev sönüyor', causes: 'Gaz girişi kesildi, atık gaz geri dönüşü, topraklama hatası, ateşleme teklemesi, yoğuşma gideri veya baca tıkanıklığı', user: SAFE_GAS, part: 'iyonizasyon-elektrodu' },
      { code: 'F.32', meaning: 'Fan arızası', causes: 'Fan fişi gevşek, kablo demeti kopuk, fan bloke, Hall sensörü veya elektronik arızası', user: SERVICE, part: 'fan-motoru' },
      { code: 'F.33', meaning: 'Yanma havası / atık gaz sisteminde basınç kaybı çok yüksek', causes: 'Baca veya hava kanalı tıkalı ya da kısmen kapalı, fan arızası, yanlış CO₂ ayarı, rüzgâr kaynaklı karşı basınç', user: SERVICE, part: 'baca-sistemi' },
      { code: 'F.46', meaning: 'Soğuk su sensöründe kısa devre', causes: 'Soğuk su sensörü veya kablo demeti arızalı', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'F.49', meaning: 'eBUS iletişim arızası', causes: 'eBUS bağlantısında kısa devre, aşırı yük veya ters kutup bağlantı (oda termostatı/kumanda hattı)', user: 'Oda termostatının veya kumandanın bağlantısında yakın zamanda değişiklik yapıldıysa servise bildirin.', part: 'elektronik-ana-kart' },
      { code: 'F.61', meaning: 'Gaz armatürü (yakıt kumanda vanası) arızası', causes: 'Gaz armatürü kablo bağlantısı, gaz armatürü veya elektronik kart arızası', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.62', meaning: 'Gaz armatürünün kapanmasında gecikme', causes: 'Gaz armatürü, elektronik kart veya ateşleme elektrodu arızası', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.63', meaning: 'EEPROM (bellek) arızası', causes: 'Elektronik kart arızası', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.64', meaning: 'Elektronik / sıcaklık sensörü arızası', causes: 'Gidiş veya dönüş sensöründe kısa devre, elektronik kart arızası', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.65', meaning: 'Elektronikte aşırı ısınma', causes: 'Dış ısı etkisi veya elektronik kart arızası', user: 'Kombinin çevresindeki havalandırma açıklıklarının kapanmadığından emin olun.', part: 'elektronik-ana-kart' },
      { code: 'F.67', meaning: 'Alev sinyali tutarsız', causes: 'Alev sinyali hatası, elektronik kart arızası, atık gaz yolunda sorun', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'F.68', meaning: 'Alev sinyali kararsız', causes: 'Gaz hattında hava, düşük gaz basıncı, yanlış hava/gaz oranı, atık gaz geri dönüşü, yoğuşma gideri tıkalı', user: SAFE_GAS, part: 'alev-algilama-sistemi' },
      { code: 'F.70', meaning: 'Geçersiz cihaz kodu (DSN)', causes: 'Cihaz tipi numarası ayarlanmamış veya hatalı (genellikle kart değişiminden sonra)', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.71', meaning: 'Gidiş suyu sıcaklık sensörü sabit değer bildiriyor', causes: 'Sensör yanlış konumda veya arızalı', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.72', meaning: 'Gidiş / dönüş sıcaklık sensörü arızası', causes: 'Gidiş veya dönüş sensörü arızalı', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.73', meaning: 'Su basıncı sensörü sinyali hatalı (çok düşük)', causes: 'Kablo demetinde kısa devre veya kesinti, basınç sensörü arızası', user: SERVICE, part: 'su-basinc-sensoru' },
      { code: 'F.74', meaning: 'Su basıncı sensörü sinyali hatalı (çok yüksek)', causes: 'Kablo demetinde kısa devre veya kesinti, basınç sensörü arızası', user: SERVICE, part: 'su-basinc-sensoru' },
      { code: 'F.75', meaning: 'Pompa arızası veya su eksikliği', causes: 'Su basıncı sensörü veya pompa arızası, tesisat basıncı düşük, kombide su az, sistemde hava', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: 'F.76', meaning: 'Termik kapatma düzeneği (termik sigorta) arızası', causes: 'Termik sigorta tetiklenmiş veya arızalı; eşanjör kaçağı ihtimali kontrol edilir', user: SERVICE, part: 'ana-esanjor' },
      { code: 'F.77', meaning: 'Atık gaz klapesi veya yoğuşma suyu pompası arızası', causes: 'Klape geri bildirimi yok veya klape/yoğuşma pompası arızalı', user: SERVICE, part: 'yogusma-gideri' },
      { code: 'F.83', meaning: 'NTC sıcaklık dalgalanması hatası', causes: 'Tesisat basıncı düşük, sensörün boruya teması yok, kombide su az', user: SAFE_PRESSURE, part: 'ntc-sensoru' },
      { code: 'F.84', meaning: 'Gidiş ve dönüş sensörü sıcaklık farkı tutarsız', causes: 'Sensörler yanlış monte edilmiş veya karıştırılmış', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.85', meaning: 'Gidiş ve dönüş sensörleri yanlış borulara monte edilmiş', causes: 'Sensörler aynı veya yanlış boruya takılmış', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.86', meaning: 'Harici emniyet kapatması', causes: 'Limit termostat ayarı, sapma yapan gidiş sensörü, bloke üç yollu vana veya yoğuşma pompası arızası', user: SERVICE, part: 'limit-termostat' },
    ],
  },
  {
    slug: 'demirdokum',
    name: 'DemirDöküm',
    verified: true,
    intro:
      'DemirDöküm’ün güncel yoğuşmalı kombileri arıza kodlarını “F.” ile başlayan kodlarla gösterir. Bazı yeni modellerde kodlar üç basamaklıdır (örneğin F.028). Aşağıdaki tablolar DemirDöküm’ün yayımladığı Nitromix kılavuzlarına dayanır.',
    sources: [
      { title: 'DemirDöküm Nitromix P 24/28/35 NG montaj ve bakım kılavuzu (0020309469_02), Ek C “Arıza kodları”', url: 'https://www.demirdokum.com.tr/downloads/products-1/nitromix-mk-0020309469-02-2557204.pdf', models: 'Nitromix P 24 / 28 / 35 NG' },
      { title: 'DemirDöküm Nitromix Ioni kullanma kılavuzu (8000012394_02), Ek A “Arıza kodları”', url: 'https://demirdokum.com.tr/downloads/kullanma-klavuzu-2951233.pdf', models: 'Nitromix Ioni' },
    ],
    codes: [
      { code: 'F.022', meaning: 'Kombide su yok, su az ya da su basıncı çok düşük (Nitromix Ioni)', causes: 'Isıtma sisteminde su eksikliği', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: 'F.028', meaning: 'Başlatma sırasında alev algılanmadı; beş başarısız ateşleme denemesinden sonra arıza (Nitromix Ioni)', causes: 'Gaz kesme vanası kapalı veya ateşleme sorunu', user: 'Gaz kesme vanasının açık olduğunu kontrol edin; reset tuşunu 3 saniyeden uzun basılı tutun (üretici en fazla 3 tekrar öneriyor). Sorun sürerse servis çağırın.', part: 'atesleme-elektrodu' },
      { code: 'F.281', meaning: 'Alev stabilizasyon süresi içinde söndü (Nitromix Ioni)', causes: 'Gaz beslemesi veya yanma sorunu', user: 'F.028 ile aynı: gaz vanasını kontrol edin, en fazla 3 kez reset deneyin; sürerse servis çağırın.', part: 'alev-algilama-sistemi' },
      { code: 'F.00', meaning: 'Gidiş suyu sıcaklık sensörü devresinde kesinti (Nitromix P)', causes: 'Sensör fişi gevşek veya sensör/kablo arızası', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'F.01', meaning: 'Dönüş suyu sıcaklık sensörü devresinde kesinti (Nitromix P)', causes: 'Sensör fişi gevşek veya sensör/kablo arızası', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'F.10', meaning: 'Gidiş suyu sıcaklık sensöründe kısa devre (Nitromix P)', causes: 'Sensör veya kablo demeti arızası', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.11', meaning: 'Dönüş suyu sıcaklık sensöründe kısa devre (Nitromix P)', causes: 'Sensör veya kablo demeti arızası', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.20', meaning: 'Sıcaklık sınırlayıcı emniyet kapatması (Nitromix P)', causes: 'Sıcaklık sensörü arızası veya aşırı ısınma', user: SAFE_RESET, part: 'limit-termostat' },
      { code: 'F.22', meaning: 'Kombide su çok az veya yok (Nitromix P)', causes: 'Tesisat basıncı düşük, su basıncı sensörü arızası', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: 'F.23', meaning: 'Gidiş–dönüş sıcaklık farkı çok büyük (Nitromix P)', causes: 'Pompa bloke, kombide hava', user: SERVICE, part: 'sirkulasyon-pompasi' },
      { code: 'F.26', meaning: 'Gaz armatürü adım motoru arızası (Nitromix P)', causes: 'Adım motoru bağlantısı veya motor arızası', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.27', meaning: 'Sahte alev algılanıyor (Nitromix P)', causes: 'Elektronik kartta nemlenme, gaz valfinde sızdırma', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'F.28', meaning: 'Ateşleme başarısız (Nitromix P)', causes: 'Gaz vanası kapalı, gaz hattında hava, gaz basıncı düşük, ateşleme veya gaz armatürü arızası', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: 'F.29', meaning: 'Çalışma sırasında alev sönüyor (Nitromix P)', causes: 'Gaz girişi kesildi, atık gaz geri dönüşü, topraklama veya ateşleme sorunu', user: SAFE_GAS, part: 'iyonizasyon-elektrodu' },
      { code: 'F.32', meaning: 'Fan arızası (Nitromix P)', causes: 'Fan fişi gevşek, fan bloke veya elektronik arıza', user: SERVICE, part: 'fan-motoru' },
      { code: 'F.49', meaning: 'eBUS iletişim arızası (Nitromix P)', causes: 'Termostat/kumanda hattında kısa devre veya yanlış bağlantı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.61', meaning: 'Gaz armatürü kumanda arızası (Nitromix P)', causes: 'Gaz armatürü kablo demeti, gaz armatürü veya kart arızası', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.62', meaning: 'Gaz armatürü kapanma gecikmesi (Nitromix P)', causes: 'Gaz armatürü veya elektronik kart arızası', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.63', meaning: 'EEPROM arızası (Nitromix P)', causes: 'Elektronik kart arızası', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.64', meaning: 'Elektronik / sensör arızası (Nitromix P)', causes: 'Sıcaklık sensöründe kısa devre, kart arızası', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.65', meaning: 'Elektronik aşırı ısınmış (Nitromix P)', causes: 'Dış ısı etkisi veya kart arızası', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.67', meaning: 'Alev sinyali tutarsız (Nitromix P)', causes: 'Alev algılama veya kart arızası', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'F.68', meaning: 'Alev sinyali kararsız (Nitromix P)', causes: 'Gaz hattında hava, yanlış hava/gaz oranı', user: SAFE_GAS, part: 'alev-algilama-sistemi' },
      { code: 'F.70', meaning: 'Cihaz tipi numarası ayarlanmamış/hatalı (Nitromix P)', causes: 'Kart değişimi sonrası ayar eksikliği', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.71', meaning: 'Gidiş suyu sensörü sabit değer bildiriyor (Nitromix P)', causes: 'Sensör konumu veya sensör arızası', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.72', meaning: 'Gidiş/dönüş sensörü sapması (Nitromix P)', causes: 'Sensör arızası', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.73', meaning: 'Su basıncı sensörü sinyali çok düşük (Nitromix P)', causes: 'Kablo demeti veya basınç sensörü arızası', user: SERVICE, part: 'su-basinc-sensoru' },
      { code: 'F.74', meaning: 'Su basıncı sensörü sinyali çok yüksek (Nitromix P)', causes: 'Kablo demeti veya basınç sensörü arızası', user: SERVICE, part: 'su-basinc-sensoru' },
      { code: 'F.76', meaning: 'Termik kapatma düzeneği arızası (Nitromix P)', causes: 'Termik sigorta veya kablo demeti', user: SERVICE, part: 'ana-esanjor' },
      { code: 'F.77', meaning: 'Atık gaz klapesi / yoğuşma pompası arızası (Nitromix P)', causes: 'Klape geri bildirimi yok veya arızalı', user: SERVICE, part: 'yogusma-gideri' },
      { code: 'F.83', meaning: 'NTC sıcaklık dalgalanması (Nitromix P)', causes: 'Tesisat basıncı düşük, sensör teması zayıf', user: SAFE_PRESSURE, part: 'ntc-sensoru' },
      { code: 'F.84', meaning: 'Gidiş–dönüş sıcaklık farkı tutarsız (Nitromix P)', causes: 'Sensörler yanlış monte edilmiş', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.85', meaning: 'Sensörler yanlış borulara monte edilmiş (Nitromix P)', causes: 'Montaj hatası', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.86', meaning: 'Harici emniyet kapatması (Nitromix P)', causes: 'Limit termostat ayarı veya harici emniyet elemanı', user: SERVICE, part: 'limit-termostat' },
    ],
  },
  {
    slug: 'baymak',
    name: 'Baymak',
    verified: true,
    intro:
      'Baymak kombiler arızaları “E” ve “F” ile başlayan kodlarla gösterir. E grubundaki kodlar genellikle reset gerektiren kilitlenmelerdir; F grubundaki kodlar ise koşul düzeldiğinde kendiliğinden kaybolabilir. Kodların anlamı modele göre değişir; aşağıdaki iki tablo iki farklı model ailesine aittir.',
    sources: [
      { title: 'Baymak Duotec 24-28-33-42-45 montaj ve kullanma kılavuzu (300032122 Rev.2), Bölüm 7.1 “Hata kodları”', url: 'https://www.baymak.com.tr/media/2904/300032122-kullanma-kilavuzu-baymak-duotec-24-28-33-42-45_r2.pdf', models: 'Duotec 24 / 28 / 33 / 42 / 45' },
      { title: 'Baymak Luna Avant 24 FX yoğuşmalı kombi kullanma kılavuzu, Bölüm 7.1 “Hata kodları”', url: 'https://www.baymak.com.tr/media/4057/baymak-luna-avant-24-fx-yogusmali-kombi-kullanma-kilavuzu.pdf', models: 'Luna Avant 24 FX' },
    ],
    groups: [
      {
        title: 'Duotec 24 / 28 / 33 / 42 / 45',
        codes: [
          { code: 'E01', meaning: 'Başarısız ateşleme', causes: 'Gaz beslemesi, ateşleme veya alev algılama', user: SAFE_GAS, part: 'atesleme-elektrodu' },
          { code: 'E02', meaning: 'Hatalı alev oluşumu', causes: 'Alev sinyali beklenmeyen anda algılanıyor', user: SERVICE, part: 'alev-algilama-sistemi' },
          { code: 'E03', meaning: 'Aşırı ısınma', causes: 'Dolaşım yetersizliği, sensör veya limit termostat', user: SAFE_PRESSURE, part: 'limit-termostat' },
          { code: 'E05', meaning: 'Fan geri besleme hatası', causes: 'Fan veya bağlantısı', user: SERVICE, part: 'fan-motoru' },
          { code: 'E09', meaning: 'Gaz valfi geri besleme hatası', causes: 'Gaz valfi veya kablo bağlantısı', user: SERVICE, part: 'gaz-valfi' },
          { code: 'E12', meaning: 'EEPROM (yazılım) arızası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
          { code: 'E15', meaning: 'Sensör sıcaklık değişim hatası', causes: 'Sensör veya dolaşım sorunu', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'E16', meaning: 'Dönüş sıcaklık sensörü kilitlenme hatası', causes: 'Dönüş sensörü', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'E17', meaning: 'Çıkış (gidiş) sıcaklık sensörü kilitlenme hatası', causes: 'Gidiş sensörü', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'E18', meaning: 'NTC sensör test hatası', causes: 'Sıcaklık sensörü', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'E21', meaning: 'Elektronik kart arızası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
          { code: 'E33', meaning: 'Dönüş sıcaklık sensörü arızası', causes: 'Dönüş sensörü veya kablosu', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'E35', meaning: 'Çıkış (gidiş) sıcaklık sensörü arızası', causes: 'Gidiş sensörü veya kablosu', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'F13', meaning: 'Reset kilitlenmesi', causes: 'Çok sayıda reset denemesi', user: 'Üretici, kombinin elektrik beslemesini kapatıp açmayı öneriyor. Sorun sürerse servis çağırın.', part: 'elektronik-ana-kart' },
          { code: 'F34', meaning: 'Düşük besleme gerilimi', causes: 'Şebeke gerilimi düşük', user: 'Evde başka cihazlarda da elektrik sorunu olup olmadığına bakın.', part: 'sigorta' },
          { code: 'F37', meaning: 'Düşük su basıncı', causes: 'Tesisatta su eksikliği', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
          { code: 'F39', meaning: 'Dış hava sensörü arızası', causes: 'Dış hava sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
          { code: 'F40', meaning: 'Yüksek su basıncı', causes: 'Doldurma musluğu açık kalmış, genleşme tankı', user: 'Doldurma musluğunun tam kapalı olduğunu kontrol edin; basınç yüksek kalıyorsa servis çağırın.', part: 'genlesme-tanki' },
          { code: 'F41', meaning: 'Otomatik doldurma devrede', causes: 'Bilgi mesajı: kombi suyu otomatik tamamlıyor', user: 'İşlemin tamamlanmasını bekleyin.', part: 'doldurma-muslugu' },
          { code: 'F42', meaning: 'Otomatik doldurma tamamlanamadı', causes: 'Su girişi veya doldurma sistemi', user: 'Soğuk su vanasının açık olduğunu kontrol edin; sürerse servis çağırın.', part: 'doldurma-muslugu' },
          { code: 'F43', meaning: 'Otomatik doldurma sonrası düşük su basıncı', causes: 'Tesisatta kaçak olabilir', user: SERVICE, part: 'su-basinc-sensoru' },
          { code: 'F47', meaning: 'Su basınç anahtarı bağlı değil', causes: 'Basınç anahtarı veya kablosu', user: SERVICE, part: 'su-basinc-sensoru' },
          { code: 'F50', meaning: 'Sıcak su boyler sensörü arızası', causes: 'Boyler sensörü', user: SERVICE, part: 'sicaklik-sensorleri' },
          { code: 'F51', meaning: 'PT1000 sensör arızası', causes: 'Sensör veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
          { code: 'F52', meaning: 'Kullanım suyu sensörü arızası', causes: 'Sıcak su sensörü', user: SERVICE, part: 'sicaklik-sensorleri' },
          { code: 'F53', meaning: 'Ana eşanjör ısı sigortası arızası', causes: 'Isı sigortası tetiklenmiş', user: SERVICE, part: 'ana-esanjor' },
          { code: 'F81', meaning: 'Sensör test arızası', causes: 'Sensör', user: SERVICE, part: 'sicaklik-sensorleri' },
        ],
      },
      {
        title: 'Luna Avant 24 FX',
        codes: [
          { code: 'E01', meaning: 'Ateşleme hatası: 3 ateşleme denemesinden sonra brülör devreye girmedi (reset gerektirir)', causes: 'Gaz beslemesi, ateşleme veya alev algılama', user: SAFE_GAS, part: 'atesleme-elektrodu' },
          { code: 'E02', meaning: 'Sahte alev: ısı talebi yokken alev sinyali algılandı (reset gerektirir)', causes: 'Alev algılama devresi veya kart', user: SERVICE, part: 'alev-algilama-sistemi' },
          { code: 'E03', meaning: 'Aşırı ısınma: limit termostat değeri aşıldı (reset gerektirir)', causes: 'Dolaşım yetersizliği, pompa, hava', user: SAFE_PRESSURE, part: 'limit-termostat' },
          { code: 'E04 / E05 / E06', meaning: 'Hava basınç anahtarı (prosestat) arızası', causes: 'Fan, baca veya prosestat hortumu/anahtarı', user: SERVICE, part: 'hava-prosestati' },
          { code: 'E07', meaning: 'Baca termostatı kablosu arızası', causes: 'Kablo grubunda temassızlık', user: SERVICE, part: 'baca-sistemi' },
          { code: 'E08', meaning: 'Elektronik kart arızası (alev seviyesi beklenen değerlerin dışında)', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
          { code: 'E09', meaning: 'Gaz valfi geri besleme hatası', causes: 'Gaz valfi veya kablo', user: SERVICE, part: 'gaz-valfi' },
          { code: 'E12', meaning: 'Elektronik kart (EEPROM) arızası', causes: 'Kart yazılımı', user: SERVICE, part: 'elektronik-ana-kart' },
          { code: 'E21', meaning: 'Elektronik kart bileşen arızası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
          { code: 'E82', meaning: 'İyonizasyon arızası: alev kopması veya algılanamaması', causes: 'Düşük gaz basıncı, elektrot konumu veya topraklama', user: SAFE_GAS, part: 'iyonizasyon-elektrodu' },
          { code: 'F02', meaning: 'Hatalı alev oluşumu: gaz valfi açılmadan alev sinyali', causes: 'Alev algılama devresi', user: SERVICE, part: 'alev-algilama-sistemi' },
          { code: 'F13', meaning: 'Kombi kilitlenmesi', causes: 'Tekrarlanan arıza/reset', user: SERVICE, part: 'elektronik-ana-kart' },
          { code: 'F22', meaning: 'Düşük voltaj', causes: 'Şebeke gerilimi', user: 'Evde başka cihazlarda da elektrik sorunu olup olmadığına bakın.', part: 'sigorta' },
          { code: 'F23', meaning: 'Hava basınç anahtarı arızası', causes: 'Prosestat veya baca', user: SERVICE, part: 'hava-prosestati' },
          { code: 'F25', meaning: 'Elektronik kart arızası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
          { code: 'F31', meaning: 'Merkezi ısıtma NTC sensörü arızası', causes: 'Isıtma sensörü', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'F32', meaning: 'Dış hava sensörü arızası', causes: 'Dış hava sensörü', user: SERVICE, part: 'sicaklik-sensorleri' },
          { code: 'F33', meaning: 'Kullanım suyu NTC sensörü arızası', causes: 'Sıcak su sensörü', user: SERVICE, part: 'ntc-sensoru' },
          { code: 'F37', meaning: 'Düşük su basıncı', causes: 'Tesisatta su eksikliği', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
          { code: 'F40 / F47', meaning: 'Su basınç anahtarı arızası', causes: 'Basınç anahtarı veya bağlantısı', user: SERVICE, part: 'su-basinc-sensoru' },
          { code: 'F59', meaning: 'Gaz valfi modülasyon bobini arızası', causes: 'Gaz valfi', user: SERVICE, part: 'gaz-valfi' },
        ],
      },
    ],
  },
  {
    slug: 'bosch',
    name: 'Bosch',
    verified: true,
    intro:
      'Bosch Termoteknik kombilerde arıza kodları harf ve rakam birleşimiyle gösterilir (örneğin EA, CE, C6). Bosch Türkiye, kodların tanımını ve önerilen ilk adımı resmi internet sitesinde kod kod yayımlıyor; aşağıdaki tablo bu sayfalardan derlenmiştir. Kodun sizin modelinizdeki anlamını kullanma kılavuzundan da doğrulayın.',
    sources: [
      { title: 'Bosch Home Comfort Türkiye — Arıza kodları ve çözümleri sayfaları', url: 'https://www.bosch-homecomfort.com/tr/tr/residential/servis-hizmetlerimiz/ariza-kodlari-ve-cozumleri/', models: 'Bosch kombiler (genel)' },
    ],
    codes: [
      { code: 'EA', meaning: 'Alev algılanmıyor', causes: 'Gaz beslemesi kesik, gaz vanası kapalı, ateşleme/iyonizasyon sorunu', user: 'Bosch, önce gaz vanasının açık olduğunu ve gazlı ocağın çalışıp çalışmadığını kontrol etmeyi öneriyor. Ardından bir kez reset deneyin.', part: 'iyonizasyon-elektrodu' },
      { code: 'CE', meaning: 'Tesisat su basıncı düşük', causes: 'Tesisatta su eksikliği veya kaçak', user: 'Bosch, tesisat basıncının 1,2 bar’a yükseltilmesini öneriyor. Sık tekrarlıyorsa kaçak için servis çağırın.', part: 'su-basinc-sensoru' },
      { code: 'E9', meaning: 'Sıcaklık sınırlayıcı devreye girdi (aşırı ısınma)', causes: 'Bosch’a göre tesisat kaçağı, açık kalan emniyet ventili, eşanjör veya hidrolik gruptaki kaçaklar bu arızaya yol açabilir', user: SAFE_PRESSURE, part: 'limit-termostat' },
      { code: 'C6', meaning: 'Hava akışında sorun (fan / hava akışı)', causes: 'Fan veya hava akışını sağlayan parçalarda sorun, baca bağlantısı', user: SERVICE, part: 'fan-motoru' },
      { code: 'C1', meaning: 'Fan devir sayısı düşük', causes: 'Düşük şebeke gerilimi, baca montajı', user: SERVICE, part: 'fan-motoru' },
      { code: 'C7', meaning: 'Fan çalışmıyor', causes: 'Fan arızası veya düşük gerilim', user: SERVICE, part: 'fan-motoru' },
      { code: 'C4', meaning: 'Diferansiyel basınç anahtarı kapalı durumdayken açılmıyor', causes: 'Hava prosestatı veya hortumları', user: SERVICE, part: 'hava-prosestati' },
      { code: 'E2', meaning: 'Gidiş suyu sıcaklık sensörü arızalı', causes: 'Sensör veya bağlantı kablosu', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'A7', meaning: 'Boyler sıcaklık sensörü tanınmıyor', causes: 'Boyler sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'Ad', meaning: 'Boyler sıcaklık sensörü tanınmıyor', causes: 'Boyler sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'H11', meaning: 'Boyler sıcaklık sensörü tanınmıyor', causes: 'Boyler sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'A9', meaning: 'Kullanım suyu sensörü kontrol edilmeli', causes: 'Sıcak su sensörü', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'A8', meaning: 'BUS iletişiminde kesinti', causes: 'Oda termostatı/kumanda kablosu', user: 'Termostat bağlantısında yakın zamanda değişiklik yapıldıysa servise bildirin.', part: 'elektronik-ana-kart' },
      { code: 'AC', meaning: 'Modül algılama hatası', causes: 'Bağlı modül veya kablosu', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'CC', meaning: 'Dış hava sensörü algılanmıyor', causes: 'Dış hava sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'b1 / 9U', meaning: 'Kod anahtarı (cihaz kodlama elemanı) algılanmıyor', causes: 'Kod anahtarı veya kart', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'd5', meaning: 'Harici sıcaklık sensörü arızalı', causes: 'Harici sensör', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'd7', meaning: 'Gaz grubu kontrol edilmeli', causes: 'Gaz valfi grubu', user: SERVICE, part: 'gaz-valfi' },
      { code: 'FA', meaning: 'Gaz kesildikten sonra alev sinyaliyle ilgili hata', causes: 'Gaz valfi veya alev algılama', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'Fd', meaning: 'Reset tuşuna uzun süre basılmış', causes: 'Tuşa yanlışlıkla uzun basılması', user: 'Bosch, reset tuşuna 30 saniyeyi aşmayacak şekilde basılmasını öneriyor.', part: 'elektronik-ana-kart' },
      { code: 'E0 / F0 / F1 / d3–d5', meaning: 'Dahili hata', causes: 'Elektronik', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'P', meaning: 'Cihaz tipi tanımlanmamış', causes: 'Kart değişimi sonrası ayar', user: SERVICE, part: 'elektronik-ana-kart' },
    ],
  },
  {
    slug: 'buderus',
    name: 'Buderus',
    verified: true,
    intro:
      'Buderus Logamax plus GB062 serisi kombiler arızaları iki karakterli ekran kodlarıyla gösterir (örneğin 2E, 6A). Aşağıdaki tablo Buderus’un yetkili servis personeli için yayımladığı Türkçe montaj ve bakım kılavuzundan derlenmiştir; başka Buderus modellerinde kodlar farklı olabilir.',
    sources: [
      { title: 'Buderus Logamax plus GB062-24 KD H V2 montaj ve bakım kılavuzu (6720864811, 2021/01), Bölüm 16.2 “Ekranda gösterilen arızalar”', url: 'https://www.buderus.com/ocsmedia/optimized/full/o346720v52_6720864811.pdf', models: 'Logamax plus GB062-24 KD H V2' },
    ],
    codes: [
      { code: '2E', meaning: 'Isıtma tesisatının doldurma basıncı çok düşük', causes: 'Tesisatta su eksikliği', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: '3C', meaning: 'Fan çalışmıyor', causes: 'Fan veya fan kablosu', user: SERVICE, part: 'fan-motoru' },
      { code: '3Y', meaning: 'Diferansiyel basınç şalteri fan kapalıyken açılmıyor', causes: 'Basınç şalteri, hortumları veya baca sistemi', user: SERVICE, part: 'hava-prosestati' },
      { code: '4Y', meaning: 'Gidiş suyu sıcaklık sensörü hatalı', causes: 'Sensör veya kablosunda kopukluk/kısa devre', user: SERVICE, part: 'ntc-sensoru' },
      { code: '4C', meaning: 'Yanma gövdesi ya da atık gaz sıcaklık sınırlayıcısı devreye girdi', causes: 'Düşük çalışma basıncı, pompa, hava, ısı bloğu, sınırlayıcı veya sigorta', user: SAFE_PRESSURE, part: 'limit-termostat' },
      { code: '5L', meaning: 'İletişim kesildi', causes: 'BUS bağlantısı veya kontrol elemanı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: '6A', meaning: 'Alev algılanmıyor', causes: 'Gaz vanası kapalı, gaz basıncı, elektrotlar, topraklama, baca, sifon, gaz armatürü', user: SAFE_GAS, part: 'iyonizasyon-elektrodu' },
      { code: '6C', meaning: 'Brülör kapalıyken alev algılanıyor', causes: 'Kirli elektrotlar, ıslak devre kartı, gaz armatürü, tıkalı sifon', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: '8Y', meaning: 'Harici şalt kontağı tetiklendi', causes: 'Harici kontak, kablo veya eksik köprü', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'CL', meaning: 'Sıcak kullanım suyu sıcaklık sensörü bozuk', causes: 'Sensör veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'CP', meaning: 'Boyler sıcaklık sensörü tanınmadı (harici boylerli tiplerde)', causes: 'Boyler sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'EC', meaning: 'Dahili veri arızası, dış hava sensörü algılanmadı veya dahili arıza', causes: 'Elektronik, sensör bağlantısı, gaz-hava oranı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'EP', meaning: 'Tuşa yanlışlıkla uzun süre (30 saniyeden fazla) basılmış', causes: 'Tuş kullanımı veya kablo demetinde topraklama hatası', user: 'Üretici, ilgili tuşun 3 saniye basılı tutulmasını öneriyor; sürerse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'P', meaning: 'Cihaz tanımlanmamış', causes: 'Cihaz tipi ayarı', user: SERVICE, part: 'elektronik-ana-kart' },
    ],
  },
  {
    slug: 'alarko',
    name: 'Alarko',
    verified: true,
    intro:
      'Alarko Smart Fit serisi yoğuşmalı kombiler arızaları ekranda “E” ile başlayan iki haneli kodlarla gösterir (örneğin E01, E04). Aşağıdaki tablo Alarko Carrier’ın yayımladığı Smart Fit 25/30/35 montaj ve kullanma kılavuzundaki “Arıza teşhis – hata kodları” bölümünden derlenmiştir; başka Alarko modellerinde kodların anlamı farklı olabilir.',
    sources: [
      { title: 'Alarko Carrier, Smart Fit 25/30/35 gazlı kombi montaj ve kullanma kılavuzu (Kod A.1.6.1en, revizyon 05/01/2024), Bölüm 2.8 “Diagnosis-Error Codes”', url: 'https://www.alarko-carrier.com.tr/Data/Files/Dokumanlar/kullanim-kilavuzu/en-kullanim-kilavuzu/SmartFit-Kombi-KK-2024-en.pdf', models: 'Smart Fit 25, 30 ve 35' },
    ],
    codes: [
      { code: 'E01', meaning: 'Alev yok veya hatalı alev algılandı', causes: 'Brülörde iyonizasyon akımı yok; uzun süre gaz gelmemiş tesisat, kapalı gaz vanası veya sayaç', user: 'Gaz sayacını ve kombinin gaz vanasını kontrol edin. Kombiyi kontrol panelindeki düğmeyle kapatıp açın; kod tekrar ederse bir kez daha deneyin. Sürerse servis çağırın.', part: 'iyonizasyon-elektrodu' },
      { code: 'E02', meaning: 'Limit termostat hatası', causes: 'Aşırı ısınma emniyeti devreye girdi', user: SERVICE, part: 'limit-termostat' },
      { code: 'E03', meaning: 'Baca emniyet (baca sigortası) arızası', causes: 'Atık gaz tahliyesi veya baca emniyet düzeneği', user: SERVICE, part: 'baca-sistemi' },
      { code: 'E04', meaning: 'Tesisat su basıncı düşük', causes: 'Isıtma devresinde basınç düşmüş', user: 'Manometreden basıncı kontrol edin; kılavuza göre doldurma musluğuyla yaklaşık 1,2 bar’a getirin. Kombi kendiliğinden yeniden çalışır; sürerse servis çağırın.', part: 'su-basinc-sensoru' },
      { code: 'E05', meaning: 'Isıtma suyu (gidiş) sensörü arızası', causes: 'Sensör veya kablosu', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'E06', meaning: 'Kullanım suyu sensörü arızası', causes: 'Sıcak su sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'E16', meaning: 'Fan arızası', causes: 'Fan motoru veya bağlantısı', user: SERVICE, part: 'fan-motoru' },
      { code: 'E22', meaning: 'Elektronik kart mikroişlemci arızası', causes: 'Kontrol kartı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'E31', meaning: 'Uzaktan kumanda arızası', causes: 'Oda kumandasının pili veya kablosu', user: 'Uzaktan kumandanın pilini ve kablosunu kontrol edin; sürerse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'E98', meaning: 'Şebeke beslemesi arızası', causes: 'Elektrik beslemesi', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'E99', meaning: 'Emniyet arızası', causes: 'Cihazın emniyet devresi', user: SERVICE, part: 'elektronik-ana-kart' },
    ],
  },
  {
    slug: 'protherm',
    name: 'Protherm',
    verified: true,
    intro:
      'Protherm Lynx Condens yoğuşmalı kombiler arızaları ekranda “F.” ile başlayan kodlarla gösterir (örneğin F.28). Aşağıdaki tablo Protherm Türkiye’nin yayımladığı Lynx Condens 24 kW ve 28 kW montaj ve bakım kılavuzundaki “Arıza kodları – Genel bakış” ekinden derlenmiştir. Kılavuz yetkili servis personeli içindir; başka Protherm modellerinde kodların anlamı farklı olabilir.',
    sources: [
      { title: 'Protherm, Lynx Condens 24 kW, 28 kW montaj ve bakım kılavuzu (0020277895_05), Ek D “Arıza kodları – Genel bakış”', url: 'https://www.protherm.com.tr/_temp/9f5d42a3-1164-4218-9071-c17074493302.pdf', models: 'Lynx Condens 24 kW ve 28 kW' },
    ],
    codes: [
      { code: 'F.00', meaning: 'Gidiş suyu sıcaklık sensörü arızası (bağlantı kopuk)', causes: 'NTC soketi gevşek veya takılı değil, kablo demetinde kopukluk, sensör arızalı', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.01', meaning: 'Dönüş suyu sıcaklık sensörü arızası (bağlantı kopuk)', causes: 'NTC soketi gevşek veya takılı değil, kablo demetinde kopukluk, sensör arızalı', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.10', meaning: 'Gidiş suyu sıcaklık sensöründe kısa devre', causes: 'Sensör arızalı veya kablo demetinde kısa devre', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.11', meaning: 'Dönüş suyu sıcaklık sensöründe kısa devre', causes: 'Sensör arızalı veya kablo demetinde kısa devre', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.13', meaning: 'Sıcak su boyleri sıcaklık sensöründe kısa devre', causes: 'Sensör arızalı veya kablo demetinde kısa devre', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'F.20', meaning: 'Emniyet kapatması: aşırı ısınma sıcaklığına ulaşıldı', causes: 'Topraklama hatası, gidiş/dönüş sensörü teması, ateşleme hattında kaçak', user: SERVICE, part: 'limit-termostat' },
      { code: 'F.22', meaning: 'Emniyet kapatması: cihazda su yok veya çok az', causes: 'Tesisat basıncı düşük, su basıncı sensörü veya pompa bağlantısı arızalı', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: 'F.23', meaning: 'Emniyet kapatması: gidiş-dönüş sıcaklık farkı çok yüksek', causes: 'Pompa bloke veya zayıf, cihazda hava, sensörler yer değiştirmiş', user: SERVICE, part: 'sirkulasyon-pompasi' },
      { code: 'F.24', meaning: 'Emniyet kapatması: sıcaklık çok hızlı yükseliyor', causes: 'Pompa bloke veya zayıf, cihazda hava, sistem basıncı düşük, çek valf takılı', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: 'F.25', meaning: 'Emniyet kapatması: atık gaz sıcaklığı çok yüksek', causes: 'Atık gaz limit termostatı bağlantısı veya kablo kesintisi', user: SERVICE, part: 'baca-sistemi' },
      { code: 'F.27', meaning: 'Emniyet kapatması: hatalı alev algılama', causes: 'Elektronikte nem, alev algılama elektroniği arızalı, gaz valfi sızdırıyor', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'F.28', meaning: 'İlk çalıştırmada ateşleme başarısız', causes: 'Gaz kesik veya basınç düşük, gazda hava, ateşleme sistemi veya iyonizasyon hattı, tıkalı yoğuşma sifonu', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: 'F.29', meaning: 'Çalışma sırasında alev söndü', causes: 'Gaz girişi zaman zaman kesiliyor, atık gaz geri dönüşü, topraklama, tıkalı yoğuşma sifonu', user: SAFE_GAS, part: 'iyonizasyon-elektrodu' },
      { code: 'F.32', meaning: 'Fan devri tolerans dışında (fan donma koruması)', causes: 'Fan soketi veya kablosu, fan bloke, Hall sensörü veya elektronik', user: SERVICE, part: 'fan-motoru' },
      { code: 'F.61', meaning: 'Gaz armatürü kumanda arızası', causes: 'Gaz armatürü kablosunda kısa devre veya armatür arızası', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.62', meaning: 'Gaz vanası geç kapanıyor', causes: 'Gaz armatürü sızdırıyor veya gecikmeli kapanıyor, elektronik', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.63', meaning: 'EEPROM arızası', causes: 'Elektronik kart arızalı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.65', meaning: 'Elektronik sıcaklığı çok yüksek', causes: 'Elektronik dış etkiyle aşırı ısınmış veya arızalı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F.68', meaning: 'Alev sinyali kararsız', causes: 'Gazda hava, gaz giriş basıncı düşük, iyonizasyon hattında kesinti', user: SERVICE, part: 'iyonizasyon-elektrodu' },
      { code: 'F.73', meaning: 'Su basıncı sensörü bağlı değil veya kısa devre', causes: 'Sensörde veya besleme hattında kesinti/kısa devre', user: SERVICE, part: 'su-basinc-sensoru' },
      { code: 'F.74', meaning: 'Su basıncı sensöründe elektrik arızası', causes: 'Sensör hatlarında kısa devre veya sensörde dahili hata', user: SERVICE, part: 'su-basinc-sensoru' },
      { code: 'F.83', meaning: 'Kuru yanma algılandı', causes: 'Cihazda çok az su veya sıcaklık sensörü boruya oturmuyor', user: SAFE_PRESSURE, part: 'ntc-sensoru' },
      { code: 'F.85', meaning: 'Sıcaklık sensörü yanlış monte edilmiş veya bağlı değil', causes: 'Gidiş ve dönüş sensörü aynı/yanlış boruda', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F.87', meaning: 'Elektrot bağlantı arızası', causes: 'Elektrotlar bağlı değil veya kablo demetinde kısa devre', user: SERVICE, part: 'atesleme-elektrodu' },
      { code: 'F.88', meaning: 'Gaz armatürü bağlantı arızası', causes: 'Gaz armatürü bağlı değil veya kablo demetinde kısa devre', user: SERVICE, part: 'gaz-valfi' },
      { code: 'F.89', meaning: 'Pompa bağlantı arızası', causes: 'Pompa bağlı değil, yanlış pompa veya kablo demetinde kısa devre', user: SERVICE, part: 'sirkulasyon-pompasi' },
    ],
  },
  {
    slug: 'viessmann',
    name: 'Viessmann',
    verified: true,
    intro:
      'Viessmann Vitodens 200-W ve 300-W serisi (Vitotronic kontrol üniteli) duvar tipi yoğuşmalı kombiler arızaları iki karakterli kodlarla gösterir (örneğin F2, A4). Aşağıdaki tablo Viessmann Türkiye’nin resmi “Vitodens 200-W ve 300-W arıza kodları” sayfasından, kombi kullanıcısını ilgilendiren kodlar seçilerek derlenmiştir. Vitodens 100-W ve diğer serilerde kodların anlamı farklı olabilir; güneş enerjisi ve çoklu ısıtma devresi kodları tabloya alınmamıştır.',
    sources: [
      { title: 'Viessmann Türkiye, “Vitodens 200-W ve 300-W arıza kodları” (Vitotronic kontrol ünitesine sahip 200 ve 300 serisi duvar tipi gaz kazanları)', url: 'https://www.viessmann.com.tr/tr/bilgi/bakim-ve-onarim/vitodens-200-w-300-w-hata-kodlari.html', models: 'Vitodens 200-W ve 300-W (Vitotronic)' },
    ],
    codes: [
      { code: '10', meaning: 'Dış hava sensöründe kısa devre', causes: 'Dış sıcaklık sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: '18', meaning: 'Dış hava sensörü kablosu kopuk', causes: 'Dış sıcaklık sensörü veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: '30', meaning: 'Kazan suyu sıcaklık sensöründe kısa devre', causes: 'Sensör veya kablosu', user: SERVICE, part: 'ntc-sensoru' },
      { code: '38', meaning: 'Kazan suyu sıcaklık sensörü kablosu kopuk', causes: 'Sensör veya kablosu', user: SERVICE, part: 'ntc-sensoru' },
      { code: '50', meaning: 'Boyler (sıcak su deposu) sıcaklık sensöründe kısa devre', causes: 'Sensör veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: '58', meaning: 'Kazan sıcak su ısıtmıyor', causes: 'Sıcak su ısıtma devresi veya ayarlar', user: SERVICE, part: 'uc-yollu-vana' },
      { code: 'A3', meaning: 'Baca gazı sıcaklık sensörü yanlış yerleştirilmiş', causes: 'Sensör konumu', user: SERVICE, part: 'baca-sistemi' },
      { code: 'A4', meaning: 'Maksimum sistem basıncı aşıldı', causes: 'Tesisat basıncı çok yüksek (üretici sayfasında maks. 6 bar)', user: 'Basınç göstergesini kontrol edin; basınç yüksekse kullanmaya zorlamayın ve servis çağırın.', part: 'emniyet-ventili' },
      { code: 'A7', meaning: 'Programlama (kumanda) ünitesi arızalı', causes: 'Kumanda ünitesi', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'b0', meaning: 'Baca gazı sıcaklık sensöründe kısa devre', causes: 'Sensör veya kablosu', user: SERVICE, part: 'baca-sistemi' },
      { code: 'b1', meaning: 'Programlama ünitesiyle iletişim hatası', causes: 'Bağlantı veya ünite', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'b5', meaning: 'Dahili arıza', causes: 'Kontrol ünitesi', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'b7', meaning: 'Kazan kodlama kartı arızası', causes: 'Kodlama kartı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'b8', meaning: 'Baca gazı sıcaklık sensörü kablosu kopuk', causes: 'Sensör veya kablosu', user: SERVICE, part: 'baca-sistemi' },
      { code: 'E3', meaning: 'Kalibrasyonda ısı aktarımı çok düşük; sıcaklık sınırlayıcı kapattı', causes: 'Yetersiz ısı çekişi (kapalı vanalar, düşük debi)', user: SAFE_RESET, part: 'limit-termostat' },
      { code: 'E4', meaning: '24 V besleme gerilimi arızası', causes: 'Kontrol ünitesi', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'E5', meaning: 'Alev yükselteci arızası', causes: 'Kontrol ünitesi', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'Eb', meaning: 'Kalibrasyonda tekrarlanan alev kaybı', causes: 'İyonizasyon elektrodu mesafesi, gaz tipi ayarı veya baca gazı geri dönüşü', user: SERVICE, part: 'iyonizasyon-elektrodu' },
      { code: 'EC', meaning: 'Kalibrasyonda parametre hatası', causes: 'Kazan kodlama kartı', user: SAFE_RESET, part: 'elektronik-ana-kart' },
      { code: 'F0', meaning: 'Dahili arıza', causes: 'Kontrol ünitesi', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F1', meaning: 'Baca gazı sıcaklığı sınırı aştı', causes: 'Tesisatta su eksik veya hava var, baca sistemi', user: SAFE_PRESSURE, part: 'baca-sistemi' },
      { code: 'F2', meaning: 'Kazan suyu sıcaklık sınırlayıcısı devreye girdi', causes: 'Tesisat dolum seviyesi, sirkülasyon pompası, hava, sensör', user: SAFE_PRESSURE, part: 'limit-termostat' },
      { code: 'F6', meaning: 'Kazan suyu sıcaklık sensörleri birbirinden çok farklı değer ölçüyor', causes: 'Sıcaklık sensörleri', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F8', meaning: 'Gaz (yakıt) valfi geç kapanıyor', causes: 'Gaz selenoid valfi', user: SERVICE, part: 'gaz-valfi' },
      { code: 'FF', meaning: 'Dahili arıza veya reset düğmesi takılı', causes: 'Kontrol ünitesi veya reset düğmesi', user: 'Cihazı kapatıp yeniden açın; düzelmezse servis çağırın.', part: 'elektronik-ana-kart' },
    ],
  },
  {
    slug: 'ariston',
    name: 'Ariston',
    verified: true,
    intro:
      'Ariston’un “One” ailesi yoğuşmalı kombileri arızaları üç karakterli kodlarla gösterir; ilk rakam arızanın hangi bölümde olduğunu belirtir (1 ısıtma devresi, 2 sıcak su devresi, 3 iç elektronik, 5 ateşleme ve alev algılama, 6 hava girişi ve baca). Aşağıdaki tablo Ariston’un E-Combi ONE montaj ve bakım kılavuzundaki hata kodu özet tablosundan derlenmiştir. Türkiye’de satılan Clas One, Genus One ve Alteas One modelleri aynı kod düzenini kullansa da kesin anlam için cihazınızın kendi kılavuzu esastır; çoklu bölge (4xx, 7xx) kodları tabloya alınmamıştır.',
    sources: [
      { title: 'Ariston, E-Combi ONE montaj ve bakım kılavuzu (İngilizce), “Boiler protection devices – Table summarising error codes”', url: 'https://www.ariston.com/cms/s3Downloader/?sku=e_combi_one_uk&locale=en-uk&file=E-Combi-ONE_Installation-Manual.pdf', models: 'E-Combi ONE 24 ve 30 kW (aynı kod düzeni: Ariston One ailesi)' },
    ],
    codes: [
      { code: '101', meaning: 'Aşırı ısınma', causes: 'Isıtma devresinde aşırı sıcaklık; sirkülasyon, hava veya su eksikliği', user: SAFE_PRESSURE, part: 'limit-termostat' },
      { code: '103', meaning: 'Yetersiz sirkülasyon', causes: 'Pompa, tesisatta hava, kapalı vanalar veya tıkanma', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '104', meaning: 'Yetersiz sirkülasyon', causes: 'Pompa, tesisatta hava, kapalı vanalar veya tıkanma', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '105', meaning: 'Yetersiz sirkülasyon', causes: 'Pompa, tesisatta hava, kapalı vanalar veya tıkanma', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '106', meaning: 'Yetersiz sirkülasyon', causes: 'Pompa, tesisatta hava, kapalı vanalar veya tıkanma', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '107', meaning: 'Yetersiz sirkülasyon', causes: 'Pompa, tesisatta hava, kapalı vanalar veya tıkanma', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '108', meaning: 'Yetersiz su (doldurma gerekiyor)', causes: 'Tesisat basıncı düşük', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: '109', meaning: 'Sistem basıncı 3 bar’ın üzerinde', causes: 'Aşırı doldurma veya genleşme tankı ön basıncı', user: 'Basınç göstergesini kontrol edin; basınç yüksekse kullanmaya zorlamayın ve servis çağırın.', part: 'genlesme-tanki' },
      { code: '110', meaning: 'Isıtma gidiş sıcaklık sensörü devresi açık veya kısa devre', causes: 'Sensör veya kablosu', user: SERVICE, part: 'ntc-sensoru' },
      { code: '112', meaning: 'Isıtma dönüş sıcaklık sensörü devresi açık veya kısa devre', causes: 'Sensör veya kablosu', user: SERVICE, part: 'ntc-sensoru' },
      { code: '114', meaning: 'Dış hava sensörü devresi açık veya kısa devre', causes: 'Dış sensör veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: '116', meaning: 'Yerden ısıtma termostat kontağı açık', causes: 'Yerden ısıtma emniyet termostatı veya bağlantısı', user: SERVICE, part: 'limit-termostat' },
      { code: '118', meaning: 'Isıtma gidiş sensörü sorunu', causes: 'Sensör veya bağlantısı', user: SERVICE, part: 'ntc-sensoru' },
      { code: '1P1', meaning: 'Yetersiz sirkülasyon uyarısı', causes: 'Pompa, tesisatta hava veya kısmen kapalı vanalar', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '1P2', meaning: 'Yetersiz sirkülasyon uyarısı', causes: 'Pompa, tesisatta hava veya kısmen kapalı vanalar', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '1P3', meaning: 'Yetersiz sirkülasyon uyarısı', causes: 'Pompa, tesisatta hava veya kısmen kapalı vanalar', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '1P4', meaning: 'Yetersiz sirkülasyon uyarısı', causes: 'Pompa, tesisatta hava veya kısmen kapalı vanalar', user: SAFE_PRESSURE, part: 'sirkulasyon-pompasi' },
      { code: '205', meaning: 'Sıcak su giriş sensörü devresi açık', causes: 'Sensör veya kablosu', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: '301', meaning: 'EEPROM hatası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: '302', meaning: 'İletişim hatası', causes: 'Kart ile ekran/kumanda arasındaki bağlantı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: '303', meaning: 'Ana elektronik kart hatası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: '304', meaning: '15 dakikada 5’ten fazla reset yapıldı', causes: 'Tekrarlayan arıza nedeniyle çok sayıda reset', user: 'Kombiyi resetlemeye devam etmeyin; asıl arıza nedeni için servis çağırın.', part: 'elektronik-ana-kart' },
      { code: '305', meaning: 'Ana elektronik kart hatası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: '306', meaning: 'Ana elektronik kart hatası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: '307', meaning: 'Ana elektronik kart hatası', causes: 'Elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: '3P9', meaning: 'Planlı bakım zamanı – servis çağırın', causes: 'Bakım hatırlatıcısı', user: 'Yıllık bakım zamanı geldiğini gösterir; bakım için servis kaydı oluşturun.', part: 'elektronik-ana-kart' },
      { code: '501', meaning: 'Alev algılanmadı', causes: 'Gaz kesik veya basınç düşük, ateşleme veya iyonizasyon elektrodu, tıkalı yoğuşma gideri', user: SAFE_GAS, part: 'iyonizasyon-elektrodu' },
      { code: '502', meaning: 'Gaz valfi kapalıyken alev algılandı', causes: 'Alev algılama devresi veya gaz valfi', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: '504', meaning: 'Alev kopması', causes: 'Gaz basıncı, baca veya yanma ayarı', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: '5P1', meaning: 'Birinci ateşleme denemesi başarısız', causes: 'Gaz beslemesi veya ateşleme sistemi', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: '5P2', meaning: 'İkinci ateşleme denemesi başarısız', causes: 'Gaz beslemesi veya ateşleme sistemi', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: '5P3', meaning: 'Alev kesildi', causes: 'Gaz beslemesi, iyonizasyon veya baca', user: SAFE_GAS, part: 'iyonizasyon-elektrodu' },
      { code: '610', meaning: 'Ana eşanjörde aşırı ısınma', causes: 'Ana eşanjör sıcaklık emniyeti; sirkülasyon veya tıkanma', user: SERVICE, part: 'ana-esanjor' },
      { code: '612', meaning: 'Yetersiz fan devri', causes: 'Fan, kablo veya baca tıkanıklığı', user: SERVICE, part: 'fan-motoru' },
    ],
  },
  {
    slug: 'eca',
    name: 'E.C.A.',
    verified: true,
    intro:
      'E.C.A. Confeo Premix yoğuşmalı kombiler arızaları “E” (kalıcı arıza, reset gerektirir) ve “F” (geçici arıza) ile başlayan kodlarla gösterir. Aşağıdaki tablo E.C.A.’nın yayımladığı Confeo Premix P 14–35 kW Türkçe kullanım kılavuzundaki hata kodları bölümünden derlenmiştir; başka E.C.A. modellerinde kodların anlamı farklı olabilir.',
    sources: [
      { title: 'E.C.A., Confeo Premix P 14/20/24/28/30/35 HM/HCH/HST yoğuşmalı kombi kullanım kılavuzu, “Hata kodları” bölümü', url: 'https://eca.com.tr/uploads/documents//bac/0bb94501-0b67-4fc8-bda7-b43e754ca37c.pdf', models: 'Confeo Premix P 14–35 kW' },
    ],
    codes: [
      { code: 'E01', meaning: 'Ateşleme hatası', causes: 'Kombiye gaz gelmiyor', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: 'E02', meaning: 'Yanlış alev sinyali', causes: 'Gaz valfi kapalıyken brülörde alev algılandı', user: SAFE_RESET, part: 'alev-algilama-sistemi' },
      { code: 'E03', meaning: 'Aşırı sıcaklık uyarısı', causes: 'Gidiş veya dönüş sıcaklığı 90 °C’yi aştı', user: 'Tesisat vanalarından en az birinin açık olduğunu kontrol edin, bir kez reset yapın; tekrar ederse servis çağırın.', part: 'limit-termostat' },
      { code: 'E15', meaning: 'Sıcaklık sensörleri ölçüm sapması', causes: 'Sıcaklık sensörleri arızalı olabilir', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'E16', meaning: 'Gidiş suyu sıcaklık sensörü hatası', causes: 'Gidiş sensöründe sıcaklık değişimi algılanmıyor', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'E17', meaning: 'Dönüş suyu sıcaklık sensörü hatası', causes: 'Dönüş sensöründe sıcaklık değişimi algılanmıyor', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'E18', meaning: 'Sıcaklık sensörü hatası', causes: 'Sensör üzerindeki sıcaklık değişimi çok hızlı', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'E33', meaning: 'Dönüş suyu sıcaklık sensörü arızası', causes: 'Sensörde kısa devre veya açık devre', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'E35', meaning: 'Gidiş suyu sıcaklık sensörü arızası', causes: 'Sensörde kısa devre veya açık devre', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'E38', meaning: 'Son su dolumundan bir hafta sonra düşük su basıncı', causes: 'Tesisatta veya kombide su kaçağı', user: SAFE_RESET, part: 'su-basinc-sensoru' },
      { code: 'E44', meaning: 'Gaz valfi açılma hatası', causes: 'Gaz valfi arızalı olabilir', user: SAFE_RESET, part: 'gaz-valfi' },
      { code: 'E64', meaning: 'Donanım hatası 1', causes: 'Elektronik kartta özel hata', user: 'Cihazı kapatıp açın; devam ederse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'E65', meaning: 'Donanım hatası 2', causes: 'Elektronik kartta özel hata', user: 'Cihazı kapatıp açın; devam ederse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'E80', meaning: 'Gidiş-dönüş sensör kontrol hatası', causes: 'Dönüş sıcaklığı gidiş sıcaklığından yüksek', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: 'E82', meaning: 'Alev kaybı hatası (art arda 12’den fazla)', causes: 'Alev algılama sorunu', user: SAFE_RESET, part: 'iyonizasyon-elektrodu' },
      { code: 'E83', meaning: 'Ana eşanjör sorunu', causes: 'Son bir ayda iki kez yüksek baca gazı sıcaklığı (F07)', user: SAFE_RESET, part: 'ana-esanjor' },
      { code: 'E98', meaning: 'Donanım hatası 3', causes: 'Elektronik kartta özel hata', user: 'Cihazı kapatıp açın; devam ederse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'E99', meaning: 'Donanım hatası 4', causes: 'Elektronik kartta özel hata', user: 'Cihazı kapatıp açın; devam ederse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'F05', meaning: 'Fan geri bildirim hatası', causes: 'Fan veya fan kablosu', user: SERVICE, part: 'fan-motoru' },
      { code: 'F07', meaning: 'Aşırı baca gazı sıcaklığı', causes: 'Baca gazı sıcaklığı 95 °C’yi aştı', user: SERVICE, part: 'baca-sistemi' },
      { code: 'F10', meaning: 'Yetersiz su sirkülasyonu', causes: 'Tesisat tıkanıklığı', user: SERVICE, part: 'sirkulasyon-pompasi' },
      { code: 'F13', meaning: 'Fazla resetleme', causes: 'Bir saat içinde 5’ten fazla reset', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F34', meaning: 'Düşük besleme gerilimi', causes: 'Şebeke gerilimi 170 V’un altına düştü', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F36', meaning: 'Şebeke frekansı hatası', causes: 'Elektrik şebekesi sorunu', user: 'Cihazı kapatıp açın; devam ederse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'F37', meaning: 'Düşük su basıncı', causes: 'Tesisat basıncı 0,4 bar’ın altına düştü', user: 'Basıncı kontrol edin; kılavuza göre 1,5–2 bar’a kadar doldurun (0,8 bar üzerinde cihaz arızadan çıkar). Vanaları ve tesisatı kaçağa karşı kontrol edin; sürerse servis çağırın.', part: 'su-basinc-sensoru' },
      { code: 'F39', meaning: 'Dış hava sensörü hatası', causes: 'Dış hava sensörü arızalı olabilir', user: SAFE_RESET, part: 'sicaklik-sensorleri' },
      { code: 'F40', meaning: 'Yüksek su basıncı', causes: 'Su basıncı 2,9 bar’ın üzerine çıktı', user: 'Basıncı kontrol edin; cihazın elektriğini kesip yeniden çalıştırın. Sürerse servis çağırın.', part: 'emniyet-ventili' },
      { code: 'F42', meaning: 'Otomatik su dolumu tamamlanmadı', causes: 'Doldurma valfi arızalı veya şebeke basıncı yetersiz', user: SERVICE, part: 'doldurma-muslugu' },
      { code: 'F43', meaning: 'Otomatik doldurma sonrası düşük basınç', causes: 'Doldurma valfi arızalı veya şebeke basıncı yetersiz', user: SERVICE, part: 'doldurma-muslugu' },
      { code: 'F47', meaning: 'Su basınç sensörü hatası', causes: 'Sensör takılı değil veya temassızlık', user: SAFE_RESET, part: 'su-basinc-sensoru' },
      { code: 'F49', meaning: 'Modülasyonlu oda termostatı iletişim hatası', causes: 'Oda termostatı arızalı veya bağlantı sorunu', user: 'Cihazı kapatıp açın ve reset yapın; devam ederse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'F50', meaning: 'Boyler sensörü hatası', causes: 'Boyler sensörü arızalı olabilir', user: SAFE_RESET, part: 'sicaklik-sensorleri' },
      { code: 'F52', meaning: 'Kullanım suyu sıcaklık sensörü hatası', causes: 'Sensör arızalı olabilir', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'F53', meaning: 'Baca gazı sıcaklık sensörü hatası', causes: 'Sensörde kısa veya açık devre', user: SERVICE, part: 'baca-sistemi' },
      { code: 'F81', meaning: 'Sıcaklık sensörü sapma testi beklemesi', causes: 'Sıcaklık sensörleri arızalı olabilir', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F201', meaning: 'Anakart ile arayüz kartı iletişim hatası', causes: 'Kartlarda veya kablo bağlantısında sorun', user: SERVICE, part: 'elektronik-ana-kart' },
    ],
  },
  {
    slug: 'airfel',
    name: 'Airfel',
    verified: true,
    intro:
      'Airfel Maestro Power yoğuşmalı kombiler arızaları tire ile ayrılmış iki parçalı kodlarla gösterir (örneğin 11-64, HJ-09). Aşağıdaki tablo Airfel’in yayımladığı Maestro Power Türkçe kullanım kılavuzundaki “Hata kodları ve muhtemel çözümleri” bölümünden derlenmiştir; başka Airfel modellerinde kodların anlamı farklı olabilir.',
    sources: [
      { title: 'Airfel, Maestro Power duvar tipi yoğuşmalı kazan kullanım kılavuzu (A2CPN023BATR, A2CPN026BATR, A2CPN030BATR, A2CPN036BATR), Bölüm 8 “Hata kodları ve muhtemel çözümleri”', url: 'https://airfel.com/uploads/files/Maestro-power-kullanim_k%C4%B1lavuzu.pdf', models: 'Maestro Power 23, 26, 30 ve 36 kW' },
    ],
    codes: [
      { code: '10-64', meaning: 'Gaz valfi devresi hatası', causes: 'Gaz valfi veya devresi', user: SAFE_RESET, part: 'gaz-valfi' },
      { code: '11-64', meaning: 'Alev oluşmadı', causes: 'Gaz vanası kapalı veya gaz yok; üç başarısız ateşleme denemesi', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: '11-67', meaning: 'Alev kaybı', causes: 'Geçici hata; kombi tekrar devreye girer', user: 'Kombinin tekrar devreye girmesini bekleyin; tekrar ederse servis çağırın.', part: 'iyonizasyon-elektrodu' },
      { code: '13-64', meaning: 'Fan hızı hatası', causes: 'Fan motoru veya bağlantısı', user: SAFE_RESET, part: 'fan-motoru' },
      { code: '16-64', meaning: 'Yüksek baca gazı sıcaklığı', causes: 'Baca gazı sıcaklığı sınırı aştı', user: SAFE_RESET, part: 'baca-sistemi' },
      { code: '1J-64', meaning: 'Limit termostat hatası', causes: 'Aşırı ısınma; kapalı radyatör vanaları veya düşük basınç', user: 'Radyatör vanalarının açık olduğunu ve basıncı kontrol edin, bir kez reset yapın; tekrar ederse servis çağırın.', part: 'limit-termostat' },
      { code: '80-01', meaning: 'Dönüş sıcaklık sensörü hatası', causes: 'Sensör veya kablosu', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: '81-01', meaning: 'Gidiş sıcaklık sensörü hatası', causes: 'Sensör veya kablosu', user: SAFE_RESET, part: 'ntc-sensoru' },
      { code: '8A-46', meaning: 'Donmaya karşı koruma', causes: 'Gidiş sensörü 1 °C’nin altında', user: 'Suyun 1 °C’nin üzerine çıkmasını bekleyin; kombi kendiliğinden devreye girer.', part: 'ntc-sensoru' },
      { code: 'E1-64', meaning: 'Yanlış alev sinyali', causes: 'Alev algılama devresi', user: SAFE_RESET, part: 'alev-algilama-sistemi' },
      { code: 'E1-69', meaning: 'Parametre (CRC) hatası', causes: 'Elektronik kart parametreleri', user: SAFE_RESET, part: 'elektronik-ana-kart' },
      { code: 'E1-71', meaning: 'Kilitlenme hatası', causes: 'Kalıcı hata', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'E1-73', meaning: 'Dahili kart hatası', causes: 'Elektronik kart', user: SAFE_RESET, part: 'elektronik-ana-kart' },
      { code: 'H9-01', meaning: 'Dış hava sensörü hatası', causes: 'Kombi çalışır, dış hava sensörü devre dışı', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'HC-01', meaning: 'Kullanım sıcak suyu hatası', causes: 'Kombi çalışır; sıcak su konforu etkilenir', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'HJ-08', meaning: 'Yüksek sistem basıncı', causes: 'Tesisat basıncı çok yüksek', user: 'Kılavuza göre basıncı radyatörden su boşaltarak 0,8 bar’a indirin; emin değilseniz servis çağırın.', part: 'emniyet-ventili' },
      { code: 'HJ-09', meaning: 'Düşük sistem basıncı', causes: 'Tesisatta su eksikliği', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: 'HJ-10', meaning: 'Su basıncı sensörü hatası', causes: 'Sensör veya bağlantısı', user: SERVICE, part: 'su-basinc-sensoru' },
      { code: 'J6-01', meaning: 'Yüksek gidiş suyu sıcaklığı', causes: 'Kapalı radyatör vanaları veya düşük basınç', user: 'Radyatör vanalarını ve basıncı kontrol edin, gerekiyorsa reset yapın; tekrar ederse servis çağırın.', part: 'limit-termostat' },
      { code: 'J6-21', meaning: 'Dönüş sıcaklığı gidişten yüksek', causes: 'Sirkülasyon veya sensör sorunu', user: 'Reset gerekmez; kombi bir süre sonra devreye girer. Tekrar ederse servis çağırın.', part: 'sirkulasyon-pompasi' },
      { code: 'JJ-64', meaning: 'Baca gazı sıcaklık sensörü hatası', causes: 'Sensör veya kablosu', user: SAFE_RESET, part: 'baca-sistemi' },
      { code: 'U4-67', meaning: 'Reset denetimi', causes: 'Çok sayıda reset', user: 'Kombinin elektriğini kesip yeniden açın; tekrar ederse servis çağırın.', part: 'elektronik-ana-kart' },
      { code: 'U5-01', meaning: 'Oda termostatı bağlantı hatası', causes: 'Termostat bağlantısı 3 dakikadan uzun süre kesik', user: 'Termostat bağlantısını kontrol edin; kombiyi kapatıp açın. Sürerse servis çağırın.', part: 'elektronik-ana-kart' },
    ],
  },
  {
    slug: 'ferroli',
    name: 'Ferroli',
    verified: true,
    intro:
      'Ferroli BlueHelix serisi yoğuşmalı kombiler arızaları “A” (kalıcı arıza, reset gerektirir) ve “F” (geçici arıza) ile başlayan kodlarla gösterir. Aşağıdaki tablo Ferroli’nin yayımladığı BlueHelix Prima 24 C kullanım, montaj ve bakım kılavuzundaki arıza tablosundan derlenmiştir; diğer BlueHelix modellerinde kodlar benzer olsa da kesin anlam için cihazınızın kılavuzu esastır.',
    sources: [
      { title: 'Ferroli, BlueHelix Prima 24 C kullanım, montaj ve bakım kılavuzu (cod. 3541R820EN, Rev. 03 – 03/2020), arıza listesi', url: 'https://media.ferroli.com/media/1583493420.pdf', models: 'BlueHelix Prima 24 C (BlueHelix ailesi)' },
    ],
    codes: [
      { code: 'A01', meaning: 'Brülör ateşlemiyor', causes: 'Gaz yok veya gaz basıncı yetersiz, ateşleme/algılama elektrodu, tıkalı sifon, tıkalı baca, gaz valfi', user: SAFE_GAS, part: 'atesleme-elektrodu' },
      { code: 'A02', meaning: 'Brülör kapalıyken alev sinyali', causes: 'İyonizasyon elektrodu veya kablosu topraklamada, tıkalı sifon, kart arızası', user: SERVICE, part: 'alev-algilama-sistemi' },
      { code: 'F05', meaning: 'Fan arızası', causes: '230 V besleme yok, takometre sinyali kesik, fan hasarlı', user: SERVICE, part: 'fan-motoru' },
      { code: 'A06', meaning: 'Ateşlemeden sonra alev yok', causes: 'İyonizasyon elektrodu, kararsız alev, tıkalı baca veya sifon, yanlış kalibrasyon', user: SERVICE, part: 'iyonizasyon-elektrodu' },
      { code: 'F15', meaning: 'Yüksek baca gazı sıcaklığı (uyarı)', causes: 'Baca gazı sondası aşırı sıcaklık algıladı; eşanjör veya baca', user: SERVICE, part: 'baca-sistemi' },
      { code: 'A07', meaning: 'Yüksek baca gazı sıcaklığı (kilitlenme)', causes: 'Baca gazı sondası aşırı sıcaklık algıladı; eşanjör veya baca', user: SERVICE, part: 'baca-sistemi' },
      { code: 'A08', meaning: 'Aşırı sıcaklık emniyeti devreye girdi', causes: 'Gidiş sensörü, su sirkülasyonu yok, sistemde hava', user: SERVICE, part: 'limit-termostat' },
      { code: 'A09', meaning: 'Eşanjör koruması devreye girdi', causes: 'Zayıf sirkülasyon, tıkalı eşanjör', user: SERVICE, part: 'ana-esanjor' },
      { code: 'F09', meaning: 'Aşırı sıcaklık koruması (geçici)', causes: 'Sirkülasyon yok veya sistemde hava, gidiş sensörü', user: SERVICE, part: 'sirkulasyon-pompasi' },
      { code: 'F10', meaning: 'Gidiş sensörü arızası', causes: 'Sensör hasarlı veya kablosunda kısa/açık devre', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F11', meaning: 'Dönüş sensörü arızası', causes: 'Sensör hasarlı veya kablosunda kısa/açık devre', user: SERVICE, part: 'ntc-sensoru' },
      { code: 'F12', meaning: 'Sıcak su sensörü arızası', causes: 'Sensör hasarlı veya kablosunda kısa/açık devre', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'F13', meaning: 'Baca gazı sondası arızası', causes: 'Sonda hasarlı veya kablosunda kısa/açık devre', user: SERVICE, part: 'baca-sistemi' },
      { code: 'A14', meaning: 'Baca emniyet düzeneği devreye girdi', causes: 'Son 24 saatte üç kez A07', user: SERVICE, part: 'baca-sistemi' },
      { code: 'F19', meaning: 'Kart parametre hatası', causes: 'Yanlış kart parametre ayarı', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F34', meaning: 'Besleme gerilimi 180 V’un altında', causes: 'Elektrik şebekesi sorunu', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F35', meaning: 'Yanlış şebeke frekansı', causes: 'Elektrik şebekesi sorunu', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'F37', meaning: 'Tesisat su basıncı hatalı', causes: 'Basınç çok düşük veya su basınç anahtarı hasarlı/bağlı değil', user: SAFE_PRESSURE, part: 'su-basinc-sensoru' },
      { code: 'F39', meaning: 'Dış hava sondası arızası', causes: 'Sonda hasarlı veya bağlantısı kesik', user: SERVICE, part: 'sicaklik-sensorleri' },
      { code: 'F62', meaning: 'Kalibrasyon gerekli', causes: 'Cihaz kalibrasyon bekliyor', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'A44', meaning: 'Çoklu istek hatası', causes: 'Tekrarlanan kısa süreli talepler', user: SERVICE, part: 'elektronik-ana-kart' },
      { code: 'A80', meaning: 'Gaz valfi sorunu', causes: 'Gaz valfi veya elektronik kart', user: SERVICE, part: 'gaz-valfi' },
      { code: 'A99', meaning: 'Genel hata', causes: 'Kalibrasyon veya elektronik kart', user: SERVICE, part: 'elektronik-ana-kart' },
    ],
  },
  // Doğrulanmış resmi Türkçe kaynağı bulunamayan markalar: kod uydurulmaz.
  ...[
  ].map(([slug, name]) => ({ slug, name, verified: false, codes: [] })),
];

// Sıra merkezi marka listesine göre (src/content/markalar.mjs)
brands.sort((a, b) => BRAND_SLUGS.indexOf(a.slug) - BRAND_SLUGS.indexOf(b.slug));

// Kodlar marka başına tek, genel bir tabloda gösterilir; modele göre ayrı bölüm yazılmaz.
// Aynı kod farklı cihaz serilerinin kılavuzlarında farklı anlamdaysa anlamlar birlikte verilir (anlamlar[]).
// Eski model gruplu adresler yönlendirme için b.eskiGruplar'da saklanır.
const kodAnahtari = (code) => code.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '');
const SERVIS_DIL = /servis gerektirir/i;
for (const b of brands) {
  if (!b.groups) continue;
  const birlesik = new Map();
  for (const g of b.groups) for (const c of g.codes) {
    const k = kodAnahtari(c.code);
    const m = birlesik.get(k);
    if (!m) { birlesik.set(k, { ...c, anlamlar: [c.meaning], nedenler: [c.causes] }); continue; }
    if (!m.anlamlar.includes(c.meaning)) m.anlamlar.push(c.meaning);
    if (!m.nedenler.includes(c.causes)) m.nedenler.push(c.causes);
    if (SERVIS_DIL.test(c.user) && !SERVIS_DIL.test(m.user)) m.user = c.user;
    if (!m.part && c.part) m.part = c.part;
  }
  b.eskiGruplar = b.groups;
  b.codes = [...birlesik.values()]
    .map(({ anlamlar, nedenler, ...c }) => ({ ...c, meaning: anlamlar.join(' / '), causes: nedenler.join('; '), ...(anlamlar.length > 1 ? { anlamlar } : {}) }))
    .sort((x, y) => x.code.localeCompare(y.code, 'tr', { numeric: true }));
  delete b.groups;
}

export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));

// Kodlarda kullanıcıya tek şey söylenir: kendisi müdahale etmesin, servis kaydı açsın, ekibimiz gelsin baksın.
// Su basıncıyla ilgili kodlar dahil. Basınç bilgisi (1,5 bar) kod tablolarının başında/sonunda genel not olarak verilir.
export const EKIP_GELSIN = 'Kombiye kendiniz müdahale etmeyin. Servis kaydı açın ya da bize WhatsApp’tan ulaşın; ekibimiz gelsin, kombinize baksın.';
export const BASINC_NOTU = 'Kombi çalışmıyorken ve içindeki su soğukken basınç göstergesi 1,5 bar civarında olmalıdır.';
const SU_KODU = /su (çok )?az|su yok|su eksik|yetersiz su(?! sirk)|kuru yanma|basıncı (çok )?düşük|düşük (su |sistem )?basınc|su basıncı hatalı/i;
export const suKoduMu = (c) => SU_KODU.test(c.meaning) && !/otomatik doldurma/i.test(c.meaning);
// Kodlar marka genelinde anlatılır: anlamın içindeki model etiketleri (ör. "(Nitromix P)") çıkarılır.
const MODEL_ETIKETI = /\s*\((Nitromix|Duotec|Luna|ecoTEC|Condens|Logamax|Vitodens|Clas|Genus|Panther|Lynx|Proteus|Bluehelix|Divacondens)[^)]*\)/g;
for (const b of brands) for (const c of b.codes || []) {
  c.meaning = c.meaning.replace(MODEL_ETIKETI, '');
  c.user = EKIP_GELSIN;
}
