// Yapay zekâ fotoğraf planı: her satır bir fotoğraf.
//   [sayfa yolu, bölüm (h2 id), sahne (İngilizce istem), alt metin (Türkçe)]
// Fotoğraf, sayfadaki o bölümün başlığından sonraki ilk paragrafın altına yerleşir (src/templates/foto.mjs).
// Üretim: node scripts/foto-uret.mjs --saglayici <gemini|openai-uyumlu|sdapi|cloudflare>  (ayrıntı: betiğin başı)
// Kurallar: yazı, rakam, logo, marka yok; teknisyen kıyafeti düz lacivert; kullanıcıya yalnızca güvenli işlemler gösterilir.

export const ORTAK =
  'Photorealistic professional photograph, natural soft light, sharp focus, horizontal 3:2 composition. ' +
  'Typical residential apartment in Ankara, Turkey. White wall-hung gas combi boiler of the kind used in Turkish homes. ' +
  'Technicians wear a plain navy work uniform with no logo. Absolutely no text, no letters, no numbers, no logos, ' +
  'no brand names, no labels, no stickers, no readable screens anywhere in the image. Realistic hands with five fingers, ' +
  'technically plausible pipework, uncluttered composition, editorial style.';

// Kombinin gerçeğe benzemesi için ayrıntılı tarif. Sahne kombi içeriyorsa istemin sonuna eklenir (istemOlustur).
export const STIL =
  'Real candid on-location photograph, shot on a 35mm full-frame camera with a 35mm lens at f/2.8, ISO 800, available window light mixed ' +
  'with warm indoor light, natural shadows, real skin texture and pores, slightly worn real-world surfaces, true-to-life colors, subtle depth ' +
  'of field, not staged, not a stock photo, horizontal 3:2 composition. Typical residential apartment in Ankara, Turkey. Technicians wear a ' +
  'plain navy work uniform with no logo. No text, no letters, no numbers, no logos, no brand names, no labels, no stickers anywhere. ' +
  'Realistic hands with five fingers.';
// Kapağı açık kombi: işletmenin kendi saha fotoğrafı referans verilir; model aynı gerçek kombiyi yeni bir açıdan yeniden kurar.
export const KOMBI_ACIK =
  'Use the reference photo to reproduce exactly the same real wall-hung gas combi boiler model with its genuine internal parts and layout, ' +
  'seen from a slightly different angle, in a new photograph. The boiler stays mounted on the wall and is switched off and cold during the ' +
  'service: no flame, no fire, no sparks. Scene:';
// Kapağı kapalı kombi: Türkiye'deki dairelerde görülen modern duvar tipi kombinin ön yüzü (deneme sonucu en gerçekçi tarif).
export const KOMBI_KAPALI =
  'The boiler is a real modern wall-hung gas combi boiler of the kind installed in Turkish apartments: a white enamelled steel box about 72 cm ' +
  'tall, 40 cm wide and 30 cm deep with softly rounded edges, mounted on the wall at eye level; across the lower front a glossy black ' +
  'horizontal control panel strip with a small dark unlit LCD and four small round buttons, a small round analogue pressure gauge with a plain ' +
  'dial in the panel; below the casing a short white plastic bottom cover and five pipes going down, copper and chrome pipes with small ' +
  'valves, one yellow-handled gas valve; a white round flue pipe goes up from the top of the boiler and turns into the wall.';
// Açık kombi sahnelerinde örnek: işletmenin kendi saha fotoğrafları (src/images-src/). saha-ariza en gerçekçi sonucu verdiği için 2/3 oranında.
export const REFERANSLAR = ['saha-ariza.jpg', 'saha-revizyon.jpg', 'saha-ariza.jpg'];

const KOMBI = /boiler|combi/i;
// Tezgâhta sökülmüş parça veya insansız alev/kıvılcım yakın çekimi: referans kombi sahneyi bozar, yalnızca metinle üretilir.
const TEZGAH = /workbench|work mat|on a table|on a desk/i;
const MAKRO = (s) => /^(macro|extreme close-up)/i.test(s) || (/flame|spark/i.test(s) && !/technician|hand|homeowner|person|man|woman/i.test(s));
const ACIK = /open|inside|interior|cover removed|internal|combustion chamber|hydraulic group|burner|exchanger|electrode|gas valve|pump|expansion vessel|circuit board|control board|sensor|diverter|three-way|fan|ignition|flame/i;
/** Plan satırından istem ve (gerekirse) referans görsel. n: satırın sırası, referansları dönüşümlü kullanmak için. */
export function istemOlustur([, , sahne], n = 0) {
  if (MAKRO(sahne)) return { istem: `${sahne}. Close-up detail photograph with no people in the frame. ${STIL}`, referans: null };
  if (KOMBI.test(sahne) && ACIK.test(sahne) && !TEZGAH.test(sahne))
    return { istem: `${KOMBI_ACIK} ${sahne}. Remove every logo, brand name and text. ${STIL}`, referans: REFERANSLAR[n % REFERANSLAR.length] };
  if (KOMBI.test(sahne)) return { istem: `${sahne}. ${KOMBI_KAPALI} ${STIL}`, referans: null };
  return { istem: `${sahne}. ${STIL}`, referans: null };
}

export const NEGATIF =
  'text, letters, numbers, watermark, logo, brand name, label, sticker, signature, blurry, deformed hands, extra fingers, cartoon, illustration, 3d render';

const KB = '/kombi-teknik-bilgi-merkezi/';
const P = (slug, scene, alt) => [`${KB}kombi-parcalari/${slug}/`, 'gorevi', scene, alt];
const A = (slug, scene, alt) => [`${KB}kombi-arizalari/${slug}/`, 'belirtiler', scene, alt];
const M = (cat, slug, bolum, scene, alt) => [`${KB}${cat}/${slug}/`, bolum, scene, alt];
const B = (slug, bolum, scene, alt) => [`/blog/${slug}/`, bolum, scene, alt];
const H = (slug, bolum, scene, alt) => [`/hizmetler/${slug}/`, bolum, scene, alt];
const I = (slug, scene, alt) => [`/bolgeler/${slug}-kombi-servisi/`, 'mahalleler', scene, alt];

export const fotolar = [
  // --- Kombi parçaları (30) -------------------------------------------------
  P('akis-turbini', "Close-up of a technician's hands holding a small water flow turbine sensor removed from the hot water line of a boiler, the opened boiler softly blurred behind", 'Teknisyenin elinde kombinin sıcak su hattından çıkarılmış akış türbini'),
  P('alev-algilama-sistemi', 'Technician shining a small flashlight on the thin flame sensing electrode above the burner bar inside the opened boiler, pointing at the electrode tip with a screwdriver', 'Açılmış kombide brülörün üzerindeki alev algılama elektrodunu gösteren teknisyen'),
  P('ana-esanjor', 'Technician inspecting the copper primary heat exchanger of an opened wall-hung gas boiler with a small flashlight', 'Açık kombide ana eşanjörü fenerle inceleyen teknisyen'),
  P('atesleme-elektrodu', "Technician's hands holding a removed ignition electrode pair with white ceramic insulators and checking the gap between the tips with a thin feeler gauge, the opened boiler blurred behind", 'Sökülmüş ateşleme elektrodunun uç aralığını kontrol eden teknisyen'),
  P('baca-sistemi', 'Exterior wall of a Turkish apartment building with a white concentric boiler flue terminal protruding horizontally below a balcony, crisp winter morning', 'Apartman dış duvarından çıkan yatay kombi baca ucu'),
  P('bruler', 'Technician cleaning the stainless steel burner bar inside the opened boiler with a soft brush, a small vacuum nozzle in the other hand', 'Açılmış kombide brülörü fırçayla temizleyen teknisyen'),
  P('debi-sensoru', "Technician's hands holding a compact plastic water flow sensor with wires next to the hydraulic group of an opened boiler", 'Açık kombinin su grubunun yanında debi sensörünü tutan teknisyen'),
  P('doldurma-muslugu', 'Hand turning a small blue filling tap under a white wall-hung boiler among neat copper pipes', 'Kombinin altındaki doldurma musluğunu açan el'),
  P('elektronik-ana-kart', 'Technician examining a green electronic control circuit board removed from a boiler on a clean workbench under a desk lamp', 'Kombiden sökülmüş elektronik ana kartı inceleyen teknisyen'),
  P('emniyet-ventili', 'Close-up of a brass pressure relief valve with a red cap and its drain pipe under a wall-hung boiler', 'Kombinin altındaki emniyet ventili ve tahliye borusu'),
  P('fan-motoru', 'Opened boiler showing the round black combustion fan at the top of the sealed chamber, a technician pointing at it with a screwdriver', 'Kombinin üst kısmındaki fan motorunu gösteren teknisyen'),
  P('gaz-dagitim-sistemi', 'Yellow-handled gas shut-off valve and gas pipe connection beneath a wall-hung boiler, tidy installation', 'Kombinin altındaki sarı kollu gaz vanası ve gaz bağlantısı'),
  P('gaz-valfi', 'Close-up of the gas valve block of a boiler with wiring connectors, inside an opened boiler casing', 'Açık kombi gövdesindeki gaz valfi bloğu'),
  P('genlesme-tanki', 'Red cylindrical expansion vessel behind the opened front of a wall-hung boiler, technician checking its air valve with a hand pump gauge', 'Genleşme tankının ön basıncını ölçen teknisyen'),
  P('hava-prosestati', 'Small round air pressure switch with two silicone tubes mounted near the fan inside an opened conventional boiler', 'Fanın yanındaki hava presostatı ve silikon hortumları'),
  P('iyonizasyon-elektrodu', "Technician's hands gently cleaning the tip of a thin removed ionisation electrode rod with a fine abrasive pad, the opened boiler blurred behind", 'Sökülmüş iyonizasyon elektrodunun ucunu temizleyen teknisyen'),
  P('kondens-sifonu', 'Transparent condensate trap under a condensing boiler with a thin drain hose leading to a sink drain', 'Yoğuşmalı kombinin altındaki şeffaf kondens sifonu'),
  P('limit-termostat', "Small round limit thermostat clipped to a copper pipe inside an opened boiler, a technician's finger pointing at it", 'Kombi içinde bakır boruya bağlı limit termostat'),
  P('manometre', 'Close-up of a round analog pressure gauge on a boiler with the needle in the middle green zone, dial markings soft and unreadable', 'Kombideki ibreli manometre'),
  P('ntc-sensoru', 'Macro photo of a tiny temperature sensor clipped onto a copper pipe with two thin wires inside a boiler', 'Bakır boruya klipsle takılmış NTC sıcaklık sensörü'),
  P('otomatik-hava-purjoru', 'Brass automatic air vent on top of a boiler circulation pump, close-up in soft light', 'Sirkülasyon pompasının üzerindeki otomatik hava pürjörü'),
  P('plakali-esanjor', 'Technician pointing with a screwdriver at the small plate heat exchanger in the hydraulic group at the bottom of the opened boiler, next to the pump', 'Açılmış kombinin alt kısmındaki plakalı eşanjörü gösteren teknisyen'),
  P('sicaklik-sensorleri', 'Several small boiler temperature sensors with wires laid out on a technician work mat next to a multimeter with a blank display', 'Servis matı üzerinde sıcaklık sensörleri ve ölçü aleti'),
  P('sigorta', 'Technician testing a small glass fuse from a boiler control board with multimeter probes, display blank', 'Kombi kartının sigortasını ölçü aletiyle test eden teknisyen'),
  P('sirkulasyon-pompasi', 'Circulation pump at the bottom of an opened wall-hung boiler, technician resting a hand on it to feel vibration', 'Açık kombide sirkülasyon pompasını kontrol eden teknisyen'),
  P('su-akis-anahtari', "Small flow switch assembly on the cold water inlet of a boiler's hydraulic group, close-up with a technician's screwdriver", 'Kombinin soğuk su girişindeki akış anahtarı'),
  P('su-basinc-sensoru', 'Technician unplugging the connector of a small water pressure sensor on the hydraulic block of an opened boiler', 'Kombinin su bloğundaki basınç sensörünün soketini çıkaran teknisyen'),
  P('tesisat-filtresi', 'Technician kneeling below a wall-hung boiler and unscrewing the clear plastic bowl of a magnetic central heating filter fitted on the return pipe, dark sludge in the bowl, a bucket and towel on the floor', 'Kombinin dönüş hattındaki tesisat filtresini açan teknisyen'),
  P('uc-yollu-vana', 'Three-way diverter valve with its actuator motor on the hydraulic group of an opened boiler, close-up', 'Kombinin su grubundaki üç yollu vana ve motoru'),
  P('yogusma-gideri', 'Grey plastic condensate pipe running from a condensing boiler down the wall into a drain, neat installation', 'Yoğuşmalı kombiden gidere inen yoğuşma suyu borusu'),

  // --- Kombi arızaları (30) --------------------------------------------------
  A('kombi-alev-algilamiyor', 'Homeowner in a knitted home sweater pressing the reset button once on the control panel of a wall-hung boiler in a kitchen, looking at the small display with a worried face', 'Kombinin reset tuşuna bir kez basan ev sahibi'),
  A('kombi-alevi-kesiyor', 'Homeowner in a home sweater checking that the yellow-handled gas valve under a wall-hung boiler is fully open, hand on the valve handle', 'Kombinin altındaki gaz vanasının açık olduğunu kontrol eden ev sahibi'),
  A('kombi-asiri-isiniyor', 'Heat haze rising from a hot copper pipe under a boiler, a hand held carefully at a distance', 'Kombinin altındaki aşırı ısınmış boruya yaklaşan el'),
  A('kombi-atesleme-yapmiyor', 'Homeowner in a winter cardigan pressing a button on a boiler control panel in a chilly kitchen', 'Kombinin tuşuna basan, hırkalı ev sahibi'),
  A('kombi-basinc-dusuruyor', 'Close-up of a boiler pressure gauge with the needle in the low red zone, markings blurred', 'İbresi düşük basınç bölgesinde duran kombi manometresi'),
  A('kombi-basinc-yukseltiyor', 'Boiler pressure gauge needle near the high red zone, water droplets on the relief valve pipe below', 'Yüksek basınç gösteren manometre ve damlayan emniyet ventili'),
  A('kombi-calisip-duruyor', 'Homeowner watching a wall-hung boiler with a stopwatch on a phone in hand, phone screen dark', 'Kısa sürede çalışıp duran kombiyi izleyen ev sahibi'),
  A('kombi-devreye-girmiyor', 'Cold living room, family wrapped in blankets on the sofa, a room thermostat on the wall and the boiler visible through the kitchen doorway', 'Kombi devreye girmediği için battaniyeye sarınmış aile'),
  A('kombi-donma-korumasina-geciyor', 'Wall-hung boiler installed on an enclosed balcony with frost patterns on the window glass, early winter morning', 'Camı buz tutmuş kapalı balkona kurulu kombi'),
  A('kombi-dusuk-basincta-calismiyor', 'Homeowner kneeling to look at the pressure gauge under a boiler with a small flashlight', 'Fenerle kombinin manometresine bakan ev sahibi'),
  A('kombi-ekranda-hata-gosteriyor', 'Close-up of a modern boiler digital display glowing with one abstract warning triangle icon, no letters or digits', 'Uyarı simgesi gösteren kombi ekranı'),
  A('kombi-elektrik-almiyor', 'Dark boiler display in the background; homeowner checking the electrical fuse box in an apartment hallway with a flashlight', 'Kombiye elektrik gelmediği için sigorta kutusunu kontrol eden ev sahibi'),
  A('kombi-fazla-gaz-yakiyor', 'Homeowner at a kitchen table looking at a utility bill sheet with unreadable print, a calculator beside, boiler on the wall behind', 'Doğal gaz faturasını inceleyen ev sahibi'),
  A('kombi-gec-isitiyor', 'Woman in a sweater touching a lukewarm radiator in a chilly bedroom, grey winter light from the window', 'Ilık kalan peteğe dokunan kadın'),
  A('kombi-hata-kodu-veriyor', "Hand holding a smartphone up to a boiler's display to photograph a warning icon, phone screen showing only the blurred display", 'Kombi ekranındaki uyarıyı telefonla fotoğraflayan el'),
  A('kombi-kisa-araliklarla-calisiyor', 'Homeowner standing in a kitchen watching a wall-hung boiler, a round wall clock with no numbers beside it, cup of tea in hand', 'Kısa aralıklarla çalışan kombiyi saatle izleyen ev sahibi'),
  A('kombi-petekleri-isitmiyor', 'Hand touching a cold white panel radiator under a window with frost outside', 'Soğuk kalan peteğe dokunan el'),
  A('kombi-peteklerin-tamamini-isitmiyor', 'Technician pointing an infrared thermometer at radiators in an apartment hallway to compare them, thermometer screen blank', 'Peteklerin sıcaklığını kızılötesi termometreyle karşılaştıran teknisyen'),
  A('kombi-pompa-sesi', "Technician pressing a mechanic's stethoscope against a boiler circulation pump to listen", 'Pompa sesini stetoskopla dinleyen teknisyen'),
  A('kombi-reset-istiyor', 'Close-up of a finger pressing a round button on a boiler control panel, icons only', 'Kombinin reset tuşuna basan parmak'),
  A('kombi-ses-yapiyor', 'Homeowner standing in a kitchen, head tilted, listening to a wall-hung boiler with a hand cupped near the ear', 'Kombiden gelen sesi dinleyen ev sahibi'),
  A('kombi-sicak-su-dalgali', 'Hand under a shower stream testing the water temperature, steam in a tiled bathroom', 'Duşta suyun sıcaklığını eliyle kontrol eden kişi'),
  A('kombi-sicak-su-vermiyor', 'Kitchen faucet running clear cold water, a hand pulling back from the cold, boiler on the adjacent wall', 'Mutfak musluğundan soğuk akan su'),
  A('kombi-sicak-suya-gecmiyor', 'Bathroom sink with the tap open, the boiler visible through the doorway with its burner off', 'Musluk açık olduğu hâlde çalışmayan kombi'),
  A('kombi-sigorta-attiriyor', 'Apartment circuit breaker panel with one switch flipped down, a hand reaching toward it', 'Kombi çalışınca atan sigorta şalteri'),
  A('kombi-su-akitiyor', 'Water drops falling from pipes under a wall-hung boiler into a small bowl placed on the floor', 'Kombinin altından damlayan su ve altına konmuş kap'),
  A('kombi-su-eksiltiyor', 'Homeowner opening the filling tap under a boiler while watching the analog pressure gauge', 'Doldurma musluğuyla kombiye su ekleyen ev sahibi'),
  A('kombi-surekli-kapaniyor', 'Boiler with a dark display in the evening, a cold radiator in the foreground', 'Kendiliğinden kapanan kombi ve soğuk petek'),
  A('kombi-suyu-isitmadan-devreden-cikiyor', 'Homeowner frowning at a wall-hung boiler whose small burner window is dark', 'Suyu ısıtmadan devreden çıkan kombiye bakan ev sahibi'),
  A('kombi-yuksek-basinca-cikiyor', 'Damp patch on the wall below the relief valve drain pipe of a boiler, gauge needle high above', 'Emniyet ventilinden su atan kombinin altındaki ıslaklık'),

  // --- Enerji verimliliği (8) ------------------------------------------------
  M('enerji-verimliligi', 'dis-hava-sensoru-ve-isitma-egrisi', 'isitma-egrisi', 'Small white outdoor temperature sensor mounted on the shaded exterior wall of an apartment, frosty morning', 'Binanın gölgeli cephesine takılmış dış hava sensörü'),
  M('enerji-verimliligi', 'isi-kayiplari-nereden-olur', 'binadan-kayip', 'Apartment building at dusk in winter with warm light glowing from old single-glazed windows, frost on the frames', 'Kışın eski pencerelerinden ısı kaçan apartman'),
  M('enerji-verimliligi', 'kombi-dogal-gaz-tuketimi-nasil-azaltilir', 'oncelik-sirasiyla-yapilacaklar', 'Hand turning a thermostatic radiator valve head under a window in a cosy living room', 'Termostatik vana başını ayarlayan el'),
  M('enerji-verimliligi', 'kombi-kapasitesi-nasil-secilir', 'iki-ihtiyac-tek-cihaz', 'Technician and homeowner discussing at a kitchen table with a hand-drawn floor plan sketch without text and a tape measure', 'Ev planı üzerinden kombi seçimini konuşan teknisyen ve ev sahibi'),
  M('enerji-verimliligi', 'kombinin-dusuk-verimle-calismasinin-nedenleri', 'teknik-nedenler', 'Technician holding a flue gas analyser probe in the test point of a boiler flue, analyser screen blank', 'Baca gazı analiz cihazıyla ölçüm yapan teknisyen'),
  M('enerji-verimliligi', 'oda-termostati-tuketimi-nasil-etkiler', 'termostat-ne-degistirir', 'Modern white wireless room thermostat on a living room wall with a softly glowing blank screen, family relaxing behind', 'Salon duvarındaki kablosuz oda termostatı'),
  M('enerji-verimliligi', 'termostatik-vana-ile-oda-bazli-isitma', 'her-oda-ayni-sicakligi-istemez', 'Calm bedroom with a radiator fitted with a thermostatic valve head, cool morning light', 'Yatak odasında termostatik vanalı petek'),
  M('enerji-verimliligi', 'yogusmali-kombi-verimi-nasil-artirilir', 'anahtar-donus-suyu-sicakligi', 'Modern condensing boiler on a kitchen wall with neat pipework and a grey condensate drain pipe', 'Mutfak duvarındaki yoğuşmalı kombi ve düzgün tesisatı'),

  // --- Kombi bakımı (7) ------------------------------------------------------
  M('kombi-bakimi', 'baca-gazi-analizi-nedir', 'ne-olculur', 'Technician inserting a combustion analyser probe into the flue of a wall-hung boiler, handheld analyser with blank screen', 'Kombi bacasına analiz probu yerleştiren teknisyen'),
  M('kombi-bakimi', 'bakimin-onemi', 'dort-temel-neden', 'Technician cleaning the burner of an opened boiler with a soft brush, tools neatly laid out on a mat', 'Açık kombide brülörü fırçayla temizleyen teknisyen'),
  M('kombi-bakimi', 'bakimsiz-kombide-gorulen-sorunlar', 'zamanla-gelisen-sorunlar', 'Soot and limescale covered heat exchanger next to a cleaned one on a workbench, side by side', 'Kirli ve temizlenmiş eşanjörün karşılaştırması'),
  M('kombi-bakimi', 'kombi-bakimi-nasil-yapilir', 'kontrol-listesi', 'Technician holding a clipboard with an unreadable checklist beside an opened boiler while the homeowner watches', 'Kontrol listesiyle bakım yapan teknisyen'),
  M('kombi-bakimi', 'kombi-ic-temizligi-ve-revizyon-farki', 'kisaca', 'Disassembled boiler components, fan, burner and pump, arranged on a protective mat during a major overhaul', 'Revizyon sırasında sökülüp mat üzerine dizilmiş kombi parçaları'),
  M('kombi-bakimi', 'servis-gelmeden-once-yapilacaklar', 'erisimi-kolaylastirin', 'Kitchen corner cleared around a wall-hung boiler, items moved away, clean floor, ready for a technician', 'Servis öncesi önü boşaltılmış kombi köşesi'),
  M('kombi-bakimi', 'yogusmali-kombi-bakimi', 'yogusmali-kombiye-ozgu-kontroller', 'Technician cleaning the transparent condensate trap of a condensing boiler over a small bucket', 'Yoğuşmalı kombinin kondens sifonunu temizleyen teknisyen'),

  // --- Kombi kullanımı (21) --------------------------------------------------
  M('kombi-kullanimi', 'kombi-bakimi-ne-zaman-yapilir', 'genel-oneri-yilda-bir-kez', 'Wall calendar page with one circled day and no readable text, autumn leaves seen through the kitchen window, boiler beside', 'Sonbaharda bakım günü işaretlenmiş duvar takvimi'),
  M('kombi-kullanimi', 'kombi-basinci-nasil-ayarlanir', 'basinci-yukseltmek-su-eklemek', 'One hand opening the filling tap under a boiler while the other points at the analog pressure gauge', 'Doldurma musluğunu açarken manometreyi izleyen el'),
  M('kombi-kullanimi', 'kombi-basinci-nasil-kontrol-edilir', 'neye-bakmali', 'Person crouching in front of a boiler reading the analog pressure gauge in morning light', 'Sabah kombinin manometresine bakan kişi'),
  M('kombi-kullanimi', 'kombi-donmaya-karsi-nasil-korunur', 'balkondaki-kombiler', 'Boiler on an enclosed balcony with pipes wrapped in grey foam insulation, snow falling outside', 'Kapalı balkonda boruları yalıtılmış kombi'),
  M('kombi-kullanimi', 'kombi-ekonomik-nasil-kullanilir', 'en-etkili-8-aliskanlik', 'Family in a warm living room wearing light sweaters, curtains closed at dusk, radiator under the window unobstructed', 'Akşamüstü perdeleri kapalı, sıcak salonda aile'),
  M('kombi-kullanimi', 'kombi-ekranindaki-semboller', 'sik-gorulen-simgeler-genel-anlamlariyla', 'Close-up of a boiler control panel with illuminated abstract icons of a flame, a radiator and a tap, no text', 'Alev, petek ve musluk simgeleri yanan kombi paneli'),
  M('kombi-kullanimi', 'kombi-gece-kapatilmali-mi', 'onerilen-gece-ayari', 'Dimly lit hallway at night, person lowering a wall thermostat before going to sleep', 'Uyumadan önce oda termostatını ayarlayan kişi'),
  M('kombi-kullanimi', 'kombi-kis-moduna-nasil-alinir', 'adim-adim', 'Hand turning the mode selector knob on a boiler panel to the radiator icon position', 'Kombi panelinde kış moduna çevrilen düğme'),
  M('kombi-kullanimi', 'kombi-nasil-acilir', 'acma', 'Finger pressing the power button on a white wall-hung boiler as its display lights up with icons', 'Kombinin açma tuşuna basan parmak'),
  M('kombi-kullanimi', 'kombi-nasil-kapatilir', 'uc-farkli-kapatma', 'Hand switching off the wall-mounted electrical switch next to a boiler', 'Kombinin yanındaki elektrik anahtarını kapatan el'),
  M('kombi-kullanimi', 'kombi-sicak-su-ayari-nasil-yapilir', 'nasil-ayarlanir', 'Hand adjusting the hot water knob marked with a tap icon on a boiler panel', 'Sıcak su ayar düğmesini çeviren el'),
  M('kombi-kullanimi', 'kombi-sicakligi-nasil-ayarlanir', 'iki-ayri-sicaklik', 'Boiler control panel with two knobs, one with a radiator icon and one with a tap icon, a hand turning the radiator knob', 'Kalorifer ve sıcak su için iki ayrı düğmesi olan kombi paneli'),
  M('kombi-kullanimi', 'kombi-su-basinci-ne-kadar-olmali', 'ozet-tablo', 'Macro of a boiler pressure gauge needle resting in the green middle zone, markings soft and unreadable', 'İbresi yeşil bölgede duran kombi manometresi'),
  M('kombi-kullanimi', 'kombi-surekli-acik-kalmali-mi', 'acik-birakmanin-faydalari', 'Boiler in standby with a small green status light in a quiet kitchen at night', 'Gece mutfakta bekleme konumundaki kombi'),
  M('kombi-kullanimi', 'kombi-uzun-sure-kullanilmayacaksa', 'kis-aylarinda', 'Packed suitcase and winter coat by the apartment door, a room thermostat on the wall nearby', 'Yolculuk öncesi kapının önünde bavul ve oda termostatı'),
  M('kombi-kullanimi', 'kombi-yaz-modunda-nasil-kullanilir', 'yaz-modu', 'Bright summer kitchen with an open window and green plants, boiler on the wall with only the tap icon lit', 'Yaz modunda çalışan kombi ve aydınlık mutfak'),
  M('kombi-kullanimi', 'kombi-yazin-kapatilir-mi', 'neden-elektrigi-acik-birakmali', 'Sunlit enclosed balcony in summer, wall-hung boiler with its small power light on', 'Yazın elektriği açık bırakılmış kombi'),
  M('kombi-kullanimi', 'kombide-basinc-nasil-okunur', 'ibreli-manometre', 'Side by side close-up of an analog pressure gauge and a boiler digital display showing an abstract pressure bar icon', 'İbreli manometre ve dijital basınç göstergesi'),
  M('kombi-kullanimi', 'oda-termostati-nasil-kullanilir', 'dogru-konum', 'Room thermostat mounted on an inner living room wall at chest height, away from windows and radiators', 'İç duvara, pencere ve petekten uzağa takılmış oda termostatı'),
  M('kombi-kullanimi', 'petek-sicakligi-nasil-ayarlanir', 'kac-derece-olmali', 'Hand turning the radiator temperature knob on a boiler panel, a warm radiator softly blurred behind', 'Petek sıcaklığı düğmesini ayarlayan el'),
  M('kombi-kullanimi', 'yogusmali-kombi-nasil-kullanilir', 'altin-kural-dusuk-sicaklik-uzun-sure', 'Calm modern apartment heated by a condensing boiler, low winter sun across the floor', 'Yoğuşmalı kombiyle ısınan sakin, modern daire'),

  // --- Kombi nasıl çalışır (18) ----------------------------------------------
  M('kombi-nasil-calisir', 'elektronik-kontrol-kartinin-calisma-prensibi', 'girisler-ve-cikislar', 'Macro of a boiler control circuit board with relays, connectors and colourful wires', 'Kombi kontrol kartındaki röleler ve bağlantılar'),
  M('kombi-nasil-calisir', 'gaz-ve-hava-sisteminin-gorevi', 'iki-besleme-hatti', 'Opened condensing boiler showing the fan and gas valve connected to the burner assembly', 'Fan ve gaz valfinin brülöre bağlandığı açık kombi'),
  M('kombi-nasil-calisir', 'genlesme-sisteminin-calisma-prensibi', 'membranli-genlesme-tanki', "Red expansion vessel standing on a workshop bench, a technician's hand on its air valve", 'Atölye tezgâhındaki kırmızı genleşme tankı'),
  M('kombi-nasil-calisir', 'isi-esanjorunun-calisma-prensibi', 'esanjor-ne-demektir', 'Close-up of a copper finned primary heat exchanger with warm light reflections', 'Bakır kanatlı ana eşanjörün yakın görünümü'),
  M('kombi-nasil-calisir', 'kombi-sicakligi-nasil-kontrol-eder', 'iki-asamali-kontrol', 'Room thermostat on a wall in sharp focus, a wall-hung boiler softly blurred in the kitchen behind', 'Önde oda termostatı, arkada kombi'),
  M('kombi-nasil-calisir', 'kombinin-alev-olusturma-sureci', 'atesleme-sirasi', 'Technician pointing at the ignition electrode above the burner of the opened boiler while explaining to the homeowner beside him', 'Ateşleme elektrodunu ev sahibine gösteren teknisyen'),
  M('kombi-nasil-calisir', 'kombinin-baca-ve-atik-gaz-sistemi', 'yatay-ve-dikey-baca', 'Concentric flue pipe leaving the top of a wall-hung boiler and passing through the kitchen wall with a slight slope', 'Kombiden dış duvara uzanan eş eksenli baca borusu'),
  M('kombi-nasil-calisir', 'kombinin-guvenlik-sistemleri', 'katmanli-koruma', 'Technician in gloves testing the safety devices of an opened boiler with multimeter probes, display blank', 'Kombinin emniyet elemanlarını ölçü aletiyle test eden teknisyen'),
  M('kombi-nasil-calisir', 'kombinin-kalorifer-modunda-calismasi', 'isitma-dongusu', 'Warm radiator in a cosy living room with the boiler visible through the open kitchen door', 'Sıcak petek ve mutfakta çalışan kombi'),
  M('kombi-nasil-calisir', 'kombinin-sicak-su-modunda-calismasi', 'sicak-su-nasil-baslar', 'Steaming hot water flowing from a kitchen faucet into a sink, the boiler on the adjacent wall', 'Mutfak musluğundan akan buharlı sıcak su'),
  M('kombi-nasil-calisir', 'kombinin-temel-calisma-prensibi', 'adim-adim-calisma', 'Front view of an opened wall-hung boiler with its burner, fan, pump and heat exchanger visible, neat lighting', 'Ön kapağı açılmış kombinin iç düzeni'),
  M('kombi-nasil-calisir', 'konvansiyonel-ve-yogusmali-kombi-farklari', 'temel-fark-atik-gazdaki-isi', 'Two white wall-hung boilers side by side on a neutral wall, one with a grey condensate drain pipe', 'Yan yana konvansiyonel ve yoğuşmalı kombi'),
  M('kombi-nasil-calisir', 'pompanin-calisma-prensibi', 'santrifuj-pompa', 'Disassembled circulation pump showing its impeller on a technician bench', 'Sökülmüş sirkülasyon pompası ve pervanesi'),
  M('kombi-nasil-calisir', 'sensorlerin-calisma-sistemi', 'kombinin-duyu-organlari', "Technician measuring a temperature sensor's resistance with multimeter probes inside a boiler, display blank", 'Sensörün direncini ölçen teknisyen'),
  M('kombi-nasil-calisir', 'sirkulasyon-sisteminin-gorevi', 'kapali-devre', 'Flow and return pipes with valves under a boiler, neat copper installation', 'Kombinin altındaki gidiş ve dönüş boruları'),
  M('kombi-nasil-calisir', 'uc-yollu-vananin-calisma-prensibi', 'bir-giris-iki-cikis', 'Technician holding a three-way diverter valve cartridge removed from a boiler', 'Kombiden sökülmüş üç yollu vana kartuşu'),
  M('kombi-nasil-calisir', 'yanma-sisteminin-calisma-prensibi', 'tam-yanma-icin-uc-kosul', 'Technician holding a flue gas analyser probe in the test port on the flue pipe above a wall-hung boiler, analyser screen dark', 'Baca gazı analiz cihazıyla yanmayı ölçen teknisyen'),
  M('kombi-nasil-calisir', 'yogusmali-kombinin-calisma-prensibi', 'yogusma-suyu', 'Macro of condensate droplets inside a clear trap under a condensing boiler', 'Yoğuşmalı kombide sifona akan yoğuşma suyu damlaları'),

  // --- Petek ve kalorifer tesisatı (19) --------------------------------------
  M('petek-ve-kalorifer-tesisati', 'isinma-sistemi-neden-verimsiz-calisir', 'verim-kaybinin-dort-kaynagi', 'Radiator hidden behind long heavy curtains and a sofa in a living room', 'Perde ve kanepe arkasında kalan petek'),
  M('petek-ve-kalorifer-tesisati', 'kalorifer-filtresi-ne-ise-yarar', 'gorevi', 'Technician opening a magnetic heating filter and showing black sludge collected in its bowl', 'Manyetik filtrede biriken siyah tortuyu gösteren teknisyen'),
  M('petek-ve-kalorifer-tesisati', 'kalorifer-tesisati-nasil-calisir', 'temel-yapi', 'Apartment hallway with radiators connected by neat white pipes along the skirting board', 'Süpürgelik boyunca giden kalorifer boruları ve petekler'),
  M('petek-ve-kalorifer-tesisati', 'kombi-pompasinin-gorevi-nedir', 'kisaca', 'Close-up of the circulation pump at the bottom of a boiler with connected pipes, soft light', 'Kombinin altındaki sirkülasyon pompası'),
  M('petek-ve-kalorifer-tesisati', 'petek-nasil-calisir', 'petek-bir-isi-yayicidir', 'White double panel radiator under a window warming a cosy room, warm light', 'Pencere altında odayı ısıtan çift panelli petek'),
  M('petek-ve-kalorifer-tesisati', 'petek-neden-alttan-soguk-kalir', 'neden-alt-kisim', 'Hand touching the lower part of a radiator that is cold while the top is warm', 'Peteğin alt kısmına dokunan el'),
  M('petek-ve-kalorifer-tesisati', 'petek-neden-isinmaz', 'tek-petek-isinmiyorsa', 'Person checking a radiator valve in a cold bedroom', 'Isınmayan peteğin vanasını kontrol eden kişi'),
  M('petek-ve-kalorifer-tesisati', 'petek-neden-ustten-soguk-kalir', 'ne-yapmali', 'Bleeding a radiator with a small radiator key while a cloth catches the drips', 'Anahtarla peteğin havasını alan el'),
  M('petek-ve-kalorifer-tesisati', 'petek-neden-yarim-isinir', 'giris-tarafi-sicak-uzak-taraf-soguksa', 'Technician pointing an infrared thermometer at the far end of a long radiator, screen blank', 'Uzun peteğin uzak ucunu termometreyle ölçen teknisyen'),
  M('petek-ve-kalorifer-tesisati', 'petek-temizligi-ne-zaman-gerekir', 'temizlik-ihtiyacini-gosteren-belirtiler', 'Dark muddy water draining from a radiator valve into a white bucket', 'Petekten boşaltılan koyu renkli su'),
  M('petek-ve-kalorifer-tesisati', 'petek-temizligi-nedir', 'makineli-temizlik-nasil-yapilir', 'Power flushing machine connected with hoses to a home heating system, technician operating it, floor protected', 'Petek temizleme makinesini çalıştıran teknisyen'),
  M('petek-ve-kalorifer-tesisati', 'petek-vanalari-nasil-calisir', 'bir-petegin-uzerindeki-vanalar', 'Close-up of the valves on both ends of a radiator: a thermostatic head and a lockshield valve', 'Peteğin iki yanındaki vanalar'),
  M('petek-ve-kalorifer-tesisati', 'peteklerde-hava-nasil-olusur', 'hava-nasil-alinir', 'Close-up of air and a few droplets escaping from a radiator bleed valve, key in hand', 'Peteğin hava alma vidasından çıkan hava'),
  M('petek-ve-kalorifer-tesisati', 'peteklerin-verimli-calismasi', 'isinin-odaya-ulasmasini-kolaylastirin', 'Clean radiator with a reflective panel behind it and an open space in front', 'Arkasına yansıtıcı yerleştirilmiş, önü açık petek'),
  M('petek-ve-kalorifer-tesisati', 'sirkulasyon-pompasi-nasil-calisir', 'kademe-ve-otomatik-ayar', 'Modern high-efficiency circulation pump with a control button and small LED lights, close-up', 'Kademe ayarlı modern sirkülasyon pompası'),
  M('petek-ve-kalorifer-tesisati', 'termostatik-vana-nedir', 'nasil-calisir', 'Close-up of a hand turning a thermostatic radiator valve head in a cosy room', 'Termostatik vana başını çeviren el'),
  M('petek-ve-kalorifer-tesisati', 'tesisat-suyu-neden-kirlenir', 'siyah-camurun-kaynagi-korozyon', 'Glass jar of black sludgy heating water held up against window light', 'Kalorifer tesisatından alınmış siyah çamurlu su'),
  M('petek-ve-kalorifer-tesisati', 'tesisatta-hava-nasil-olusur', 'belirtiler', 'Person leaning toward a radiator listening to a gurgling sound, hand near the ear', 'Petekten gelen fokurtu sesini dinleyen kişi'),
  M('petek-ve-kalorifer-tesisati', 'tesisattaki-su-basinci-neden-onemlidir', 'basinc-uc-seyi-korur', 'Boiler pressure gauge and filling tap together under the boiler, clean installation', 'Kombi altındaki manometre ve doldurma musluğu'),

  // --- Blog (30 yazı × 2) ----------------------------------------------------
  B('ankara-kis-sartlarinda-verimli-isinma', '1-sabit-ve-makul-bir-ic-sicaklik', 'Snowy apartment blocks seen from a warm window with a radiator below the sill', 'Karlı apartman manzarası ve pencere altındaki sıcak petek'),
  B('ankara-kis-sartlarinda-verimli-isinma', '4-kuru-havaya-dikkat', 'Humidifier releasing gentle mist beside a radiator in a living room', 'Petek yanında çalışan nemlendirici'),
  B('dogal-gaz-faturasi-nasil-okunur', 'm-ve-kwh', 'Natural gas meter on an apartment wall, close-up, digits blurred', 'Apartman duvarındaki doğal gaz sayacı'),
  B('dogal-gaz-faturasi-nasil-okunur', 'kendi-takibinizi-yapin', 'Person writing meter readings into a notebook at a kitchen table, handwriting unreadable', 'Sayaç değerlerini deftere not eden kişi'),
  B('internetteki-hata-kodu-listeleri-neden-yaniltir', 'sorun-1-ayni-kod-farkli-anlam', 'Person comparing a smartphone and an open boiler manual booklet, puzzled, screens and pages unreadable', 'Telefon ile kullanım kılavuzunu karşılaştıran kişi'),
  B('internetteki-hata-kodu-listeleri-neden-yaniltir', 'sorun-4-riskli-cozum-onerileri', 'Hand holding a screwdriver pausing in front of a closed boiler casing, deciding not to open it', 'Kombinin kapağını açmaktan vazgeçen el'),
  B('kis-oncesi-kombi-bakimi', 'sizin-kontrol-edebilecekleriniz', 'Homeowner checking the boiler pressure gauge in autumn, yellow leaves outside the window', 'Sonbaharda kombi basıncını kontrol eden ev sahibi'),
  B('kis-oncesi-kombi-bakimi', 'servis-bakiminda-yapilmasi-gerekenler', 'Technician servicing an opened boiler with tools laid on a mat', 'Açık kombide bakım yapan teknisyen'),
  B('kis-ortasi-kombi-kontrol-listesi', 'aylik-10-dakikalik-kontrol', 'Person with a clipboard checklist standing in front of a boiler in winter, page unreadable', 'Kontrol listesiyle kombinin önünde duran kişi'),
  B('kis-ortasi-kombi-kontrol-listesi', 'soguk-dalgasi-oncesi', 'Snow storm outside an enclosed balcony window, insulated pipes under the boiler', 'Kar fırtınası sırasında yalıtılmış borular ve kombi'),
  B('kis-ortasinda-kombi-bozulursa', 'ilk-15-dakika-basit-nedenleri-eleyin', 'Person in a winter coat indoors checking the boiler panel with a flashlight', 'Montla evde kombi panelini kontrol eden kişi'),
  B('kis-ortasinda-kombi-bozulursa', 'servis-gelene-kadar-evi-sicak-tutmak', 'Family under blankets holding cups of hot tea in a living room with closed curtains', 'Battaniye ve sıcak çayla ısınan aile'),
  B('kombi-arizasinin-erken-belirtileri', '1-basincin-sik-dusmesi', 'Homeowner noting the pressure gauge reading in a small notebook beside the boiler', 'Manometredeki değeri deftere not eden ev sahibi'),
  B('kombi-arizasinin-erken-belirtileri', '3-yeni-bir-ses', 'Person pausing in a hallway and turning toward the kitchen where the boiler is', 'Kombiden gelen yeni bir sese kulak veren kişi'),
  B('kombi-bakim-ucretini-etkileyen-faktorler', '2-bakimin-kapsami', 'Technician explaining service steps to a homeowner beside an opened boiler', 'Bakım kapsamını ev sahibine anlatan teknisyen'),
  B('kombi-bakim-ucretini-etkileyen-faktorler', '4-parca-ihtiyaci', 'Open technician case with spare boiler parts: gaskets, sensors and an electrode', 'Teknisyen çantasındaki yedek kombi parçaları'),
  B('kombi-bakimi-ne-siklikla-yapilmali', 'en-uygun-zaman-eylul-ve-ekim', 'Autumn street with yellow trees seen from an apartment window, boiler on the wall beside', 'Sonbahar manzaralı pencerenin yanındaki kombi'),
  B('kombi-bakimi-ne-siklikla-yapilmali', 'bakimda-neler-yapilir', 'Technician checking a gas connection under a boiler with leak detection spray bubbles', 'Gaz bağlantısında kaçak kontrolü yapan teknisyen'),
  B('kombi-bakiminda-teknisyene-sorulacak-sorular', 'bakim-baslamadan-once', 'Homeowner greeting a technician with a toolbox at the apartment door, both smiling', 'Kapıda teknisyenle konuşan ev sahibi'),
  B('kombi-bakiminda-teknisyene-sorulacak-sorular', 'bakim-sonunda', 'Technician showing the homeowner a cleaned part and explaining', 'Bakım sonunda yapılanları anlatan teknisyen'),
  B('kombi-garantisi-nasil-isler', 'yasal-garanti-ve-uretici-garantisi', 'Folder with documents and an invoice on a table next to a new boiler box, all print unreadable', 'Masada garanti belgeleri ve fatura dosyası'),
  B('kombi-garantisi-nasil-isler', 'belgelerinizi-saklayin', 'Hand placing documents into a plain folder in a drawer', 'Belgeleri dosyaya kaldıran el'),
  B('kombi-hata-kodu-dogru-nasil-okunur', 'adim-1-kodu-ekranda-gorundugu-gibi-yazin', 'Person writing on a sticky note while looking at a boiler display, writing unreadable', 'Kombi ekranına bakarak not alan kişi'),
  B('kombi-hata-kodu-dogru-nasil-okunur', 'adim-3-kodu-dogru-kaynaktan-yorumlayin', 'Boiler user manual opened on a table with a smartphone beside it, pages unreadable', 'Masada açık kombi kullanım kılavuzu'),
  B('kombi-kullaniminda-sik-yapilan-hatalar', 'basincla-ilgili-hatalar', 'Hand holding the filling tap open too long while the gauge needle rises', 'Doldurma musluğunu fazla açık tutan el'),
  B('kombi-kullaniminda-sik-yapilan-hatalar', 'isitmayla-ilgili-hatalar', 'Laundry drying on top of a radiator, blocking its heat', 'Üzerine çamaşır serilmiş petek'),
  B('kombi-mi-isi-pompasi-mi', 'calisma-prensibi', 'Outdoor heat pump unit beside a house wall in winter', 'Ev duvarının yanındaki ısı pompası dış ünitesi'),
  B('kombi-mi-isi-pompasi-mi', 'hangi-durumda-hangisi', 'Modern apartment kitchen with a wall-hung boiler, comfortable atmosphere', 'Mutfakta duvar tipi kombi'),
  B('kombi-mi-merkezi-sistem-mi', 'temel-fark', 'Basement boiler room of an apartment building with large pipes and pumps', 'Apartman bodrumundaki merkezi kazan dairesi'),
  B('kombi-mi-merkezi-sistem-mi', 'kombi-kimler-icin-avantajli', 'Young couple adjusting their own room thermostat in their apartment', 'Kendi oda termostatını ayarlayan genç çift'),
  B('kombi-model-ve-seri-numarasi-nasil-bulunur', 'bilgi-etiketi-nerede-olur', 'Person with a flashlight looking under a boiler for its rating plate, plate blank', 'Fenerle kombinin bilgi etiketini arayan kişi'),
  B('kombi-model-ve-seri-numarasi-nasil-bulunur', 'etiketin-fotografini-saklayin', 'Smartphone photographing a plain blank rating plate on the side of a boiler', 'Kombi etiketinin fotoğrafını çeken telefon'),
  B('kombi-parcasi-degisiminde-dikkat-edilecekler', '5-eski-parcayi-gorun', 'Technician showing the old removed part to the homeowner in the kitchen', 'Değiştirilen eski parçayı ev sahibine gösteren teknisyen'),
  B('kombi-parcasi-degisiminde-dikkat-edilecekler', '6-degisimden-sonra-test', 'Technician and homeowner looking at the pressure gauge of a closed wall-hung boiler after a repair, technician pointing at the gauge', 'Onarım sonrası kombiyi test eden teknisyen'),
  B('kombi-servisi-cagirmadan-once-kontrol-listesi', '2-gaz-geliyor-mu', 'Hand checking that the yellow gas valve handle under a boiler is open', 'Kombinin altındaki gaz vanasını kontrol eden el'),
  B('kombi-servisi-cagirmadan-once-kontrol-listesi', '5-oda-termostati-isi-istiyor-mu', 'Finger raising the setting on a wall room thermostat with a blank screen', 'Oda termostatında sıcaklığı yükselten parmak'),
  B('kombi-servisi-secerken-dikkat-edilecekler', '3-once-teshis', 'Technician diagnosing a boiler with a multimeter while the homeowner watches', 'Ölçü aletiyle arıza tespiti yapan teknisyen'),
  B('kombi-servisi-secerken-dikkat-edilecekler', '4-ucret-onceden-ve-seffaf', 'Technician and homeowner talking face to face in a kitchen, technician explaining calmly', 'Ev sahibiyle yüz yüze görüşen teknisyen'),
  B('kombi-tamir-mi-yenisi-mi', 'tamirin-mantikli-oldugu-durumlar', 'Older but well-kept boiler being repaired by a technician', 'Onarılan bakımlı eski kombi'),
  B('kombi-tamir-mi-yenisi-mi', 'degisimin-mantikli-oldugu-durumlar', 'Old yellowed boiler on a wall next to a new boiler box waiting on the floor', 'Eski kombi ve yeni kombinin kutusu'),
  B('kombi-ve-karbonmonoksit-guvenligi', 'karbonmonoksit-dedektoru', 'Carbon monoxide detector mounted on a wall near a boiler with a small green light', 'Kombi yakınına takılmış karbonmonoksit dedektörü'),
  B('kombi-ve-karbonmonoksit-guvenligi', 'onleme', 'Kitchen with a wall-hung boiler and an open window letting in fresh air', 'Kombili mutfakta havalandırma için açık pencere'),
  B('kombide-en-sik-degisen-parcalar', 'yanma-tarafi', 'Boiler burner and electrodes laid on a technician mat', 'Mat üzerinde brülör ve elektrotlar'),
  B('kombide-en-sik-degisen-parcalar', 'su-tarafi', 'Circulation pump, three-way valve and plate heat exchanger laid out on a workbench', 'Pompa, üç yollu vana ve plakalı eşanjör'),
  B('oda-termostati-secim-rehberi', 'termostat-tipleri', 'Three different room thermostats, a dial, a digital and a wireless one, side by side on a table, screens blank', 'Masada yan yana üç farklı oda termostatı'),
  B('oda-termostati-secim-rehberi', 'montajda-dikkat-edilecekler', 'Technician mounting a thermostat on an interior wall using a spirit level', 'Oda termostatını duvara monte eden teknisyen'),
  B('petek-secimi-rehberi', 'petek-tipleri', 'Different radiator types, a panel radiator, an aluminium column radiator and a towel radiator, in a bright room', 'Panel, alüminyum ve havlupan petek tipleri'),
  B('petek-secimi-rehberi', 'yerlesim', 'Radiator under a large window in a bright living room', 'Geniş pencerenin altına yerleştirilmiş petek'),
  B('petek-temizligi-ne-zaman-yapilmali', 'tortu-nereden-gelir', 'Cut section of an old radiator showing dark sludge deposits inside', 'Peteğin içinde biriken tortu'),
  B('petek-temizligi-ne-zaman-yapilmali', 'en-uygun-zaman', 'Late summer apartment with open windows, technician arriving with a flushing machine', 'Yaz sonunda temizlik makinesiyle gelen teknisyen'),
  B('petek-temizligi-oncesi-ve-sonrasi', 'temizlik-gunu', 'Floor protected with covers, hoses connected to a radiator, technician working', 'Zemini korunarak yapılan petek temizliği'),
  B('petek-temizligi-oncesi-ve-sonrasi', 'temizlikten-sonraki-ilk-hafta', 'Family relaxing in an evenly warm living room', 'Dengeli ısınan salonda dinlenen aile'),
  B('petek-temizligi-yontemleri-karsilastirma', 'yontemler', 'Power flushing machine and unlabeled cleaning solution bottles on a protected floor', 'Petek temizleme makinesi ve temizlik solüsyonları'),
  B('petek-temizligi-yontemleri-karsilastirma', 'kalicilik-icin', 'Magnetic filter freshly installed under a boiler after cleaning', 'Temizlik sonrası takılan manyetik filtre'),
  B('tadilatta-kalorifer-tesisati', 'petek-tasirken', 'Room under renovation with a radiator removed and pipe ends capped, fresh plaster walls', 'Tadilatta sökülmüş petek ve kapatılmış borular'),
  B('tadilatta-kalorifer-tesisati', 'duvar-ve-doseme-icinden-gecen-borular', 'Open floor showing insulated heating pipes before the screed is poured', 'Döşeme içinden geçen kalorifer boruları'),
  B('yaz-aylarinda-kombi', 'yaz-moduna-gecis', 'Sunlit kitchen in summer with a boiler showing only the tap icon', 'Yaz moduna alınmış kombi'),
  B('yaz-aylarinda-kombi', 'uzun-tatil-oncesi', 'Suitcase and sun hat by the apartment door in summer', 'Yaz tatili öncesi kapıdaki bavul'),
  B('yeni-kombi-ilk-ay-rehberi', 'ilk-hafta-basinc-ve-hava', 'Newly installed boiler with shiny pipes, a technician bleeding a nearby radiator', 'Yeni takılmış kombi ve peteğin havasını alan teknisyen'),
  B('yeni-kombi-ilk-ay-rehberi', 'belgeleri-saklayin', 'New boiler manual and a document folder on a kitchen shelf, print unreadable', 'Yeni kombinin kılavuzu ve belge dosyası'),

  // --- Hizmetler (6 × 2) -----------------------------------------------------
  H('kombi-anakart-tamiri', 'b1', 'Boiler control board inspected under a magnifier lamp, a darkened component visible', 'Büyüteçli lamba altında kontrol edilen kombi kartı'),
  H('kombi-anakart-tamiri', 'b2', 'Technician soldering on a circuit board at a workbench with an anti-static mat', 'Elektronik kart üzerinde lehim yapan teknisyen'),
  H('kombi-ariza-tespiti', 'b1', 'Homeowner describing the problem to a technician next to the boiler', 'Sorunu teknisyene anlatan ev sahibi'),
  H('kombi-ariza-tespiti', 'b2', 'Technician with a multimeter and flashlight diagnosing an opened boiler', 'Ölçü aleti ve fenerle arıza tespiti yapan teknisyen'),
  H('kombi-bakimi', 'b2', 'Technician wearing gloves cleaning a boiler heat exchanger with a brush and a small vacuum', 'Eşanjörü fırça ve süpürgeyle temizleyen teknisyen'),
  H('kombi-bakimi', 'b3', 'Homeowner moving items away from the boiler corner of a kitchen before a visit', 'Bakım öncesi kombinin önünü açan ev sahibi'),
  H('kombi-revizyonu', 'b1', 'Boiler fully opened with several parts removed onto a mat, overhaul in progress', 'Revizyon sırasında parçaları sökülmüş kombi'),
  H('kombi-revizyonu', 'b3', 'Technician reassembling a boiler with new gaskets', 'Kombiyi yeni contalarla toplayan teknisyen'),
  H('kombi-tamirati', 'b1', 'Technician arriving at an apartment door with a toolbox on a winter evening', 'Kış akşamı alet çantasıyla kapıya gelen teknisyen'),
  H('kombi-tamirati', 'b3', 'Technician replacing a component inside an opened boiler', 'Açık kombide parça değiştiren teknisyen'),
  H('petek-temizligi', 'b1', 'Hand feeling for cold spots on a radiator in a living room', 'Soğuk noktaları elle kontrol edilen petek'),
  H('petek-temizligi', 'b2', 'Technician connecting a flushing machine to a radiator with hoses, floor covered', 'Peteğe temizleme makinesi bağlayan teknisyen'),

  // --- İlçeler (9) — tanınabilir yapı yok, genel mahalle sahneleri -----------
  I('altindag', 'Older hillside neighbourhood with mixed low-rise houses in winter, a technician walking with a toolbox, no recognisable landmarks', 'Eski bir mahallede alet çantasıyla yürüyen teknisyen'),
  I('cankaya', 'Tree-lined residential street with mid-rise apartment blocks in winter and a plain white van, no recognisable landmarks', 'Ağaçlı sokakta apartmanlar ve servis aracı'),
  I('etimesgut', 'Modern housing estate with tall apartment towers and green areas in winter', 'Yeni yerleşim alanında yüksek apartman blokları'),
  I('golbasi', 'Lakeside suburban houses with snow and pine trees', 'Göl kenarında karlı müstakil evler'),
  I('kecioren', 'Dense neighbourhood of apartment blocks on a slope with snowy rooftops and evening lights', 'Yamaçta karlı çatılı apartmanlar'),
  I('mamak', 'Residential street between apartment blocks with people in winter coats walking', 'Kışın apartmanların arasındaki mahalle sokağı'),
  I('pursaklar', 'New apartment complexes with a playground under light snow', 'Yeni site yapıları ve oyun alanı'),
  I('sincan', 'Wide avenue with apartment buildings and trees on a cold sunny winter day', 'Geniş cadde boyunca apartmanlar'),
  I('yenimahalle', 'Mid-century apartment block with balconies, a technician pressing the building intercom', 'Apartman kapısında zile basan teknisyen'),
];

// Kimlik: sayfa yolunun son parçası + bölüm (ör. blog-kis-oncesi-kombi-bakimi-sizin-kontrol...)
export const fotoId = ([yol, bolum]) => {
  const parca = yol.split('/').filter(Boolean);
  return `${parca[0] === 'kombi-teknik-bilgi-merkezi' ? parca[2] : parca[parca.length - 1]}--${bolum}`.slice(0, 90);
};
