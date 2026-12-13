// Kombi soru-cevap: her soru kendi sayfasında.
// Kurallar:
// - Bilgi merkezinde veya blogda aynı soruya cevap veren bir sayfa varsa burada açılmaz; o sayfaya bağlanır.
// - `lead` kısa cevaptır (sayfanın başında ve arama sonucunda görünür); `body` nedenini ve dikkat edilecekleri anlatır.
// - Fiyat, kesin süre vaadi ve uydurma hata kodu yok.

export const qaGroups = [
  { id: 'guvenlik', title: 'Güvenlik ve beklenmedik durumlar' , icon: 'shield' },
  { id: 'basinc-su', title: 'Basınç ve tesisat suyu' , icon: 'gauge' },
  { id: 'sicak-su', title: 'Sıcak su' , icon: 'tap' },
  { id: 'isitma', title: 'Isıtma ve petekler' , icon: 'radiator' },
  { id: 'kullanim', title: 'Kullanım, ayar ve kontrol' , icon: 'gear' },
  { id: 'enerji', title: 'Elektrik ve tasarruf' , icon: 'leaf' },
  { id: 'servis', title: 'Servis, parça ve kombi ömrü' , icon: 'wrench' },
  { id: 'kurulum', title: 'Kurulum, taşıma ve yenileme' , icon: 'pipe' },
];

const Q = (group, slug, title, o) => ({ group, slug, title, ...o });

export const qa = [
  // ---------------------------------------------------------------- Güvenlik
  Q('guvenlik', 'kombiden-gaz-kokusu-gelirse-ne-yapilir', 'Kombiden gaz kokusu gelirse ne yapılır?', {
    lead: 'Elektrik düğmelerine dokunmadan ana gaz vanasını kapatın, kapı ve pencereleri açın, binadan çıkın ve 187 Doğal Gaz Acil hattını arayın.',
    desc: 'Kombiden veya evden gaz kokusu geldiğinde adım adım ne yapılmalı? Yapılmaması gerekenler, 187 Doğal Gaz Acil ve kombinin yeniden çalıştırılması.',
    parts: ['gaz-dagitim-sistemi', 'gaz-valfi'],
    related: ['teknik-sozluk/sizdirmazlik-testi', 'teknik-sozluk/kuresel-vana', 'kombi-soru-cevap/ana-gaz-vanasi-nerede-nasil-kapatilir'],
    body: `## Hemen yapılacaklar

1. **Kıvılcım çıkarabilecek hiçbir şeyi kullanmayın.** Lamba, priz, kapı zili, asansör düğmesi, cep telefonu ve çakmak buna dahildir.
2. **Ana gaz vanasını kapatın.** Vana genellikle sayacın yanındadır. Kol boruya dik gelecek şekilde çevrilir.
3. **Kapı ve pencereleri açın**, ortamı havalandırın.
4. **Binadan çıkın.** Komşuları uyarın; ama kapı zili yerine kapıya vurun.
5. **187 Doğal Gaz Acil** hattını binanın dışından arayın.

## Yapılmaması gerekenler

- Kombiyi kapatmak için **elektrik düğmesine veya fişe dokunmayın**; fiş çekilirken kıvılcım oluşabilir.
- Kaçağın yerini çakmak veya kibritle aramayın.
- Kokunun “geçtiğini” düşünerek gaz vanasını kendiniz yeniden açmayın.

## Koku kombiden mi geliyor?

Kokunun kaynağını bulmak sizin işiniz değildir. Gaz ocak bağlantısından, sayaçtan, kolondan veya kombiden gelebilir. Acil ekipler kaçağı ölçüm cihazıyla bulur ve gerekirse hattı mühürler.

## Sonrasında

Kaçak giderildikten ve gaz yeniden açıldıktan sonra kombi çalıştırılmadan önce gaz bağlantısının sızdırmazlığı kontrol edilmelidir. Kombinin kendi gaz bağlantısında veya valfinde sorun bulunduysa onarımı yapılmadan cihaz kullanılmaz.`,
    safety: true,
  }),

  Q('guvenlik', 'ana-gaz-vanasi-nerede-nasil-kapatilir', 'Ana gaz vanası nerede, nasıl kapatılır?', {
    lead: 'Daire girişindeki ana gaz vanası çoğunlukla sayacın hemen önündedir. Kolu boruya dik konuma getirdiğinizde gaz kesilir.',
    desc: 'Evdeki ana gaz vanası nerededir ve nasıl kapatılır? Sayaç vanası, kombi altındaki gaz vanası, bina vanası ve acil durumlarda hangisinin kapatılacağı.',
    parts: ['gaz-dagitim-sistemi'],
    related: ['kombi-soru-cevap/kombiden-gaz-kokusu-gelirse-ne-yapilir', 'teknik-sozluk/kuresel-vana', 'kombi-soru-cevap/deprem-sonrasi-kombi-nasil-kontrol-edilir'],
    body: `## Evde genellikle üç vana vardır

1. **Sayaç vanası (daire ana vanası):** Gaz sayacının girişinde bulunur. Bütün daireye giden gazı keser. Apartmanlarda sayaçlar kapı yanında, merdiven boşluğunda veya mutfakta olabilir.
2. **Cihaz vanaları:** Kombinin altındaki sarı kollu vana ve ocak bağlantısındaki vana. Yalnızca o cihazın gazını keser.
3. **Bina ana vanası:** Binanın girişinde, dış duvarda bulunur ve bütün binayı keser. Bu vanayı yetkililer kullanır.

## Nasıl kapatılır?

Konutlarda kullanılan gaz vanaları çoğunlukla küresel vanadır:

- Kol **boruya paralel** ise vana **açıktır**.
- Kolu **çeyrek tur** çevirip boruya **dik** getirdiğinizde vana **kapanır**.

Vanayı zorlamayın. Uzun süre çevrilmemiş vanalar sert olabilir; kapanmıyorsa 187'ye bunu bildirin.

## Ne zaman kapatılır?

- Gaz kokusu alındığında;
- Deprem, yangın veya su baskını sonrasında hatta zarar gelmiş olabileceği düşünüldüğünde;
- Uzun süre evden ayrılırken. Ancak kışın kombinin donma korumasının çalışabilmesi için gazın açık kalması gerekebilir; karar evin ve tesisatın durumuna göre verilir.

## Önceden öğrenin

Acil bir durumda vanayı aramakla vakit kaybetmemek için **bugün** sayacınızın ve vananızın yerini öğrenin. Evdeki herkesin vananın yerini ve kapatma yönünü bilmesi iyi olur.`,
    safety: true,
  }),

  Q('guvenlik', 'kombi-patlar-mi', 'Kombi patlar mı?', {
    lead: 'Doğru kurulmuş ve bakımlı bir kombinin kendiliğinden patlaması beklenen bir durum değildir. Asıl riskler gaz kaçağı ve karbon monoksittir.',
    desc: 'Kombi patlar mı, ne kadar güvenlidir? Aşırı basınç ve aşırı ısınmaya karşı korumalar, gerçek riskler ve kombiyi güvenli kullanmak için yapılması gerekenler.',
    parts: ['emniyet-ventili', 'limit-termostat', 'alev-algilama-sistemi', 'gaz-valfi'],
    related: ['kombi-nasil-calisir/kombinin-guvenlik-sistemleri', 'teknik-sozluk/karbonmonoksit', 'kombi-soru-cevap/kombiden-gaz-kokusu-gelirse-ne-yapilir'],
    body: `## Kombide hangi korumalar var?

Bir kombi, olası her tehlikeli durum için ayrı bir koruma katmanıyla tasarlanır:

- **Aşırı basınç:** Tesisat basıncı yaklaşık 3 bara çıkınca **emniyet ventili** suyu tahliye eder.
- **Aşırı ısınma:** NTC sensörü sıcaklığı izler; bağımsız bir **limit termostat** ise belirli bir sıcaklıkta brülörü elektronikten bağımsız olarak keser.
- **Alev kaybı:** Alev söndüğünde **alev algılama** sistemi bunu saniyeler içinde fark eder ve gaz valfi kapanır.
- **Hava ve baca sorunu:** Fan veya baca yeterli akışı sağlamazsa ateşleme yapılmaz.
- **Gaz valfi:** Elektrik kesildiğinde kapanacak şekilde çalışır.

Bu korumalardan biri devreye girdiğinde kombi genellikle durur ve ekranda bir uyarı gösterir.

## Gerçek riskler nelerdir?

- **Gaz kaçağı:** Bağlantı veya tesisattaki kaçak, kıvılcımla birleşirse yangın ve patlamaya yol açabilir. Bu risk kombinin kendisinden çok gaz hattıyla ilgilidir.
- **Karbon monoksit:** Bozuk baca, tıkalı hava yolu veya hatalı ayar eksik yanmaya yol açabilir.
- **Devre dışı bırakılmış korumalar:** Köprülenmiş bir sensör, tıkanmış emniyet ventili veya bastırılmış bir arıza, korumaların işini yapmasını engeller.

## Güvenli kullanım için

1. Yıllık bakımda güvenlik elemanları ve yanma değerleri kontrol ettirilmelidir.
2. Emniyet ventilinden su gelmesi, sık reset, alev hatası gibi uyarılar görmezden gelinmemelidir.
3. Kombiye ve gaz hattına yetkin olmayan kişilerin müdahalesine izin verilmemelidir.
4. Evde CO dedektörü kullanılmalıdır.`,
    safety: true,
  }),

  Q('guvenlik', 'elektrik-kesilince-kombi-ne-olur', 'Elektrik kesilince kombi ne olur?', {
    lead: 'Kombi tamamen durur ve gaz valfi kapanır; tehlikeli bir durum oluşmaz. Elektrik gelince kombi çoğunlukla kendiliğinden yeniden çalışır.',
    desc: 'Elektrik kesintisinde kombi neden çalışmaz, zarar görür mü? Elektrik gelince yapılacaklar, kesinti sonrası hata kodu ve uzun kesintide donma riski.',
    parts: ['elektronik-ana-kart', 'sirkulasyon-pompasi', 'gaz-valfi'],
    faults: ['kombi-elektrik-almiyor', 'kombi-devreye-girmiyor'],
    related: ['kombi-soru-cevap/kombi-icin-ups-veya-jenerator-kullanilir-mi', 'kombi-soru-cevap/kombiye-voltaj-regulatoru-gerekir-mi', 'kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur'],
    body: `## Neden gazla çalışan kombi elektriksiz çalışmaz?

Kombi gazı yakar ama işleyişi tamamen elektriğe bağlıdır:

- Elektronik kart bütün kararları verir;
- Ateşleme kıvılcımı elektrikle oluşur;
- Fan atık gazı dışarı atar;
- Pompa suyu peteklere gönderir;
- Gaz valfi elektrikle açık tutulur.

Elektrik kesildiğinde gaz valfi kendiliğinden kapanır. Bu yüzden kesinti, güvenlik açısından sorun oluşturmaz.

## Elektrik gelince

- Çoğu kombi kendiliğinden yeniden başlar. Ekranda saat veya program ayarları kaybolmuş olabilir.
- Bazı modeller kesintiden sonra kısa süreli bir hata kodu gösterebilir veya reset isteyebilir. Bir kez reset yapılabilir.
- Kombi yeniden başlamıyorsa önce **sigorta ve kaçak akım rölesine** bakın.

## Elektrik gidip gelirse

Kısa sürede tekrar tekrar kesilip gelen elektrik ve gerilim dalgalanmaları elektronik karta zarar verebilir. Özellikle fırtınalı havalarda veya yapım işlerinin yapıldığı bölgelerde sık kesinti oluyorsa kombinin fişini kesinti süresince çekmek ve elektrik dengelendikten sonra takmak bir seçenektir.

## Uzun kesintide donma riski

Kombinin donma koruması da elektrikle çalışır. Çok soğuk bir gecede uzun süren kesintide, özellikle **balkon veya dış duvar** gibi soğuk yerlerdeki kombilerde boruların donma riski vardır. Kesinti uzarsa kombinin bulunduğu ortamın kapısı açık tutularak içeriden ısı alması sağlanabilir.`,
  }),

  Q('guvenlik', 'dogal-gaz-kesilince-kombi-ne-olur', 'Doğal gaz kesilince kombi ne olur?', {
    lead: 'Kombi ateşleme yapamaz ve birkaç denemeden sonra arıza vererek kilitlenir. Gaz geri gelince bir kez reset yapmak çoğu zaman yeterlidir.',
    desc: 'Doğal gaz kesintisinde veya kartlı sayaçta kontör bitince kombi neden arıza verir? Gaz gelince kombiyi yeniden çalıştırma ve ateşlememe durumunda yapılacaklar.',
    parts: ['gaz-valfi', 'atesleme-elektrodu', 'gaz-dagitim-sistemi'],
    faults: ['kombi-atesleme-yapmiyor', 'kombi-reset-istiyor'],
    related: ['kombi-soru-cevap/ana-gaz-vanasi-nerede-nasil-kapatilir', 'teknik-sozluk/on-havalandirma', 'kombi-nasil-calisir/kombinin-alev-olusturma-sureci'],
    body: `## Kombi neden kilitlenir?

Isı talebi geldiğinde kombi ateşleme sırasını başlatır, gazı açar ve alevi bekler. Gaz gelmediği için alev oluşmaz. Kombi birkaç deneme yapar, ardından güvenlik gereği **kilitlenir** ve ekranda ateşleme veya alev hatası gösterir. Bu, kombinin olması gerektiği gibi davrandığını gösterir.

## Gazın kesilme nedenleri

- Dağıtım şirketinin planlı veya arıza kaynaklı kesintisi;
- **Kartlı sayaçta** kontörün bitmesi;
- Ana gaz vanasının veya kombinin altındaki gaz vanasının kapalı kalması;
- Sayaç vanasının tetiklenmesi veya mühürlenmesi.

Ocağın yanıp yanmadığına bakmak, sorunun gazda mı kombide mi olduğunu anlamanın en kolay yoludur.

## Gaz gelince

1. Ocağı yakarak gazın geldiğinden emin olun.
2. Kombinin altındaki sarı kollu gaz vanasının açık (boruya paralel) olduğunu kontrol edin.
3. Kombide **bir kez reset** yapın.
4. Uzun bir kesintiden veya hat çalışmasından sonra borularda hava kalmış olabilir; kombi ilk denemede yanmayabilir. Kılavuzun izin verdiği ölçüde bir-iki kez daha denenebilir.

## Ne zaman servis gerekir?

Gaz geldiği, ocak normal yandığı halde kombi tekrar tekrar ateşleme hatası veriyorsa reset tuşuna art arda basmayın. Gaz basıncı, gaz valfi veya ateşleme düzeneği servis tarafından kontrol edilmelidir.`,
  }),

  Q('guvenlik', 'su-kesintisinde-kombi-calisir-mi', 'Su kesintisinde kombi çalışır mı?', {
    lead: 'Kalorifer (petek) ısıtması kapalı bir devre olduğu için çalışmaya devam eder; ancak şebekeden su gelmediği için sıcak su alamazsınız.',
    desc: 'Sular kesikken kombi çalışır mı, petekler ısınır mı? Su kesintisi sırasında ve sonrasında kombiyle ilgili dikkat edilecekler, havalı su ve basınç.',
    parts: ['akis-turbini', 'doldurma-muslugu', 'manometre'],
    faults: ['kombi-sicak-su-vermiyor'],
    related: ['kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'kombi-nasil-calisir/kombinin-kalorifer-modunda-calismasi', 'teknik-sozluk/debi'],
    body: `## İki ayrı su devresi

Kombide iki ayrı su vardır:

- **Kalorifer suyu:** Kombi ile petekler arasında dolaşan kapalı devre suyu. Şebekeyle bağlantısı yalnızca doldurma musluğu üzerindendir.
- **Kullanım suyu:** Şebekeden gelip kombide ısınan ve musluktan akan su.

Su kesildiğinde kalorifer devresi etkilenmez. Tesisat basıncı yeterliyse petekler ısınmaya devam eder. Kullanım suyu ise gelmediği için musluk açıldığında kombi sıcak su moduna geçmez.

## Kesinti sırasında dikkat

- **Tesisata su eklemeye çalışmayın.** Doldurma musluğundan su gelmez; musluk açık unutulursa su gelince basınç fazla yükselebilir.
- Kesinti sırasında sıcak su musluğunu açık bırakmayın.

## Su gelince

- Borularda hava kalmış olabilir. Musluk açıldığında su **fışkırarak** veya kesik kesik gelebilir. Bir süre soğuk su musluğunu, ardından sıcak su musluğunu açarak havanın çıkmasını bekleyin.
- Kesinti sonrası şebekeden gelen su bulanık olabilir. Bu tortu, kombinin giriş süzgecinde ve perlatörlerde birikebilir. Sıcak su debisi belirgin düşerse süzgeç kontrol edilmelidir.
- Kombinin manometresine bakın. Kesintiyle kalorifer basıncının değişmemesi gerekir.

## Hidroforlu binalarda

Bina hidroforu elektrik veya su kesintisinden sonra dengeye gelene kadar basınç dalgalanabilir. Bu süre içinde sıcak suyun sıcaklığı da dalgalanabilir.`,
  }),

  Q('guvenlik', 'deprem-sonrasi-kombi-nasil-kontrol-edilir', 'Deprem sonrası kombi nasıl kontrol edilir?', {
    lead: 'Önce gaz kokusu ve hasar olup olmadığına bakın; şüphe varsa ana gaz vanasını kapatın. Kombi, bacası ve bağlantıları kontrol edilmeden yeniden çalıştırılmamalıdır.',
    desc: 'Deprem sonrası kombi ve doğal gaz için yapılması gerekenler: gaz kokusu, ana gaz vanası, baca kayması, su kaçağı ve kombiyi yeniden çalıştırmadan önce kontroller.',
    parts: ['baca-sistemi', 'gaz-dagitim-sistemi', 'emniyet-ventili'],
    related: ['kombi-soru-cevap/ana-gaz-vanasi-nerede-nasil-kapatilir', 'kombi-soru-cevap/kombiden-gaz-kokusu-gelirse-ne-yapilir', 'teknik-sozluk/karbonmonoksit'],
    body: `## İlk dakikalar

1. Gaz kokusu alıyorsanız **elektrik düğmelerine dokunmayın**, ana gaz vanasını kapatın ve binayı terk edin.
2. Binada hasar şüphesi varsa gaz vanasını kapatmak en güvenli seçenektir.
3. Bazı binalarda deprem algılandığında gazı otomatik kesen **sismik vana** bulunur. Bu vana tetiklendiyse yeniden açma işlemi, vananın ve dağıtım şirketinin kurallarına göre yapılmalıdır.

## Kombiyi çalıştırmadan önce bakılacaklar

Gözle yapabileceğiniz kontroller:

- **Kombinin duvardaki yeri:** Askıdan kaymış, eğilmiş veya duvardan ayrılmış mı?
- **Baca:** Bacanın kombiye bağlandığı nokta ve duvardan çıkış yeri yerinden oynamış mı? Bacalı cihazlarda bina bacasına bağlantı ayrılmış mı?
- **Su:** Kombinin altında veya kolektör dolabında su birikintisi, damlama var mı?
- **Basınç:** Manometrede ani bir düşüş var mı?
- **Gaz bağlantısı:** Kombinin altındaki gaz borusunda ezilme veya bükülme var mı?

## Şüphe varsa çalıştırmayın

Bacada bir ayrılma, kombinin içine atık gazın veya karbon monoksitin sızmasına yol açabilir; gaz bağlantısındaki hasar ise kaçağa. Gözle görülen bir hasar yoksa bile, büyük bir sarsıntıdan sonra kombinin ve bacanın **yetkin bir teknisyen tarafından kontrol edilmesi** önerilir.

## Kontrolden sonra

Kombi çalıştırıldığında ilk saatlerde alışılmadık ses, koku veya hata kodu olup olmadığını izleyin. Evde CO dedektörü varsa çalıştığından emin olun.`,
    safety: true,
  }),

  Q('guvenlik', 'kombiden-yanik-kokusu-geliyorsa', 'Kombiden yanık kokusu geliyorsa ne yapmalı?', {
    lead: 'Kokuyla birlikte duman, ses veya hata varsa kombiyi kapatıp elektriğini kesin ve servis çağırın. Sezonun ilk çalıştırmasındaki hafif toz kokusu çoğu zaman normaldir.',
    desc: 'Kombiden yanık, plastik veya elektrik kokusu gelmesinin nedenleri: ilk çalıştırma toz kokusu, kablo ve kart yanığı, pompa motoru ve acil durumda yapılacaklar.',
    parts: ['elektronik-ana-kart', 'sirkulasyon-pompasi', 'fan-motoru'],
    faults: ['kombi-sigorta-attiriyor', 'kombi-asiri-isiniyor'],
    related: ['teknik-sozluk/kurum', 'kombi-soru-cevap/kombiden-gaz-kokusu-gelirse-ne-yapilir', 'teknik-sozluk/kacak-akim-rolesi'],
    body: `## Koku türüne göre olası nedenler

**Toz kokusu (sezonun ilk çalıştırması)**

Yaz boyunca kombinin içine ve peteklerin üstüne toz çöker. Isıtma ilk kez açıldığında bu toz ısınır ve kısa süreli, hafif bir yanık kokusu yapabilir. Koku birkaç saat içinde kaybolur.

**Plastik veya elektrik yanığı kokusu**

Kablo yalıtımı, bir soket, kart üzerindeki bir eleman veya pompa motoru aşırı ısınıyor olabilir. Bu koku keskin ve rahatsız edicidir.

**Keskin, boğucu yanma kokusu**

Eksik yanma veya bacanın kombiden ayrılması olabilir. Bu durumda karbon monoksit riski de vardır.

## Ne yapmalı?

1. **Duman, ses, kıvılcım** veya ekranda hata varsa kombiyi kapatın ve **sigortasını indirin**. Fişe dokunmak güvenli değilse panodan kesin.
2. Ortamı havalandırın.
3. Baş ağrısı, bulantı veya baş dönmesi hissediliyorsa ortamı terk edin; gerekirse 112'yi arayın.
4. Kombiyi servis kontrol edene kadar yeniden çalıştırmayın.

## Kombi kapalıyken koku devam ediyorsa

Koku kombinin elektriği kesildiği halde sürüyorsa kaynak başka bir cihaz, priz veya elektrik tesisatı olabilir. Bu durumda elektrik tesisatı kontrol edilmelidir.

## Gaz kokusu farklıdır

Doğal gaz kokusu, gaza eklenen kükürtlü koku maddesinden gelir ve çürük yumurtaya benzer. Bu koku alındığında **elektriğe dokunmadan** ana gaz vanası kapatılır ve 187 aranır.`,
    safety: true,
  }),

  Q('guvenlik', 'kombi-bacasindan-beyaz-duman-cikmasi-normal-mi', 'Kombi bacasından beyaz duman çıkması normal mi?', {
    lead: 'Evet, çoğu zaman normaldir. Beyaz duman, atık gazdaki su buharının soğuk havada yoğuşmasıdır. Siyah duman, is veya kötü koku ise normal değildir.',
    desc: 'Kombi bacasından çıkan beyaz duman nedir? Yoğuşmalı ve klasik kombide su buharı bulutu, soğuk havada artması ve servis gerektiren duman belirtileri.',
    parts: ['baca-sistemi', 'kondens-sifonu'],
    related: ['teknik-sozluk/gizli-isi', 'teknik-sozluk/kurum', 'kombi-soru-cevap/kombinin-bacasindan-su-damlamasi-normal-mi'],
    body: `## Beyaz duman aslında buhardır

Doğal gaz yandığında oluşan atık gazın önemli bir kısmı **su buharıdır**. Bu buhar bacadan çıkıp soğuk havayla karşılaşınca yoğuşur ve beyaz bir bulut gibi görünür. Kışın nefesimizin buhar gibi görünmesiyle aynı şeydir.

- **Yoğuşmalı kombilerde** atık gaz daha serin ve nemli çıktığı için bu bulut daha belirgindir. Soğuk ve nemli günlerde baca ucunda yoğun bir buhar görülmesi normaldir.
- **Klasik kombilerde** de çok soğuk havada beyaz buhar görülebilir.

## Ne zaman normal değil?

- **Siyah veya gri duman, is lekesi:** Eksik yanmayı gösterir.
- **Keskin, boğucu koku:** Baca gazının içeri girdiği alanlarda tehlikelidir.
- **Bacanın çevresinde sarı-kahverengi lekeler veya kurum:** Yanma ayarı veya baca sorunu olabilir.
- **Buharın pencereden veya balkondan içeri girmesi:** Baca ucunun konumu uygun olmayabilir.

Bu belirtilerden biri varsa kombi kontrol edilmelidir.

## Komşu şikâyetleri

Yoğuşmalı kombilerin buhar bulutu bazen komşu pencereye veya balkona yönelebilir. Baca ucunun yeri ve yönü kurulumda kurallara uygun seçilir. Sonradan değişiklik gerekiyorsa baca uzatması veya yön değişimi, kombinin kılavuzundaki baca sınırlarına ve dağıtım şirketinin kurallarına uygun yapılmalıdır.`,
  }),

  Q('guvenlik', 'kombinin-borulari-ve-kasasi-ne-kadar-isinir', 'Kombinin boruları ve kasası ne kadar ısınır?', {
    lead: 'Kombinin altındaki gidiş ve sıcak su boruları çok ısınabilir; dokununca yakabilir. Ön kasanın ise yalnızca ılık olması beklenir.',
    desc: 'Kombinin altındaki borular ve kasası ne kadar sıcak olur? Normal sıcaklıklar, çocuk güvenliği, kasanın aşırı ısınması ve servis gerektiren durumlar.',
    parts: ['ana-esanjor', 'limit-termostat', 'baca-sistemi'],
    faults: ['kombi-asiri-isiniyor'],
    related: ['kombi-kullanimi/kombi-sicakligi-nasil-ayarlanir', 'teknik-sozluk/delta-t', 'teknik-sozluk/kombi-dolabi'],
    body: `## Normal sıcaklıklar

- **Kalorifer gidiş borusu:** Kombinin ayarına göre 50–80 °C arasında olabilir. Kısa bir dokunuşta bile sıcak hissedilir.
- **Kalorifer dönüş borusu:** Gidişten daha serindir.
- **Sıcak su çıkış borusu:** Sıcak su kullanılırken ayar sıcaklığına yakın ısınır.
- **Baca borusu:** Klasik kombilerde baca bağlantısı çok sıcak olabilir; yoğuşmalı kombilerde daha ılıktır.
- **Ön kasa:** İçeride yalıtım bulunduğu için genellikle **oda sıcaklığına yakın veya ılık** kalır.

## Çocuklar ve evcil hayvanlar

Kombinin altındaki borular ve vanalar çocukların ulaşabileceği yükseklikteyse:

- Boruların önünü kapatan, havalandırmayı ve servis erişimini engellemeyen bir koruyucu düşünülebilir.
- Çocukların vanalarla oynamasının önüne geçilmelidir; özellikle sarı kollu gaz vanası ve doldurma musluğu.
- Kalorifer suyu sıcaklığını gereğinden yüksek tutmamak hem güvenliğe hem tasarrufa katkı sağlar.

## Ne zaman servis gerekir?

- Ön kasa **elle tutulamayacak kadar** ısınıyorsa;
- Kasa üzerinde renk değişimi, boya kabarması veya yanık izi varsa;
- Baca bağlantısının çevresindeki duvar veya dolap aşırı ısınıyorsa;
- Kombi sık sık aşırı ısınma uyarısı veriyorsa.

Bu belirtiler yalıtım hasarı, baca sızıntısı veya iç bir arızaya işaret edebilir.`,
  }),

  Q('guvenlik', 'kombinin-ustune-veya-yanina-esya-konur-mu', 'Kombinin üstüne veya yanına eşya konur mu?', {
    lead: 'Konmamalıdır. Kombinin üstü, altı ve yanları havalandırma, ısı dağılımı ve servis erişimi için boş kalmalı; yanıcı malzeme yakınında bulunmamalıdır.',
    desc: 'Kombinin üstüne havlu, çamaşır veya eşya koymak tehlikeli mi? Kombi çevresindeki boşluklar, yanıcı malzemeler, çamaşır kurutma ve dolap içi kullanım.',
    parts: ['baca-sistemi', 'emniyet-ventili'],
    related: ['teknik-sozluk/kombi-dolabi', 'teknik-sozluk/bacali-kombi', 'kombi-soru-cevap/kombi-kapali-balkonda-olabilir-mi'],
    body: `## Neden boş kalmalı?

- **Havalandırma:** Özellikle bacalı kombiler yanma havasını ortamdan alır. Üstü veya yanları kapatılan kombide hava akışı bozulur.
- **Isı dağılımı:** Kombinin içindeki elektronik kart ve elemanlar ısınır. Kasanın çevresindeki hava akışı bu ısının dağılmasına yardım eder.
- **Baca:** Baca bağlantısının üstüne konan eşyalar ısınabilir ve bacayı zorlayabilir.
- **Erişim:** Emniyet ventilinden su gelmesi, bir damlama veya hata uyarısı ancak kombi görünür ve ulaşılabilir olduğunda fark edilir.

## Sık yapılan hatalar

- Kombinin üstüne **havlu, çamaşır veya kâğıt** koymak;
- Kombinin altına deterjan, sprey kutusu veya yanıcı temizlik malzemesi yerleştirmek;
- Kombiyi çamaşır askısı gibi kullanmak;
- Kombinin önüne kapağı kapanmayan raflar yapmak.

## Aynı ortamdaki cihazlar

Kombinin çamaşırlık veya mutfak gibi başka cihazların bulunduğu bir ortamda olması tek başına sorun değildir. Ancak nemli sıcak hava kombinin altındaki elektrik bağlantılarına yöneliyorsa veya ortam sürekli çok nemliyse elektronik zarar görebilir. Bacalı kombilerde aynı ortamda güçlü hava çeken bir aspiratör de çekişi bozabilir.

## Kombi dolabı

Kombiyi dolaba almak isterseniz kılavuzdaki boşluk ölçülerine uyulmalı, kapak kolayca açılmalı ve vanalar ile manometre görünür kalmalıdır.`,
  }),

  Q('guvenlik', 'kar-ve-buz-kombi-bacasini-kapatir-mi', 'Kar ve buz kombi bacasını kapatır mı?', {
    lead: 'Baca ucunun önünde kar birikir veya buz oluşursa hava girişi ve atık gaz çıkışı engellenebilir. Kombi durur ya da hata verir; baca ucu güvenle ulaşılabiliyorsa önü açılmalıdır.',
    desc: 'Yoğun kar ve dondurucu soğukta kombi bacası tıkanır mı? Baca ucunda buz, yoğuşmalı kombide donan gider hattı, hata kodu ve güvenli kontrol.',
    parts: ['baca-sistemi', 'hava-prosestati', 'kondens-sifonu', 'yogusma-gideri'],
    faults: ['kombi-devreye-girmiyor', 'kombi-hata-kodu-veriyor'],
    related: ['teknik-sozluk/kondens-suyu', 'kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur', 'teknik-sozluk/hermetik-kombi'],
    body: `## Hangi durumlarda olur?

Ankara'da kışın yoğun kar ve uzun süren dondurucu soğuklar görülür. Şu durumlarda baca etkilenebilir:

- **Zemin kat ve bahçe katlarında** baca ucu kar seviyesine yakınsa;
- Baca ucu **balkon zeminine yakın** veya kar biriken bir çıkıntının altındaysa;
- Yoğuşmalı kombilerde baca ucundan damlayan su donarak **buz sarkıtı** oluşturuyorsa.

Hermetik kombi yanma havasını bacanın dış halkasından aldığı için baca ucunun kapanması hem havayı hem atık gaz çıkışını engeller. Kombi bunu fark eder; ateşleme yapmaz veya hata vererek durur.

## Ne yapabilirsiniz?

- Baca ucuna **güvenle ve yere basarak** ulaşabiliyorsanız önündeki karı elle veya yumuşak bir fırçayla temizleyin.
- Buzu kırmak için sert aletle vurmayın; baca ucu ve contalar zarar görebilir.
- Yükseklikte, balkon korkuluğu dışında veya merdivenle ulaşılması gereken yerlerde **kendiniz uğraşmayın**.
- Temizlikten sonra kombide bir kez reset yapılabilir.

## Yoğuşmalı kombide gider hattı

Soğukta kombinin durmasının sık bir nedeni de **kondens gider hattının donmasıdır**. Gider borusu dışarıdan geçiyorsa su donar, sifon dolar ve kombi güvenlik için durur. Bu durumda baca temiz olsa da kombi çalışmaz.

## Kalıcı çözüm

Sorun her kış tekrarlanıyorsa baca ucunun yüksekliği, yönü veya gider hattının güzergâhı kombinin kılavuzuna ve kurallara uygun şekilde yeniden düzenlenebilir.`,
  }),

  // ---------------------------------------------------------------- Basınç ve tesisat suyu
  Q('basinc-su', 'kalorifer-suyu-musluk-suyuna-karisir-mi', 'Kalorifer suyu musluk suyuna karışır mı?', {
    lead: 'Normal çalışmada karışmaz: iki su devresi birbirinden ayrıdır. Plakalı eşanjör delinirse genellikle basıncı yüksek olan şebeke suyu kalorifer devresine geçer; belirtisi tesisat basıncının kendiliğinden yükselmesidir.',
    desc: 'Kombide kalorifer suyu ile musluktan akan su karışır mı? İki devrenin buluştuğu noktalar, plakalı eşanjör delinmesi, basınç yükselmesi ve dikkat edilecekler.',
    parts: ['plakali-esanjor', 'doldurma-muslugu', 'emniyet-ventili'],
    faults: ['kombi-basinc-yukseltiyor'],
    related: ['teknik-sozluk/cek-valf', 'teknik-sozluk/inhibitor', 'kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi'],
    body: `## İki devre nerede buluşur?

Kombide iki ayrı su vardır: peteklerde dolaşan **kalorifer suyu** ve musluktan akan **kullanım suyu**. Bu iki su yalnızca iki noktada birbirine yaklaşır:

- **Plakalı eşanjör:** Kalorifer suyu ile kullanım suyu, ince paslanmaz çelik levhaların iki yanından geçer. Isı levhadan geçer, su geçmez.
- **Doldurma musluğu:** Tesisata su eklemek için şebeke suyunu kalorifer devresine bağlar. Musluk kapalıyken iki devre ayrıdır.

## Delinme olursa hangi yöne geçer?

Su, basıncı yüksek olan taraftan düşük olan tarafa geçer. Şebeke suyunun basıncı çoğu evde kalorifer devresinin 1–2 bar civarındaki basıncından yüksektir. Bu yüzden plakalı eşanjörde bir delinme olduğunda:

- Şebeke suyu kalorifer devresine geçer;
- Tesisat basıncı **siz su eklemeden yükselir**;
- Basınç yaklaşık 3 bara ulaşınca **emniyet ventili** su tahliye eder.

Aynı belirti, tam kapanmayan bir doldurma musluğunda da görülür.

## Kalorifer suyu neden içilmez?

Kalorifer suyu yıllarca borularda ve peteklerde dolaşır. İçinde çözünmüş metal, çamur ve inhibitör gibi katkılar bulunabilir. Bu su **içme ve kullanma amaçlı değildir**. Petek hava alma sırasında veya bir kaçaktan gelen suyla temas ettiyseniz ellerinizi yıkamanız yeterlidir.

## Ne zaman servis gerekir?

- Kombiye su eklemediğiniz halde basınç **tekrar tekrar** yükseliyorsa;
- Emniyet ventilinden veya tahliye hortumundan sık sık su geliyorsa;
- Sıcak su siyah, kokulu veya yağlı geliyorsa.

Basıncı düşürmek için petekten su almak geçici bir çözümdür; nedeni bulunmalıdır.`,
  }),

  Q('basinc-su', 'kalorifer-tesisatinda-kac-litre-su-vardir', 'Kalorifer tesisatında kaç litre su vardır?', {
    lead: 'Tipik bir dairede kombi, borular ve peteklerle birlikte kabaca 60 ile 150 litre su bulunur. Kesin miktar petek sayısına, boyutuna ve tipine göre değişir.',
    desc: 'Bir dairenin kalorifer tesisatında ne kadar su olur? Petek, boru ve kombideki su miktarı, nasıl hesaplanır ve genleşme tankı, inhibitör ve temizlik için neden önemlidir.',
    parts: ['genlesme-tanki', 'tesisat-filtresi'],
    related: ['teknik-sozluk/inhibitor', 'teknik-sozluk/panel-radyator-tipleri', 'teknik-sozluk/on-basinc'],
    body: `## Su nerede durur?

- **Petekler:** Suyun büyük kısmı peteklerdedir. Panel peteklerde su miktarı tip ve boyutla değişir. Çift panelli büyük bir petek, tek panelli küçük bir peteğin birkaç katı su alır. Eski dökme dilimli petekler panel peteklerden daha fazla su taşır.
- **Borular:** Daire içindeki borular birkaç litreden on litreye kadar su tutabilir. Kolektörlü ve uzun güzergâhlı tesisatlarda bu miktar artar.
- **Kombi:** Kombinin içinde yalnızca birkaç litre su bulunur.

Bu yüzden 6–10 petekli bir dairede toplam su miktarı çoğu zaman **60–150 litre** aralığında kalır. Yerden ısıtmalı evlerde ve büyük, dilimli peteklerin olduğu tesisatlarda daha fazla olabilir.

## Daha kesin hesap

1. Peteklerin tipini ve ölçüsünü belirleyin; üretici tablolarında petek başına su hacmi yazar.
2. Boruların çapını ve yaklaşık uzunluğunu ekleyin.
3. Kombinin teknik verilerindeki su hacmini ekleyin.

Pratikte en doğru ölçüm, tesisat bir iş için boşaltılırken çıkan suyun ölçülmesidir.

## Neden önemli?

- **Genleşme tankı:** Su ısındıkça genleşir. Kombideki genleşme tankı belirli bir su hacmine göre seçilir. Su miktarı çok fazlaysa, ısındığında basınç fazla yükselebilir ve ek bir genleşme tankı gerekebilir.
- **İnhibitör ve temizlik kimyasalı:** Dozaj, tesisattaki su miktarına göre ayarlanır.
- **Donma riski:** Uzun süre kullanılmayan evlerde boşaltılacak su miktarı ve süresi bu hacme bağlıdır.`,
  }),

  Q('basinc-su', 'kalorifer-suyu-her-yil-degistirilmeli-mi', 'Kalorifer suyu her yıl değiştirilmeli mi?', {
    lead: 'Hayır. Kapalı devredeki su zamanla oksijenini ve kirecini bırakır, sakinleşir. Suyu sık değiştirmek tesisata her seferinde yeni oksijen ve kireç taşır. Su ancak kirlenmişse veya bir tesisat işi gerektiriyorsa yenilenir.',
    desc: 'Kalorifer tesisatındaki su her yıl boşaltılıp yenilenmeli mi? Sık su değişiminin zararları, suyun ne zaman yenilenmesi gerektiği ve temiz tutmanın yolları.',
    parts: ['tesisat-filtresi', 'otomatik-hava-purjoru'],
    related: ['petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir', 'teknik-sozluk/camur-magnetit', 'teknik-sozluk/inhibitor', 'petek-ve-kalorifer-tesisati/petek-temizligi-ne-zaman-gerekir'],
    body: `## Kapalı devre suyu neden “yaşlandıkça” iyileşir?

Tesisata ilk doldurulan su, içinde çözünmüş **oksijen** ve **kireç yapıcı mineraller** taşır:

- Oksijen, çelik peteklerin ve boruların iç yüzeyiyle tepkimeye girerek korozyona yol açar. Kapalı bir devrede oksijen bir süre sonra tükenir ve korozyon yavaşlar.
- Kireç yapıcı mineraller ilk ısınmalarda bir miktar çöker. Aynı su dolaşmaya devam ettiği sürece yeni kireç gelmez.

Su her değiştirildiğinde bu süreç baştan başlar.

## Su ne zaman yenilenmeli?

- Petek temizliğinde petekler sökülmeden, basınçlı hava ve suyla sırayla yıkanır; temizlik sonunda tesisat temiz suyla doldurulur ve havası alınır.
- Hava alırken veya bir kaçak onarılırken gelen su **siyah ve çamurluysa** ve peteklerin ısınmasında sorun varsa tesisatın temizlenmesi değerlendirilir.
- Petek değişimi, tesisat tadilatı veya kombi değişiminde su boşaltılır ve yeniden doldurulur.

## Suyu temiz tutmanın yolları

1. **Sık su eklememek:** Kombiye sürekli su ekleniyorsa bir kaçak vardır. Kaçağı bulmak, su eklemeye devam etmekten iyidir.
2. **Tesisat filtresi:** Manyetik filtre dolaşan çamuru yakalar.
3. **İnhibitör:** Korozyonu yavaşlatan katkıdır; tesisat temizliğinden sonra eklenmesi yaygındır.
4. **Hava almayı gereğinden sık yapmamak:** Her hava almada bir miktar su gider, yerine yeni su eklenir.`,
  }),

  // ---------------------------------------------------------------- Sıcak su
  Q('sicak-su', 'sicak-su-musluga-neden-gec-gelir', 'Sıcak su musluğa neden geç gelir?', {
    lead: 'Çoğu zaman kombi değil, kombiyle musluk arasındaki boru mesafesi nedendir: sıcak su gelmeden önce boruda soğumuş suyun boşalması gerekir. Kombinin ateşlemesi de birkaç saniye sürer.',
    desc: 'Musluğu açınca sıcak su neden geç geliyor? Boru mesafesi, kombinin ateşleme süresi, ön ısıtma işlevi ve gecikmenin ne zaman arıza belirtisi olduğu.',
    parts: ['plakali-esanjor', 'akis-turbini'],
    faults: ['kombi-sicak-su-vermiyor', 'kombi-sicak-su-dalgali'],
    related: ['kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'teknik-sozluk/eco-ve-konfor-modu', 'teknik-sozluk/sicak-su-kapasitesi'],
    body: `## Gecikmenin üç parçası

**1. Borudaki soğuk su**

Son kullanımdan sonra kombi ile musluk arasındaki boruda kalan su soğur. Musluk açıldığında önce bu su boşalır. Kombiden 10–15 metre uzaktaki bir muslukta boruda birkaç litre su bulunabilir. Lavabo gibi düşük debili musluklarda bu suyun boşalması yarım dakikayı bulabilir.

**2. Kombinin devreye girmesi**

Musluk açılınca kombi akışı algılar, fanı çalıştırır, ön havalandırma yapar ve ateşler. Bu sıra birkaç saniye sürer.

**3. Isınma**

Plakalı eşanjör ve kombinin içindeki borular ilk saniyelerde ısınır. Su, ayarlanan sıcaklığa kısa bir süre içinde ulaşır.

## Gecikmeyi azaltmak için

- Musluğu **yeterince açın**. Az açılan musluk hem borudaki suyu yavaş boşaltır hem de kombinin devreye girmesini geciktirebilir.
- Tek kollu bataryalarda kolu en sıcak konuma getirin; sıcak su geldikten sonra ayarlayın.
- Bazı kombilerde **ön ısıtma (konfor)** işlevi vardır. Plakalı eşanjörü belirli aralıklarla sıcak tutar ve sıcak suyun daha hızlı gelmesini sağlar; karşılığında bir miktar gaz harcar.

## Ne zaman arıza belirtisidir?

- Gecikme eskiye göre **belirgin şekilde arttıysa**;
- Su ılık gelip bir türlü ısınmıyorsa;
- Sıcak su bir gelip bir kesiliyorsa;
- Bütün musluklarda aynı sorun varsa.

Bu durumlarda akış algılama, plakalı eşanjörde kireçlenme veya üç yollu vana gibi nedenler araştırılmalıdır.`,
  }),

  Q('sicak-su', 'sicak-su-kullanirken-petekler-sogur-mu', 'Sıcak su kullanırken petekler soğur mu?', {
    lead: 'Evet, kısa süreliğine. Kombiler sıcak suya öncelik verir: musluk açıkken üç yollu vana sıcak suyu peteklerden plakalı eşanjöre çevirir. Musluk kapanınca ısıtma kaldığı yerden devam eder.',
    desc: 'Duş alırken veya bulaşık yıkarken petekler neden ılınır? Kombilerde sıcak su önceliği, üç yollu vana, kalabalık evler ve arıza belirtileri.',
    parts: ['uc-yollu-vana', 'plakali-esanjor'],
    faults: ['kombi-sicak-suya-gecmiyor'],
    related: ['kombi-nasil-calisir/uc-yollu-vananin-calisma-prensibi', 'teknik-sozluk/sicak-su-kapasitesi', 'teknik-sozluk/boyler'],
    body: `## Sıcak su önceliği nedir?

Kombili bir sistemde tek brülör ve tek ana eşanjör vardır. Kombi aynı anda hem peteklere hem musluğa tam güç veremez. Bu yüzden:

1. Musluk açılınca akış algılanır.
2. **Üç yollu vana** konum değiştirir; ısınan su peteklere değil plakalı eşanjöre gider.
3. Kombi sıcak su modunda çalışır.
4. Musluk kapanınca vana geri döner ve ısıtma devam eder.

Bu sürede petekler ısı almaz. Kısa kullanımlarda fark edilmez; uzun bir duşta petekler ılınabilir.

## Ne zaman sorun olur?

- Evde arka arkaya uzun süre sıcak su kullanılıyorsa ısıtma sık kesintiye uğrar.
- Kalabalık ve çok banyolu evlerde aynı anda birden fazla musluk açıldığında sıcak su yetmeyebilir.

Bu tür evlerde sıcak su kapasitesi daha yüksek bir kombi veya **boylerli** bir sistem değerlendirilebilir.

## Arıza belirtileri

Aşağıdaki durumlar normal değildir:

- Musluk açıkken **petekler de ısınıyorsa** ve su ılık geliyorsa;
- Isıtma açıkken musluktan sıcak su gelmiyor, ısıtma kapatılınca geliyorsa;
- Sıcak su kullanımından sonra petekler bir daha ısınmıyorsa.

Bu belirtiler çoğunlukla üç yollu vananın tam konum değiştirememesiyle ilgilidir.`,
  }),

  Q('sicak-su', 'musluk-az-acilinca-sicak-su-gelmiyor', 'Musluk az açılınca neden sıcak su gelmez?', {
    lead: 'Kombi, musluktan geçen su belirli bir debinin üzerine çıkınca sıcak su moduna geçer. Musluk çok az açılırsa akış sensörü bu eşiği görmez ve kombi yanmaz.',
    desc: 'Musluğu az açınca kombi neden yanmıyor? Sıcak su için en düşük debi, tıkalı perlatör ve süzgeç, kireçli akış sensörü ve servis gerektiren durumlar.',
    parts: ['akis-turbini', 'debi-sensoru', 'su-akis-anahtari'],
    faults: ['kombi-sicak-su-vermiyor'],
    related: ['teknik-sozluk/debi', 'teknik-sozluk/kirec-onleyici-filtre', 'teknik-sozluk/su-sertligi'],
    body: `## Neden bir eşik var?

Kombi, sıcak su kullanıldığını musluktan geçen suyun akışıyla anlar. Damlayan bir musluk veya küçük bir sızıntı yüzünden kombinin boş yere yanmaması için akışın belirli bir değerin üzerine çıkması beklenir. Bu en düşük debi modele göre değişir; değeri kombinin kılavuzundaki teknik verilerde yazar.

## Sık görülen nedenler

- **Musluğun çok az açılması:** Özellikle lavaboda kısa süreli el yıkarken.
- **Tek kollu bataryada orta konum:** Kol ortadayken sıcak tarafa giden akış eşiğin altında kalabilir.
- **Tıkalı perlatör veya duş başlığı:** Musluğun ucundaki süzgeç kireç ve tortuyla tıkanınca akış azalır.
- **Kombinin soğuk su girişindeki süzgeç:** Şebeke çalışmasından sonra tortuyla tıkanabilir.
- **Şebeke basıncının düşük olması:** Üst katlarda ve hidroforu olmayan binalarda görülür.
- **Kireçlenmiş akış sensörü:** Sensör akışı geç veya hiç algılamaz.

## Önce bunları deneyin

1. Musluğu daha fazla açın ve kolu sıcak tarafa çevirin.
2. Musluğun ucundaki perlatörü söküp sirkeli suda bekletin ve temizleyin.
3. Aynı sorunun diğer musluklarda da olup olmadığına bakın.

## Ne zaman servis gerekir?

Eskiden az açınca gelen sıcak su artık ancak musluk sonuna kadar açılınca geliyorsa, sorun bütün musluklarda varsa veya sıcak su bir gelip bir kesiliyorsa kombinin giriş süzgeci ve akış algılama düzeneği kontrol edilmelidir.`,
  }),

  Q('sicak-su', 'sadece-bir-muslukta-sicak-su-gelmiyor', 'Tek muslukta sıcak su yoksa sorun kombide mi?', {
    lead: 'Büyük olasılıkla hayır. Diğer musluklarda sıcak su geliyorsa kombi çalışıyordur; sorun o musluğun bataryasında, perlatöründe, ara musluğunda veya o musluğa giden boruda aranmalıdır.',
    desc: 'Evde tek bir musluktan sıcak su gelmiyorsa ne yapmalı? Ara musluk, perlatör, batarya kartuşu, sıcak-soğuk karışması ve kombiyle ilgili olup olmadığını anlama.',
    parts: ['akis-turbini'],
    faults: ['kombi-sicak-su-vermiyor'],
    related: ['kombi-soru-cevap/musluk-az-acilinca-sicak-su-gelmiyor', 'teknik-sozluk/debi', 'teknik-sozluk/cek-valf'],
    body: `## Kombi mi, musluk mu?

Basit bir karşılaştırma yapın:

- **Diğer musluklarda sıcak su geliyorsa:** Kombi sıcak su üretiyordur; sorun o musluğa özgüdür.
- **Hiçbir yerde sıcak su gelmiyorsa:** Sorun kombide veya ana sıcak su hattındadır.

## Tek musluğa özgü nedenler

- **Ara musluk (köşe vanası) kapalı:** Lavabo ve evye altındaki küçük vanalar temizlik veya tamir sırasında kapatılıp unutulabilir.
- **Tıkalı perlatör veya duş başlığı:** Akış azalınca kombi devreye girmez.
- **Batarya kartuşu veya termostatik batarya ayarı:** Kartuş arızasında sıcak tarafa geçiş olmaz.
- **Sıcak-soğuk karışması:** Bazı bataryalarda veya termostatik vanalarda iç arıza olduğunda soğuk su sıcak hatta karışır. Sıcak su genelde ılık gelir ve evdeki diğer musluklarda da sıcaklık düşebilir.
- **O musluğa giden borunun uzunluğu:** Kombiye en uzak muslukta sıcak su geç gelir; kısa kullanımda hiç gelmeyebilir.

## Ne yapabilirsiniz?

1. Musluğun altındaki ara vananın açık olduğundan emin olun.
2. Perlatörü veya duş başlığını temizleyin.
3. Musluğu tam açıp sıcak suyun gelmesini bir süre bekleyin.

Batarya ve tesisat onarımı kombi işi değildir. Sorun yalnızca bir muslukta devam ediyorsa bir tesisat ustasına başvurmak gerekir. Ancak birden fazla muslukta sıcaklık düşükse veya sıcak su dalgalanıyorsa kombi kontrol edilmelidir.`,
  }),

  Q('sicak-su', 'sicak-su-bulanik-veya-pasli-geliyor', 'Sıcak su bulanık veya paslı geliyorsa ne yapmalı?', {
    lead: 'Birkaç saniyede berraklaşan süt beyazı su çoğu zaman sudaki havadır ve zararsızdır. Paslı, kahverengi veya kumlu su ise boru, şebeke veya kombideki tortuya işaret eder.',
    desc: 'Sıcak su neden beyaz, bulanık, kireçli veya paslı akar? Hava kabarcığı, kireç partikülü, eski borular ve kombiyle ilgili durumların nasıl ayırt edileceği.',
    parts: ['plakali-esanjor'],
    related: ['teknik-sozluk/su-sertligi', 'teknik-sozluk/kirec-onleyici-filtre', 'kombi-soru-cevap/kalorifer-suyu-musluk-suyuna-karisir-mi', 'kombi-soru-cevap/su-kesintisinde-kombi-calisir-mi'],
    body: `## Bardak testi

Suyu şeffaf bir bardağa doldurup bir dakika bekleyin:

- **Bulanıklık alttan yukarı doğru açılıyorsa** suyun içindeki çok küçük hava kabarcıklarıdır. Isınan suda çözünmüş hava açığa çıkar. Zararsızdır.
- **Dibe beyaz parçacıklar çöküyorsa** kireçtir. Sert sulu bölgelerde ve plakalı eşanjör kireçlendiğinde görülür.
- **Su kahverengi, sarı veya pas renkliyse** borulardan veya şebekeden gelen pas ve tortu vardır.

## Sorun nerede?

- **Soğuk su da renkliyse:** Kaynak şebeke veya bina tesisatıdır. Şebeke çalışmasından sonra kısa süre görülüp geçebilir.
- **Yalnızca sıcak su renkliyse:** Sıcak su hattındaki eski galvaniz borular, bir batarya veya kombinin su yolundaki tortu olabilir.
- **Sıcak su ara ara kireç parçaları getiriyorsa:** Plakalı eşanjörde ve borularda kireç birikmiş olabilir.

## Ne yapmalı?

1. Suyu bir süre akıtarak rengin açılıp açılmadığına bakın.
2. Perlatörleri temizleyin; kireç ve tortu burada birikir.
3. Kireç sorununun sürekli olduğu evlerde kireç önleyici bir filtre değerlendirilebilir.

## Hemen servis isteyen durum

Sıcak su **siyah, yağlı veya kötü kokulu** geliyorsa içmeyin ve kombiyi kontrol ettirin. Bu durum nadiren de olsa iki su devresi arasında bir sorun olduğunu gösterebilir.`,
  }),

  Q('sicak-su', 'kombili-evde-lejyonella-riski-var-mi', 'Kombili evde lejyonella riski var mı?', {
    lead: 'Anlık su ısıtan kombilerde sıcak su depolanmadığı için risk, boylerli ve depolu sistemlere göre düşüktür. Uzun süre kullanılmayan borular ve duş başlıkları ise her evde dikkat isteyen noktalardır.',
    desc: 'Lejyonella bakterisi nedir, kombili evde risk var mı? Anlık ve depolu sıcak su farkı, uzun süre kullanılmayan tesisat, duş başlığı temizliği ve basit önlemler.',
    parts: ['plakali-esanjor'],
    related: ['teknik-sozluk/boyler', 'kombi-kullanimi/kombi-uzun-sure-kullanilmayacaksa', 'kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir'],
    body: `## Lejyonella nedir?

Lejyonella, suda doğal olarak bulunabilen bir bakteridir. **Ilık ve durgun** suda çoğalır; yaklaşık 60 °C'nin üzerindeki sıcaklıklarda ise yaşayamaz. İnsanlara genellikle suyun içilmesiyle değil, **duşta oluşan küçük su damlacıklarının solunmasıyla** bulaşır.

## Kombi neden düşük risklidir?

Kombi suyu, musluk açıldığı anda ısıtır ve doğrudan musluğa gönderir. Sıcak su bir depoda beklemez. Bakterinin çoğalması için uygun olan ılık ve durgun su ortamı kombinin içinde oluşmaz.

Boylerli sistemlerde ve güneş enerjili depolarda ise su uzun süre bekler. Bu sistemlerde depo sıcaklığının düşük tutulması riski artırabilir. Bu tür cihazlarda üreticinin önerdiği dönemsel yüksek sıcaklık uygulaması önemlidir.

## Kombili evde de dikkat edilecekler

- **Uzun süre kullanılmayan tesisat:** Tatil dönüşü veya uzun süre boş kalan evlerde borularda bekleyen su ılıktır. Dönüşte bütün muslukları ve duşu birkaç dakika akıtın. Duş başlığını yüzünüze doğru tutmayın ve banyoyu havalandırın.
- **Duş başlıkları ve perlatörler:** İçlerinde kireç ve tortu birikir. Düzenli temizlemek iyi bir alışkanlıktır.
- **Kullanılmayan musluklar:** Evde hiç kullanılmayan bir musluk varsa ara sıra açıp suyunu tazeleyin.

Bu sayfa genel bilgi verir. Sağlıkla ilgili bir şüpheniz varsa bir sağlık kuruluşuna başvurun.`,
  }),

  // ---------------------------------------------------------------- Isıtma ve petekler
  Q('isitma', 'kullanilmayan-odanin-petegi-kapatilmali-mi', 'Kullanılmayan odanın peteği kapatılmalı mı?', {
    lead: 'Tamamen kapatmak yerine düşük bir konumda bırakmak çoğu zaman daha doğrudur. Hiç ısıtılmayan oda, soğuk duvarlarda yoğuşma ve küfe, yan odalardan ısı kaçmasına yol açabilir.',
    desc: 'Kullanılmayan odanın peteğini kapatmak tasarruf sağlar mı? Küf ve nem riski, termostatik vananın düşük konumu, kapı ve havalandırma önerileri.',
    parts: ['sirkulasyon-pompasi'],
    related: ['petek-ve-kalorifer-tesisati/termostatik-vana-nedir', 'enerji-verimliligi/termostatik-vana-ile-oda-bazli-isitma', 'teknik-sozluk/cig-noktasi', 'teknik-sozluk/by-pass'],
    body: `## Tamamen kapatmanın sakıncaları

- **Yoğuşma ve küf:** Isıtılmayan odanın duvarları soğur. Evin diğer odalarından gelen nemli hava bu soğuk yüzeylerde yoğuşur. Köşelerde, dolap arkalarında ve pencere çevresinde küf oluşabilir.
- **Isı kaçışı:** Sıcak odalardan soğuk odaya duvar ve kapı aralığından ısı geçer. Tasarruf beklenenden az olur.
- **Donma:** Çok soğuk günlerde, dış cephedeki ve hiç ısıtılmayan bir odadaki petek ve borular donma riskiyle karşılaşabilir.
- **Tekrar ısıtma:** Uzun süre soğuk kalan bir odayı ısıtmak, duvarlar da ısınana kadar zaman alır.

## Önerilen kullanım

1. Termostatik vanayı **düşük konuma** (1 veya 2) getirin. Oda biraz serin ama soğumamış olur.
2. Oda kapısını **kapalı** tutun.
3. Odayı arada bir kısa süre havalandırın.
4. Termostatik vananın kar tanesi (*) işareti varsa bu konum yalnızca donmayı önler; uzun süre kullanılmayan odalar için uygundur ama küf riskini artırabilir.

## Bütün petekler kapanırsa

Petekler kapatıldıkça kombinin dolaştıracağı su yolu daralır. Çoğu kombide bu durum için bir **by-pass** bulunur. Yine de evdeki bütün peteklerin kapatılması kombinin kısa aralıklarla çalışmasına yol açabilir. Oda termostatının bulunduğu odadaki petek her zaman açık bırakılmalıdır.`,
  }),

  Q('isitma', 'komsular-kombi-calistirmazsa-fatura-artar-mi', 'Komşular kombi çalıştırmazsa bizim faturamız artar mı?', {
    lead: 'Artabilir. Ortak duvar, döşeme ve tavan üzerinden ısı soğuk dairelere geçer. Özellikle çevresindeki daireler boş veya ısıtılmayan evlerde tüketim belirgin şekilde yükselebilir.',
    desc: 'Apartmanda yan, alt veya üst daire ısınmazsa bizim doğal gaz tüketimimiz artar mı? Ortak yüzeylerden ısı kaybı, boş daireler ve yapılabilecekler.',
    related: ['enerji-verimliligi/isi-kayiplari-nereden-olur', 'kombi-kullanimi/kombi-ekonomik-nasil-kullanilir', 'enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir'],
    body: `## Isı neden komşuya geçer?

Isı her zaman sıcak yüzeyden soğuk yüzeye akar. Apartman dairelerinde ortak duvarlar, döşemeler ve tavanlar genellikle yalıtımsızdır. Yan, alt veya üst daire ısıtılmıyorsa evinizin bu yüzeyleri dış duvar gibi davranmaya başlar.

Etkiyi artıran durumlar:

- Çevresindeki dairelerin **uzun süre boş** olması;
- Üst kattaki daire veya çatı arası soğuksa **tavandan** kayıp;
- Altta ısıtılmayan bir dükkân, depo veya otopark varsa **döşemeden** kayıp;
- Ortak merdiven boşluğuna bakan duvarlar.

## Ne yapabilirsiniz?

- **Oda termostatı** kullanın. Termostat ısı kaybını telafi etmek için gereken kadar çalışır; gereksiz yüksek sıcaklıkları önler.
- Soğuk komşuya bakan odalarda mobilyaları duvara sıfır yerleştirmeyin; aradaki boşluk yoğuşma ve küfü azaltır.
- Merdiven boşluğuna açılan kapının sızdırmazlığını kontrol edin.
- Boş daireler için bina yönetimiyle konuşun. Boş dairede kombinin tamamen kapalı kalması **donma** riskine de yol açar ve bütün binayı etkileyebilir.

## Kat malikleri arasında

Isınma kullanımına ilişkin kurallar binanın yönetim planına ve kat malikleri kurulu kararlarına göre değişir. Anlaşmazlık durumunda bina yönetimine veya hukuki destek alabileceğiniz bir kuruma başvurmanız gerekir.`,
  }),

  // ---------------------------------------------------------------- Kullanım
  Q('kullanim', 'oda-termostatinin-pili-bitince-ne-olur', 'Oda termostatının pili bitince kombi ne yapar?', {
    lead: 'Termostatın tipine göre değişir. Kablosuz modellerin çoğu bağlantı koptuğunda ısıtmayı durdurur; bazıları güvenli bir varsayılan çalışmaya geçer. Pil zayıf uyarısı görünen veya ekranı sönen termostatın pilleri hemen değiştirilmelidir.',
    desc: 'Oda termostatının pili bitince kombi çalışır mı? Kablolu ve kablosuz termostat farkı, pil değiştirme, eşleşme ve ayarların kaybolması.',
    faults: ['kombi-devreye-girmiyor', 'kombi-petekleri-isitmiyor'],
    related: ['kombi-kullanimi/oda-termostati-nasil-kullanilir', 'teknik-sozluk/opentherm', 'enerji-verimliligi/oda-termostati-tuketimi-nasil-etkiler'],
    body: `## Termostat tipine göre

**Kablosuz termostat**

Termostat ile kombinin yanındaki alıcı arasında radyo bağlantısı vardır. Pil bitince sinyal kesilir. Alıcıların çoğu bir süre sinyal alamadığında kombiye ısıtma izni vermez; ev soğumaya başlar. Bazı modeller ise bağlantı koptuğunda belirli bir süre çalışır veya donmaya karşı koruma moduna geçer.

**Kablolu, pilli termostat**

Ekran ve elektronik pille çalışır, kombiye kabloyla bağlıdır. Pil bitince termostatın son durumu belirsizleşebilir: kombi sürekli çalışabilir veya hiç çalışmayabilir.

**Kablolu, pilsiz termostat**

Gücünü kombiden alır. Pil sorunu yaşanmaz.

Termostatınızın davranışı kılavuzunda yazar.

## Pil değiştirirken

1. Pilleri aynı tip ve aynı anda değiştirin. Alkalin piller uzun ömürlüdür.
2. Pil değişiminden sonra saat ve haftalık program sıfırlanmış olabilir; kontrol edin.
3. Kablosuz termostatlarda alıcıyla eşleşmenin korunup korunmadığına bakın. Alıcının ışığı bağlantı durumunu gösterir.

## Isıtma durduysa önce buna bakın

Petekler ısınmıyor ama kombi sıcak su veriyorsa, servis çağırmadan önce oda termostatının ekranını, pilini ve ayarlanan sıcaklığı kontrol edin. Sorun termostattan kaynaklanıyorsa pil değişimi çoğu zaman yeterlidir.`,
  }),

  Q('kullanim', 'kombi-kendi-kendine-calisiyor', 'Kimse kullanmazken kombi neden kendi kendine çalışıyor?', {
    lead: 'Çoğu zaman bir koruma veya konfor işlevidir: donma koruması, pompa blokaj koruması ya da sıcak su ön ısıtması kombiyi kısa süreliğine çalıştırır. Uzun ve sık çalışma ise ayar veya arıza belirtisi olabilir.',
    desc: 'Kombi kimse kullanmazken neden yanıyor veya pompası çalışıyor? Donma koruması, pompa blokaj koruması, ön ısıtma, zaman programı ve gizli sıcak su kaçağı.',
    parts: ['sirkulasyon-pompasi', 'akis-turbini', 'ntc-sensoru'],
    faults: ['kombi-kisa-araliklarla-calisiyor'],
    related: ['teknik-sozluk/pompa-blokaj-korumasi', 'teknik-sozluk/eco-ve-konfor-modu', 'teknik-sozluk/son-sirkulasyon', 'kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur'],
    body: `## Normal nedenler

- **Donma koruması:** Kombinin içindeki su belirli bir sıcaklığın altına düşünce kombi pompayı, gerekirse brülörü çalıştırır. Soğuk balkonlarda ve kış gecelerinde sık görülür.
- **Pompa blokaj koruması:** Uzun süre çalışmayan pompanın sıkışmaması için kombi pompayı günde bir kez kısa süre çalıştırır. Yazın da olur.
- **Son sirkülasyon:** Brülör söndükten sonra pompa bir süre daha çalışarak ısıyı dağıtır.
- **Ön ısıtma (konfor modu):** Sıcak suyun hızlı gelmesi için plakalı eşanjör belirli aralıklarla ısıtılır.
- **Zaman programı veya oda termostatı:** Programlanmış saatlerde ısıtma kendiliğinden başlar.
- **Dış hava sensörü:** Dışarısı soğudukça kombi ısıtma talebini kendisi oluşturabilir.

## Dikkat edilmesi gereken durumlar

- **Kimse su kullanmadığı halde kombi sıcak su modunda yanıyorsa:** Sıcak su hattında bir sızıntı, damlayan bir batarya veya sıcak suyu sürekli çeken bir cihaz olabilir.
- **Kombi kısa aralıklarla sürekli yanıp sönüyorsa:** Termostat yeri, kalorifer sıcaklık ayarı veya bir sensör sorunu araştırılmalıdır.
- **Oda termostatı kapalıyken kombi ısıtmaya devam ediyorsa:** Termostat bağlantısında veya alıcıda sorun olabilir.

## Nasıl ayırt edilir?

Kombi çalıştığında ekranda hangi sembolün yandığına bakın: musluk simgesi sıcak su modunu, petek simgesi ısıtma modunu gösterir. Bu bilgi servise sorunu anlatırken çok işe yarar.`,
  }),

  Q('kullanim', 'kombi-evin-havasini-kurutur-mu', 'Kombi evin havasını kurutur mu?', {
    lead: 'Kombi havadaki nemi almaz. Ancak dışarıdan gelen soğuk hava ısındığında bağıl nemi düşer; bu yüzden kışın her türlü ısıtmada ev havası kuru hissedilir.',
    desc: 'Kombi havayı kurutur mu? Kışın evde kuru hava hissinin nedeni, ideal nem oranı, hermetik ve bacalı kombi farkı ve havayı dengelemenin yolları.',
    related: ['teknik-sozluk/hermetik-kombi', 'teknik-sozluk/cig-noktasi', 'kombi-kullanimi/kombi-ekonomik-nasil-kullanilir'],
    body: `## Kuru hava hissi nereden gelir?

Havanın taşıyabileceği nem miktarı sıcaklıkla artar. Dışarıdaki 0 °C ve nemli hava eve girip 21 °C'ye ısındığında, içindeki nem miktarı aynı kalsa da **bağıl nem** çok düşer. Kabaca yüzde 80 nemli soğuk hava, ısındığında yüzde 20 civarına iner.

Bu durum kombiye özgü değildir. Soba, klima veya elektrikli ısıtıcıyla da aynı şey olur. Isıtma ne kadar yüksekse kuruluk hissi o kadar artar.

## Kombi havayı kullanır mı?

- **Hermetik kombi:** Yanma havasını bacanın dış halkasından, dışarıdan alır. Oda havasına dokunmaz.
- **Bacalı kombi:** Yanma havasını bulunduğu ortamdan alır ama bu havayı kurutmaz; ortama dışarıdan taze hava girmesini gerektirir.

## İdeal nem ve dengelemenin yolları

Evde bağıl nemin yaklaşık **yüzde 40–60** arasında olması önerilir. Bunun için:

1. Oda sıcaklığını gereğinden yüksek tutmayın. Her derece hem tüketimi hem kuruluk hissini artırır.
2. Havalandırmayı kısa ve tam açarak yapın; pencereyi saatlerce aralık bırakmayın.
3. Gerekiyorsa bir **nemlendirici** kullanın ve düzenli temizleyin.
4. Basit bir nem ölçer edinin. Nem yüzde 60'ın üzerine çıkıyorsa bu kez yoğuşma ve küf riski başlar.

Petek üzerine konan su kapları ortamın nemine çok az katkı sağlar.`,
  }),

  // ---------------------------------------------------------------- Elektrik ve tasarruf
  Q('enerji', 'kombi-ne-kadar-elektrik-harcar', 'Kombi ne kadar elektrik harcar?', {
    lead: 'Kombinin elektriği yalnızca kart, fan ve pompa içindir; yakılan gazın ısısının yanında çok küçüktür. Çalışırken çoğu model 150 wattın altında, beklemede ise birkaç watt çeker. Kesin değer etiketinde ve kılavuzunda yazar.',
    desc: 'Kombi ayda ne kadar elektrik tüketir? Pompa, fan ve kartın çektiği güç, bekleme tüketimi, örnek hesap ve elektrik tüketimini azaltan seçenekler.',
    parts: ['sirkulasyon-pompasi', 'fan-motoru', 'elektronik-ana-kart'],
    related: ['teknik-sozluk/erp-enerji-etiketi', 'kombi-soru-cevap/kombi-icin-ups-veya-jenerator-kullanilir-mi', 'teknik-sozluk/modulasyon'],
    body: `## Elektriği ne kullanır?

- **Sirkülasyon pompası:** En büyük tüketicidir. Eski, sabit hızlı pompalar onlarca watt çekebilir; yeni yüksek verimli pompalar ihtiyaca göre hızını ayarlar ve çok daha az tüketir.
- **Fan:** Yanma havasını ve atık gazı taşır. Brülör çalıştığı sürece döner.
- **Elektronik kart ve ekran:** Beklemede de çalışır; tüketimi düşüktür.
- **Ateşleme:** Yalnızca birkaç saniye sürer.

## Örnek hesap

Çalışırken 100 watt çeken bir kombi, günde 8 saat çalışırsa:

100 W × 8 saat = 0,8 kWh / gün → yaklaşık **24 kWh / ay**

Kombinin çalışma süresi ve modeli bu sonucu değiştirir. Yaz modunda pompa yalnızca sıcak su kullanımında çalıştığı için tüketim daha düşüktür.

## Kendi kombinizin değeri

Kombinin yan yüzündeki etiket veya kılavuzun teknik veriler tablosu **elektrik gücü** değerini watt olarak verir. Bu değer en yüksek tüketimi gösterir; kombi çoğu zaman bunun altında çalışır.

## Elektrik tüketimini ne etkiler?

1. **Pompa tipi ve kademesi:** Gereğinden yüksek pompa kademesi hem elektrik harcar hem ses yapar.
2. **Kısa aralıklarla çalışma:** Sık aç-kapa, fanın ve ateşlemenin daha sık devreye girmesi demektir.
3. **Oda termostatı:** Kombinin gereksiz çalışmasını azaltır.

Kombinin elektrik tüketimi küçük olsa da, elektrik kesintisinde UPS veya jeneratör seçerken bu değer önemlidir.`,
  }),

  Q('enerji', 'mantolamadan-sonra-kombi-ayari-degismeli-mi', 'Mantolamadan sonra kombi ayarı değişmeli mi?', {
    lead: 'Çoğu zaman evet. Isı kaybı azaldığı için aynı konfor daha düşük petek sıcaklığıyla sağlanır. Kalorifer sıcaklığını düşürmek, kombinin daha verimli ve daha az aç-kapa yaparak çalışmasını sağlar.',
    desc: 'Binaya mantolama veya pencere değişimi yapıldıktan sonra kombi ayarları nasıl değişmeli? Düşük petek sıcaklığı, kısa döngü, ısıtma eğrisi ve güç ayarı.',
    faults: ['kombi-kisa-araliklarla-calisiyor'],
    related: ['enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi', 'enerji-verimliligi/kombi-kapasitesi-nasil-secilir', 'teknik-sozluk/modulasyon', 'enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir'],
    body: `## Ne değişir?

Mantolama, çatı yalıtımı veya pencere değişimi evin ısı kaybını azaltır. Ev artık daha az ısıyla aynı sıcaklığa ulaşır ve sıcaklığını daha uzun korur. Kombinin ayarları ise eski, ısı kaybı yüksek eve göre kalmış olabilir.

## Ayarlar değişmezse

- Petekler çok sıcak olur, oda termostatı hızla kapatır, kombi kısa süre sonra yeniden yanar. Bu **kısa aralıklarla çalışma** hem verimi düşürür hem parçaları yıpratır.
- Yoğuşmalı kombilerde yüksek petek sıcaklığı, yoğuşmanın azalmasına ve verimin düşmesine yol açar.

## Yapılabilecekler

1. **Kalorifer sıcaklığını adım adım düşürün.** Birkaç gün boyunca evin konforunu izleyin; ev rahatça ısınıyorsa bir adım daha düşürün.
2. **Dış hava sensörü varsa** ısıtma eğrisini daha düşük bir değere çekmek gerekebilir.
3. **Kombinin ısıtma gücü sınırı:** Birçok kombide ısıtma için kullanılacak en yüksek güç servis menüsünden sınırlanabilir. Bu ayar, evin yeni ihtiyacına göre bir teknisyen tarafından yapılmalıdır.
4. **Oda termostatının ayarını gözden geçirin.** Yalıtımlı evde gece düşürmesi daha az hissedilir.

## Kombi değiştirmek gerekir mi?

Genellikle hayır. Modülasyon aralığı geniş bir kombi, ısı ihtiyacı azalan eve uyum sağlayabilir. Ancak kombi yeni ihtiyaca göre çok büyük kalıyorsa ve ayarlara rağmen sık aç-kapa yapıyorsa bu durum bir sonraki kombi seçiminde dikkate alınmalıdır.`,
  }),

  Q('enerji', 'gunes-enerjisi-kombiye-baglanir-mi', 'Güneş enerjisi sistemi kombiye bağlanır mı?', {
    lead: 'Bazı kombiler, güneşle önceden ısıtılmış suyu kabul edecek şekilde tasarlanır ve sıcak su ihtiyacının bir kısmı güneşten karşılanabilir. Ancak her kombi uygun değildir; bağlantı üreticinin izin verdiği şekilde ve karışım vanasıyla yapılmalıdır.',
    desc: 'Güneş enerjili su ısıtıcısı kombiyle birlikte kullanılabilir mi? Ön ısıtılmış su, kombinin giriş suyu sınırı, karışım vanası ve dikkat edilmesi gerekenler.',
    parts: ['plakali-esanjor', 'sicaklik-sensorleri'],
    related: ['teknik-sozluk/boyler', 'teknik-sozluk/sofben', 'kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi'],
    body: `## Nasıl çalışır?

Güneş kolektörü, çatıdaki veya balkondaki bir depoda suyu ısıtır. Bu ön ısıtılmış su kombinin soğuk su girişine verilir:

- Güneşli günlerde su zaten sıcak gelir; kombi az çalışır veya hiç yanmaz.
- Bulutlu günlerde ılık gelen su kombide son sıcaklığına ulaşır.

## Her kombi uygun mu?

Hayır. Kombilerin soğuk su girişi için izin verilen bir **en yüksek su sıcaklığı** vardır. Çok sıcak gelen su:

- Kombinin sıcaklığı doğru ayarlayamamasına,
- Musluktan beklenmedik ölçüde sıcak su gelmesine,
- Bazı modellerde arıza uyarısına yol açabilir.

Güneş enerjisiyle kullanıma uygun (“solar uyumlu”) kombiler, giriş suyunun sıcaklığını ölçer ve buna göre çalışır. Kombinizin uygun olup olmadığı kılavuzda yazar.

## Güvenlik: karışım vanası

Yaz aylarında güneş deposundaki su çok yüksek sıcaklıklara çıkabilir. Kombiye ve musluklara giden suyun sıcaklığını sınırlamak için **termostatik karışım vanası** kullanılmalıdır. Bu, özellikle çocuklu ve yaşlı bireylerin olduğu evlerde haşlanma riskini azaltır.

## Dikkat edilecekler

- Bu bağlantı bir tesisat işidir ve kombinin kılavuzuna uygun yapılmalıdır.
- Güneş panelleri (fotovoltaik) yalnızca elektrik üretir; su ısıtan güneş kolektörü ile karıştırılmamalıdır.
- Apartmanlarda çatı kullanımı için bina yönetiminin onayı gerekir.`,
  }),

  // ---------------------------------------------------------------- Servis, parça ve kombi ömrü
  Q('servis', 'kombinin-omru-ne-kadardir', 'Bir kombinin ömrü ne kadardır?', {
    lead: 'Düzenli bakım gören bir kombi çoğu zaman 10 ile 15 yıl, bazen daha uzun süre sorunsuz kullanılır. Ömrü; bakım, tesisat suyunun temizliği, kurulumun doğruluğu ve kullanım koşulları belirler.',
    desc: 'Kombi kaç yıl dayanır? Kombi ömrünü kısaltan ve uzatan etkenler, yaşlanan kombide görülen belirtiler ve onarım ile yenileme kararında bakılacaklar.',
    parts: ['ana-esanjor', 'sirkulasyon-pompasi', 'elektronik-ana-kart', 'genlesme-tanki'],
    related: ['kombi-bakimi/bakimin-onemi', 'kombi-bakimi/bakimsiz-kombide-gorulen-sorunlar', 'teknik-sozluk/camur-magnetit', 'teknik-sozluk/su-sertligi'],
    body: `## Ömrü belirleyen etkenler

**Uzatanlar**

- Yıllık bakım ve yanma ayarının doğru tutulması;
- Temiz tesisat suyu, manyetik filtre ve gerektiğinde inhibitör;
- Kılavuza uygun kurulum: doğru baca, doğru kapasite, doğru gaz basıncı;
- Kararlı elektrik ve iyi topraklama.

**Kısaltanlar**

- Sık su eklenen, çamurlu tesisat;
- Sert su ve kireçlenme;
- Evin ihtiyacına göre çok büyük seçilmiş ve sürekli kısa aralıklarla çalışan kombi;
- Donma, nem ve dış etkenlere açık kurulum yeri;
- Yıllarca bakım yapılmaması.

## Yaşlanan kombide görülen belirtiler

- Aynı parçanın tekrar tekrar arızalanması;
- Ana eşanjörde kaçak veya ileri derecede korozyon;
- Parçaların bulunmasının zorlaşması;
- Isıtma ve sıcak suda performans kaybı;
- Doğal gaz tüketiminin, evin koşulları değişmediği halde artması.

## Onarım mı, yenileme mi?

Kombinin yaşı tek başına yenileme nedeni değildir. İyi bakılmış eski bir kombi, bakımsız yeni bir kombiden daha sorunsuz çalışabilir. Karar verirken:

1. Arızalanan parçanın kombinin ana gövdesi mi, değiştirilebilir bir parça mı olduğu,
2. Son yıllardaki arıza sıklığı,
3. Parça bulunabilirliği,
4. Güvenlik durumu

birlikte değerlendirilmelidir. Teknisyenden bu dört konuda açık bilgi istemek, doğru kararı kolaylaştırır.`,
  }),

  Q('servis', 'ikinci-el-kombi-alinir-mi', 'İkinci el kombi alınır mı?', {
    lead: 'Önerilmez; alınacaksa yaşı, bakım geçmişi, gaz tipi ve parça bulunabilirliği önceden kontrol edilmelidir. Sökülüp yeniden takılan kombi, kurulumu ve gaz açma işlemi kurallara uygun yapılmadan kullanılamaz.',
    desc: 'İkinci el kombi almak mantıklı mı? Riskler, satın almadan önce kontrol edilecekler, gaz tipi ve baca uyumu, kurulum ve gaz açma süreci.',
    parts: ['ana-esanjor', 'plakali-esanjor', 'gaz-valfi'],
    related: ['kombi-soru-cevap/tasinirken-kombi-yeni-eve-goturulebilir-mi', 'teknik-sozluk/gaz-tipi-ve-lpg-donusumu', 'kombi-nasil-calisir/konvansiyonel-ve-yogusmali-kombi-farklari'],
    body: `## Riskler

- **Bilinmeyen geçmiş:** Kombinin kaç yıl, hangi tesisatta ve nasıl çalıştığı bilinmez. Çamurlu bir tesisatta yıllarca çalışmış kombinin eşanjörü içten tıkanmış olabilir.
- **Gizli hasar:** Donmuş, düşmüş veya su almış kombilerde hasar dışarıdan görünmeyebilir.
- **Garanti:** Garanti süresi bitmiş olabilir; devam ediyorsa da kurulum şartlarına bağlıdır.
- **Parça:** Eski modellerin parçası bulunamayabilir.
- **Uyum:** Kombinin gaz tipi, baca sistemi ve kapasitesi yeni eve uymayabilir.

## Almadan önce kontrol edilecekler

1. **Marka, model ve üretim yılı:** Etiketten okunur. Modelin parçasının hâlâ bulunup bulunmadığını araştırın.
2. **Gaz tipi:** Doğal gaz mı, LPG mi? Dönüşüm her model için mümkün değildir.
3. **Baca tipi:** Hermetik mi, bacalı mı, yoğuşmalı mı? Yeni evdeki baca koşullarına uygun olmalıdır.
4. **Görünüş:** Kasa, bağlantı ağızları, eşanjör ve alt kısımda pas, kireç ve su izi var mı?
5. **Bakım kayıtları** ve kullanım kılavuzu var mı?

Satın almadan önce kombiyi bir teknisyene göstermek, gizli sorunları ortaya çıkarabilir.

## Kurulum

İkinci el veya yeni, her kombinin kurulumu dağıtım şirketinin kurallarına göre **sertifikalı firma** tarafından yapılır ve gaz açma işlemi tamamlanmadan kombi kullanılmaz. Biz kombi kurulumu ve gaz açma işi yapmıyoruz; mevcut kombilerin bakımı ve onarımıyla ilgileniyoruz.`,
  }),

  Q('servis', 'kombi-bakimini-kiraci-mi-ev-sahibi-mi-yaptirir', 'Kombi bakımını kiracı mı, ev sahibi mi yaptırır?', {
    lead: 'Genel uygulamada olağan kullanımdan doğan periyodik bakım ve küçük giderler kiracıya; kullanımdan kaynaklanmayan büyük arızalar ve cihazın yenilenmesi ev sahibine düşer. Kira sözleşmesi ve somut durum belirleyicidir.',
    desc: 'Kiralık evde kombi bakımı ve arıza masrafı kime aittir? Kiracı ile ev sahibi arasındaki genel ilke, belgeler, bildirim ve anlaşmazlıkta yapılacaklar.',
    related: ['kombi-bakimi/bakimin-onemi', 'kombi-kullanimi/kombi-bakimi-ne-zaman-yapilir', 'kombi-bakimi/kombi-bakimi-nasil-yapilir'],
    body: `## Genel ilke

Türk Borçlar Kanunu'ndaki kiralama hükümlerine göre genel çerçeve şöyledir:

- **Ev sahibi**, kiralananı sözleşmede amaçlanan kullanıma elverişli halde teslim etmek ve bu durumda tutmakla yükümlüdür.
- **Kiracı**, kiralananın olağan kullanımı için gerekli temizlik ve bakım giderlerini öder ve kiralananı özenle kullanır.

Bu ilkeye göre uygulamada çoğu zaman:

| Konu | Genellikle |
|---|---|
| Yıllık periyodik bakım | Kiracı |
| Basınç ayarı, petek havası alma gibi kullanım işleri | Kiracı |
| Kullanım hatasından doğan arıza | Kiracı |
| Yıpranma ve yaşa bağlı büyük arıza | Ev sahibi |
| Kombinin yenilenmesi | Ev sahibi |

Kira sözleşmesinde farklı bir düzenleme olabilir. Her olay kendi koşullarına göre değerlendirilir. **Bu sayfa hukuki danışmanlık değildir.**

## Pratik öneriler

1. **Taşınırken** kombinin çalıştığını, basıncını ve görünür durumunu fotoğraflayın.
2. Bakım ve onarımların **fiş, fatura ve servis formlarını** saklayın.
3. Büyük bir arızada, onarım yaptırmadan önce ev sahibini **yazılı olarak** bilgilendirin.
4. Servisten arızanın nedenini açıklayan bir not isteyin; kullanım hatası mı, yıpranma mı olduğu konusunda yardımcı olur.

Anlaşmazlık durumunda bir hukukçuya veya ilgili kurumlara başvurmak gerekir.`,
  }),

  Q('servis', 'kombiye-voltaj-regulatoru-gerekir-mi', 'Kombiye voltaj regülatörü gerekir mi?', {
    lead: 'Çoğu evde gerekmez. Elektriğin sık dalgalandığı, gerilimin düşük veya yüksek seyrettiği ya da kartın tekrar tekrar arızalandığı yerlerde, kombiyle uyumlu bir regülatör veya aşırı gerilim koruyucu düşünülebilir.',
    desc: 'Kombi için voltaj regülatörü veya akım korumalı priz şart mı? Gerilim dalgalanması, kart arızaları, topraklama, faz-nötr yönü ve doğru koruma seçimi.',
    parts: ['elektronik-ana-kart', 'sigorta'],
    faults: ['kombi-sigorta-attiriyor', 'kombi-elektrik-almiyor'],
    related: ['teknik-sozluk/topraklama', 'teknik-sozluk/faz-notr-yonu', 'teknik-sozluk/kacak-akim-rolesi'],
    body: `## Kombi elektriğe ne kadar hassas?

Kombinin elektronik kartı, kılavuzda yazan gerilim aralığında sorunsuz çalışacak şekilde tasarlanır. Sorun genellikle şu durumlarda çıkar:

- **Sürekli düşük gerilim:** Fan ve pompa zorlanır, ateşleme zayıflar.
- **Ani yükselmeler:** Yıldırım düşmesi, şebeke arızası veya büyük bir cihazın devreye girmesi karta zarar verebilir.
- **Sık kesilip gelen elektrik:** Kart her seferinde yeniden başlar.

## Önce bunlara bakın

Kart arızalarının bir kısmı gerilim değil, **tesisat** kaynaklıdır:

1. **Topraklama:** Kombinin prizinde topraklama olmalıdır. Topraklaması zayıf tesisatta hem arıza hem alev algılama sorunu görülür.
2. **Faz-nötr yönü:** Bazı kombiler fişin ters takılmasından etkilenir.
3. **Kaçak akım rölesi:** Can güvenliği için gereklidir.

Bu kontroller ve gerilim ölçümü bir elektrikçi tarafından yapılmalıdır.

## Koruma seçenekleri

- **Aşırı gerilim koruyucu:** Panoya takılan koruma cihazı ani yükselmelere karşı bütün evi korur.
- **Gerilim koruyuculu priz:** Gerilim belirli sınırların dışına çıkınca kombinin elektriğini keser, düzelince geri verir.
- **Voltaj regülatörü:** Gerilimi sabitler. Kombiyle kullanılacaksa **tam sinüs** çıkış vermeli ve kombinin gücüne uygun seçilmelidir.

## Ne zaman düşünülmeli?

- Kombi kartı kısa sürede birden fazla arızalandıysa;
- Bölgede elektrik sık dalgalanıyorsa;
- Ölçümde gerilim sürekli sınırların dışında çıkıyorsa.`,
  }),

  Q('servis', 'kombi-icin-ups-veya-jenerator-kullanilir-mi', 'Kombi için UPS veya jeneratör kullanılır mı?', {
    lead: 'Kullanılabilir, ancak çıkışı tam sinüs olan, yeterli güçte ve doğru topraklanmış bir kaynak gerekir. Modifiye sinüs veren cihazlar kombinin ateşleme ve alev algılama sistemini bozabilir.',
    desc: 'Elektrik kesintisinde kombiyi UPS, invertör veya jeneratörle çalıştırmak mümkün mü? Tam sinüs çıkış, güç hesabı, topraklama ve jeneratör güvenliği.',
    parts: ['elektronik-ana-kart', 'alev-algilama-sistemi', 'iyonizasyon-elektrodu'],
    faults: ['kombi-alev-algilamiyor'],
    related: ['teknik-sozluk/faz-notr-yonu', 'teknik-sozluk/topraklama', 'kombi-soru-cevap/elektrik-kesilince-kombi-ne-olur', 'kombi-soru-cevap/kombi-ne-kadar-elektrik-harcar'],
    body: `## Kombi neden seçicidir?

Kombilerin çoğu alevi, alevin içinden geçen çok küçük bir elektrik akımıyla algılar. Bu sistem, düzgün bir sinüs dalgasına, doğru faz-nötr yönüne ve iyi bir topraklamaya ihtiyaç duyar. Bu koşullar sağlanmazsa:

- Kombi ateşler ama alevi göremez ve kapanır;
- Kart hata verir veya hiç çalışmaz;
- Elektronik zarar görebilir.

## UPS veya invertör seçerken

1. **Tam sinüs çıkış:** “Modifiye sinüs” veya “kare dalga” çıkışlı cihazlar uygun değildir.
2. **Güç:** Kombinin elektrik gücünün birkaç katı kapasite seçilir. Kombinin gücü etiketinde yazar.
3. **Akü süresi:** Kombiyi kaç saat çalıştırmak istediğinize göre akü kapasitesi seçilir.
4. **Nötr ve toprak:** Bazı cihazların çıkışında nötr ile toprak arasında bağlantı yoktur; bu durumda alev algılama sorun yaşayabilir. Cihaz kombiyle kullanıma uygun mu, üreticisine sorun.

## Jeneratör kullanılacaksa

- İnvertörlü, gerilimi ve frekansı kararlı jeneratörler tercih edilmelidir.
- Jeneratör topraklanmalıdır.
- **Jeneratör asla kapalı alanda, balkonda veya pencere önünde çalıştırılmamalıdır.** Egzozundaki karbon monoksit ölümcül olabilir.

## Bağlantı

Kombi, UPS veya jeneratöre fişi üzerinden bağlanır. Ev elektrik tesisatına jeneratör bağlantısı ise bir elektrikçi tarafından, şebekeye geri besleme yapmayacak şekilde kurulmalıdır.`,
    safety: true,
  }),

  Q('servis', 'kombi-bakimi-ile-petek-temizligi-ayni-mi', 'Kombi bakımı ile petek temizliği aynı şey mi?', {
    lead: 'Hayır. Kombi bakımı cihazın kendisini kapsar: yanma, güvenlik, su ve hava tarafındaki parçalar. Petek temizliği ise peteklerde ve borularda biriken çamurun tesisattan atılmasıdır. İkisi farklı ihtiyaçlara cevap verir.',
    desc: 'Kombi bakımı yaptırınca petekler de temizlenir mi? Bakım ile petek temizliğinin kapsamı, hangisinin ne zaman gerektiği ve birlikte yapılması.',
    parts: ['ana-esanjor', 'tesisat-filtresi', 'bruler'],
    related: ['kombi-bakimi/kombi-bakimi-nasil-yapilir', 'petek-ve-kalorifer-tesisati/petek-temizligi-nedir', 'petek-ve-kalorifer-tesisati/petek-temizligi-ne-zaman-gerekir', 'kombi-bakimi/kombi-ic-temizligi-ve-revizyon-farki'],
    body: `## Kombi bakımı neyi kapsar?

Kombi bakımı **cihazın** güvenli ve verimli çalışmasına yöneliktir. Genellikle:

- Brülör, yanma odası ve elektrotların kontrolü ve temizliği;
- Baca bağlantısı ve yanma değerlerinin kontrolü;
- Gaz bağlantısında sızdırmazlık kontrolü;
- Genleşme tankı ön basıncı, emniyet ventili ve basınç kontrolü;
- Pompa, fan ve sensörlerin çalışma kontrolü;
- Varsa kombinin filtrelerinin ve yoğuşmalı kombide sifonun temizliği.

## Petek temizliği neyi kapsar?

Petek temizliği **tesisatın** içine yöneliktir. Peteklerde ve borularda biriken çamur, pas ve tortu; banyodaki petekten tesisata bağlanan makineyle dışarı atılır. Petekler sökülmez; vanaları sırayla açılıp kapatılarak basınçlı hava ve suyla yıkanır. İlaç kullanılmaz. Sonunda tesisat temiz suyla doldurulur ve havası alınır.

## Hangisi ne zaman?

| Belirti | Öncelik |
|---|---|
| Kombinin yıllık kontrolü gelmiş | Kombi bakımı |
| Peteklerin alt kısmı soğuk, ısınma eşit değil | Petek temizliği değerlendirilir |
| Hava alırken siyah, çamurlu su geliyor | Petek temizliği değerlendirilir |
| Ateşleme sorunları, kurum, verim düşüklüğü | Kombi bakımı |

## Birlikte yapılması

Çamurlu bir tesisat, bakımı yeni yapılmış kombinin pompasını, eşanjörünü ve üç yollu vanasını da yıpratır. Bu yüzden tesisat kirliyse iki işin aynı dönemde yapılması mantıklıdır. Hangi işin gerektiği ve ücreti, cihaz ve tesisat görüldükten sonra, işlemden önce bildirilir.`,
  }),

  // ---------------------------------------------------------------- Kurulum, taşıma ve yenileme
  Q('kurulum', 'tasinirken-kombi-yeni-eve-goturulebilir-mi', 'Taşınırken kombi yeni eve götürülebilir mi?', {
    lead: 'Kombi size aitse götürülebilir; ancak sökümü ve yeni evde kurulumu gaz dağıtım şirketinin kurallarına göre sertifikalı firma tarafından yapılmalı, gaz açma işlemi tamamlanmadan kullanılmamalıdır.',
    desc: 'Ev değiştirirken kombiyi sökmek ve yeni eve götürmek mümkün mü? Mülkiyet, söküm, taşıma, yeni evde baca ve kapasite uyumu ve kurulum süreci.',
    parts: ['baca-sistemi', 'gaz-dagitim-sistemi'],
    related: ['kombi-soru-cevap/ikinci-el-kombi-alinir-mi', 'kombi-soru-cevap/kombi-degisiminde-dogal-gaz-projesi-gerekir-mi', 'teknik-sozluk/hermetik-kombi'],
    body: `## Önce: Kombi kime ait?

Kiracıysanız kombinin size mi ev sahibine mi ait olduğunu netleştirin. Eve ait bir kombiyi sökmek, sözleşme ve mülkiyet sorunlarına yol açar.

## Yeni eve uyacak mı?

- **Baca:** Hermetik kombi duvardan çıkan bir bacaya, bacalı kombi uygun bir bina bacasına ihtiyaç duyar. Yoğuşmalı kombinin bacası ve kondens gideri ayrıca planlanır.
- **Kapasite:** Kombinin gücü yeni evin ısı ihtiyacına uygun olmalıdır.
- **Gaz tipi:** Doğal gaz ve LPG için kombi ayarları farklıdır.
- **Bağlantılar:** Kombinin bağlantı ölçüleri yeni evin tesisatına uymayabilir.
- **Yaş:** Çok eski bir kombiyi taşımak yerine yeni evde yenileme yapmak daha mantıklı olabilir.

## Söküm ve taşıma

- Gaz vanası kapatılır, gaz hattının ucu kurallara uygun şekilde kapatılır.
- Kombinin suyu boşaltılır; özellikle kışın içinde su kalırsa donabilir.
- Bağlantı ağızları tıkanır, kombi **dik** ve darbe almayacak şekilde taşınır.

## Yeni evde kurulum

Kombinin yeni evde kurulumu, dağıtım şirketinin kurallarına göre **sertifikalı firma** tarafından yapılır. Gerekli başvuru ve kontrollerden sonra gaz açılır. Biz kombi sökümü, kurulumu ve gaz açma işi yapmıyoruz; kurulmuş kombilerin bakımı ve onarımıyla ilgileniyoruz.`,
  }),

  Q('kurulum', 'kombi-degisiminde-dogal-gaz-projesi-gerekir-mi', 'Kombi değişiminde doğal gaz projesi gerekir mi?', {
    lead: 'Kombi değişimi gaz tesisatını ilgilendirdiği için dağıtım şirketine bildirilen ve kontrol edilen bir süreçtir. İşlem, dağıtım şirketinin yetki verdiği sertifikalı firmalar üzerinden yürütülür; ayrıntılar şirketin güncel kurallarına bağlıdır.',
    desc: 'Eski kombi yenisiyle değiştirilirken proje, başvuru ve gaz açma gerekir mi? Süreç kimler tarafından yürütülür, kullanıcı neye dikkat etmeli ve onarımla farkı.',
    parts: ['gaz-dagitim-sistemi', 'baca-sistemi'],
    related: ['teknik-sozluk/sizdirmazlik-testi', 'teknik-sozluk/gaz-tipi-ve-lpg-donusumu', 'kombi-soru-cevap/tasinirken-kombi-yeni-eve-goturulebilir-mi'],
    body: `## Neden bir süreç var?

Kombi, doğal gaz iç tesisatına bağlı bir cihazdır. Cihazın değişmesi; baca düzeninin, cihaz kapasitesinin ve gaz bağlantısının yeniden kontrol edilmesini gerektirir. Bu yüzden kombi değişimi, kullanıcının veya herhangi bir ustanın kendi başına yapabileceği bir iş değildir.

## Süreç genel olarak nasıl işler?

1. Dağıtım şirketinin sertifika verdiği bir firma ile görüşülür.
2. Firma, değişikliğin türüne göre gerekli proje veya tadilat başvurusunu hazırlar.
3. Kurulumdan sonra sızdırmazlık ve baca kontrolleri yapılır.
4. Dağıtım şirketinin kontrolü ve onayıyla gaz açılır.

Aynı tip ve yerde yapılan değişimle; cihaz tipinin, kapasitenin veya yerinin değiştiği durumlar farklı işlemlere tabi olabilir. Güncel kuralları dağıtım şirketinden veya sertifikalı firmadan öğrenin.

## Kullanıcının dikkat edeceği noktalar

- İşi yapan firmanın sertifikasının geçerli olduğunu kontrol edin.
- Proje, kontrol ve gaz açma belgelerinin bir kopyasını saklayın.
- Yeni kombinin garanti şartlarında kurulum ve ilk çalıştırma koşullarını okuyun.

## Onarım ve bakım ayrıdır

Mevcut kombinin arıza onarımı, parça değişimi ve periyodik bakımı proje gerektirmez. Biz bu kapsamda çalışıyoruz; kombi montajı, proje ve gaz açma işlemleri yapmıyoruz.`,
  }),

  Q('kurulum', 'yogusmali-kombiye-eski-baca-kullanilir-mi', 'Yoğuşmalı kombiye eski baca kullanılır mı?', {
    lead: 'Genellikle hayır. Yoğuşmalı kombinin atık gazı serin ve nemlidir; asidik yoğuşma suyuna dayanıklı ve kombinin kendi baca sistemine uygun bir baca gerekir. Klasik kombinin bacası olduğu gibi kullanılamaz.',
    desc: 'Klasik kombiden yoğuşmalıya geçerken eski baca kullanılabilir mi? Yoğuşma suyu, baca malzemesi, eğim, bina bacası ve dikkat edilmesi gerekenler.',
    parts: ['baca-sistemi', 'kondens-sifonu', 'yogusma-gideri'],
    related: ['kombi-nasil-calisir/kombinin-baca-ve-atik-gaz-sistemi', 'teknik-sozluk/kondens-suyu', 'kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'teknik-sozluk/bacali-kombi'],
    body: `## Fark nereden geliyor?

Klasik kombilerde atık gaz sıcak çıkar ve bacada yoğuşma olmaz. Yoğuşmalı kombilerde ise atık gaz serinler; bacanın içinde de su buharı yoğuşur. Bu su hafif **asidiktir**.

## Eski baca neden uygun değildir?

- **Malzeme:** Klasik kombilerin bacaları bu asidik suya dayanıklı olmayabilir; zamanla aşınır ve delinebilir.
- **Eğim:** Yoğuşmalı kombi bacası, içindeki suyun **kombiye geri dönmesi** için kombiye doğru eğimli kurulur. Su, kombinin içindeki sifon üzerinden gidere akar. Klasik bacalar genellikle dışarıya doğru eğimlidir.
- **Sızdırmazlık:** Yoğuşmalı kombi bacası, contalı ve tam sızdırmaz bağlantılar ister.
- **Uzunluk ve çap:** Her kombinin kılavuzunda izin verilen baca uzunluğu ve dirsek sayısı yazar.

## Bina bacası kullanılıyorsa

Eski binalarda bacalı kombiler ortak bina bacasına bağlıdır. Yoğuşmalı kombiye geçerken bu bacanın kullanılıp kullanılamayacağı, bacanın durumuna ve dağıtım şirketinin kurallarına göre belirlenir. Çoğu zaman özel bir baca sistemi veya hermetik bağlantı gerekir.

## Kondens gideri

Yoğuşmalı kombinin ürettiği su, bir gider hattıyla kanalizasyona bağlanır. Bu hat da kurulumda planlanır ve donmaya karşı korunur.

Baca ve kurulum işleri dağıtım şirketinin sertifika verdiği firmalar tarafından yapılır.`,
  }),

  Q('kurulum', 'yogusmali-kombiye-gecince-petekler-degismeli-mi', 'Yoğuşmalı kombiye geçince petekler değişmeli mi?', {
    lead: 'Çoğu zaman gerekmez. Mevcut petekler yoğuşmalı kombiyle çalışır. Ancak tesisat kirliyse önce temizlenmesi, peteklerin daha düşük sıcaklıkta evi ısıtmaya yetip yetmediğinin değerlendirilmesi gerekir.',
    desc: 'Klasik kombiden yoğuşmalıya geçerken petekleri değiştirmek gerekir mi? Düşük sıcaklıkta ısıtma, petek boyutu, tesisat temizliği ve filtre.',
    parts: ['tesisat-filtresi', 'ana-esanjor'],
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir', 'teknik-sozluk/delta-t', 'teknik-sozluk/panel-radyator-tipleri'],
    body: `## Yoğuşmalı kombi neden düşük sıcaklık sever?

Yoğuşmalı kombi, peteklerden dönen su yeterince serin olduğunda atık gazdaki su buharını yoğuşturur ve bu sayede ek ısı kazanır. Dönüş suyu sıcak kalırsa kombi çalışır ama yoğuşma azalır.

## Mevcut petekler yeterli mi?

- Petekler **büyük** veya ev **yalıtımlıysa**, daha düşük petek sıcaklığıyla ev rahatça ısınır. Bu durumda petek değişimi gerekmez.
- Petekler **küçük** ve ev çok ısı kaybediyorsa kombi yüksek sıcaklıkta çalışmak zorunda kalır. Kombi yine çalışır ama verim avantajı azalır.

Bu değerlendirme için önce kombi yüksek sıcaklıkta çalıştırılıp zamanla düşürülerek evin hangi sıcaklıkta rahatça ısındığı gözlenebilir.

## Tesisat temizliği daha önemli

Yeni kombilerin eşanjörleri dar kanallıdır ve **çamura karşı hassastır**. Eski tesisattan gelen çamur ve pas, yeni kombinin eşanjörünü ve pompasını kısa sürede yıpratabilir. Bu yüzden:

1. Kombi değişiminden önce tesisatın durumuna bakılması,
2. Kirliyse temizlenmesi,
3. Manyetik bir **tesisat filtresi** takılması,
4. Gerekirse inhibitör eklenmesi

birçok üreticinin de önerdiği adımlardır.

## Dökme ve eski petekler

Eski dilimli petekler de yoğuşmalı kombiyle kullanılabilir. Ancak içlerinde çok tortu birikmişse temizlik daha zor olabilir; peteklerin durumu tek tek değerlendirilir.`,
  }),

  Q('kurulum', 'kombinin-bacasindan-su-damlamasi-normal-mi', 'Kombinin bacasından su damlaması normal mi?', {
    lead: 'Yoğuşmalı kombilerde baca ucundan az miktarda su damlaması, özellikle soğuk havada normal olabilir. Bacanın içinden kombiye çok su gelmesi, kasanın içine su sızması veya klasik kombide damlama ise kontrol gerektirir.',
    desc: 'Kombi bacasından veya baca bağlantısından su damlıyor: yoğuşmalı kombide normal mi, klasik kombide neden olur, yağmur suyu ve baca eğimi sorunları.',
    parts: ['baca-sistemi', 'kondens-sifonu', 'yogusma-gideri'],
    faults: ['kombi-su-akitiyor'],
    related: ['kombi-soru-cevap/kombi-bacasindan-beyaz-duman-cikmasi-normal-mi', 'kombi-soru-cevap/kar-ve-buz-kombi-bacasini-kapatir-mi', 'teknik-sozluk/kondens-suyu'],
    body: `## Yoğuşmalı kombide

Yoğuşmalı kombinin atık gazı nemlidir ve bacanın içinde yoğuşur. Baca kombiye doğru eğimli kurulduğu için bu suyun çoğu kombiye döner ve sifon üzerinden gidere akar.

- **Baca ucundan birkaç damla** su gelmesi, özellikle soğuk ve nemli havalarda normal olabilir.
- **Sürekli ve fazla damlama**, bacanın eğiminin ters olduğunu gösterebilir.
- **Kondens giderinden** su gelmiyorsa ve kombi duruyorsa gider veya sifon tıkanmış olabilir.

## Klasik kombide

Klasik kombilerde atık gaz sıcak olduğu için bacada su oluşması beklenmez. Damlama varsa:

- **Yağmur suyu** baca ucundan içeri giriyor olabilir.
- Kombi çok kısa aralıklarla ve düşük sıcaklıkta çalışıyorsa bacada yoğuşma olabilir; bu durum zamanla korozyona yol açar.
- Baca bağlantılarında açılma veya hasar olabilir.

## Hemen kontrol gerektiren durumlar

- Su **kombinin içine**, elektronik kartın veya fanın üzerine damlıyorsa kombiyi kapatın ve elektriğini kesin.
- Baca bağlantısından su ile birlikte **koku** veya is geliyorsa.
- Bacanın çevresindeki duvarda ıslaklık, lekelenme veya boya kabarması varsa.

## Kışın buz

Yoğuşmalı kombilerin baca ucunda damlayan su soğukta donarak buz sarkıtı oluşturabilir. Buz baca ucunu kapatırsa kombi durabilir.`,
  }),

  Q('kurulum', 'kombi-kapali-balkonda-olabilir-mi', 'Kombi kapalı balkonda olabilir mi?', {
    lead: 'Olabilir; ancak balkonun hacmi, havalandırması ve kombinin tipi dağıtım şirketinin kurallarına uygun olmalıdır. Kış soğuğunda donma riski ve balkonun sonradan camla kapatılması ayrıca önemlidir.',
    desc: 'Kombi kapalı balkonda veya cam balkonda kullanılabilir mi? Hermetik ve bacalı kombi farkı, balkonun sonradan kapatılması, baca ucu ve donma riski.',
    parts: ['baca-sistemi', 'kondens-sifonu'],
    related: ['kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur', 'teknik-sozluk/hermetik-kombi', 'teknik-sozluk/bacali-kombi', 'teknik-sozluk/kombi-dolabi'],
    body: `## Kombi tipine göre

- **Hermetik ve yoğuşmalı kombiler:** Yanma havasını dışarıdan alır, atık gazı dışarı atar. Bacası balkonun dışına, açık havaya çıkıyorsa kapalı balkonda kullanılabilir.
- **Bacalı kombiler:** Yanma havasını bulunduğu ortamdan alır. Bulunduğu yerin hacmi ve havalandırma açıklıkları kurallara uygun olmalıdır. Kapalı ve küçük bir balkonda risklidir.

Ayrıntılı koşulları dağıtım şirketinin teknik kuralları belirler.

## Balkon sonradan camla kapatıldıysa

Bu, en sık gözden kaçan güvenlik sorunlarından biridir:

- Kombi açık balkona kurulmuşken balkon sonradan camla kapatılırsa, **baca ucu kapalı alanın içinde kalabilir**. Atık gaz balkona, oradan da eve dolabilir.
- Bacalı kombide balkon kapatılınca yanma havası azalır.

Balkonunuz kombi kurulduktan sonra kapatıldıysa, baca ucunun açık havaya çıkıp çıkmadığını kontrol ettirin. Gerekiyorsa baca uzatması kurallara uygun şekilde yapılmalıdır.

## Donma riski

Kapalı balkon, ev içinden çok daha soğuktur:

- Kombinin donma koruması çalışabilmesi için **elektrik ve gaz açık** olmalıdır.
- Kombinin altındaki açıkta kalan borular yalıtılmalıdır.
- Yoğuşmalı kombilerde kondens gider hattının donmaması için güzergâhına dikkat edilmelidir.

## Diğer etkenler

Doğrudan güneş, yağmur ve toz kombinin kasasını ve elektronik kısmını yıpratabilir. Kombinin üzerine yağmur gelmediğinden ve çevresinin havadar olduğundan emin olun.`,
    safety: true,
  }),

  Q('kurulum', 'kombi-banyoya-veya-yatak-odasina-konur-mu', 'Kombi banyoya veya yatak odasına konur mu?', {
    lead: 'Bacalı (ortam havasını kullanan) kombiler banyo, yatak odası ve tuvalet gibi yerlere konulamaz. Hermetik kombiler için kurallar daha esnektir; yine de yerleşim dağıtım şirketinin teknik kurallarına uygun olmalıdır.',
    desc: 'Kombi banyoya, yatak odasına veya mutfağa kurulabilir mi? Bacalı ve hermetik kombi farkı, güvenlik gerekçeleri, nem ve su sıçraması.',
    parts: ['baca-sistemi'],
    related: ['teknik-sozluk/bacali-kombi', 'teknik-sozluk/hermetik-kombi', 'teknik-sozluk/karbonmonoksit', 'kombi-soru-cevap/kombi-kapali-balkonda-olabilir-mi'],
    body: `## Neden kısıtlama var?

Bacalı kombiler yanma için ortamdaki havayı kullanır. Bacada bir sorun olduğunda atık gaz doğrudan bulunduğu odaya yayılabilir. İnsanların uzun süre kaldığı, kapıları kapalı tutulan ve uyunan odalarda bu durum **karbon monoksit zehirlenmesi** riski demektir. Bu yüzden bacalı cihazlar banyo, yatak odası ve tuvalete konulmaz.

## Hermetik kombilerde

Hermetik kombilerin yanma odası ortamdan kapalıdır; havayı dışarıdan alır, atık gazı dışarı atar. Bu nedenle daha çok yere kurulabilir. Yine de:

- **Banyoda** küvet ve duşa yakın, su sıçrayan bölgelerde elektrikli cihaz kurulumuna ilişkin kurallar vardır.
- **Yatak odasında** kurulum, dağıtım şirketinin kurallarına ve cihazın tipine göre değerlendirilir.

Ayrıntılı koşullar için dağıtım şirketinin teknik kurallarına uygun çalışan sertifikalı firmaya danışılmalıdır.

## Kullanıcı açısından dikkat edilecekler

- **Nem:** Banyodaki yoğun buhar kombinin elektronik kısmını zamanla etkileyebilir; ortam iyi havalandırılmalıdır.
- **Ses:** Yatak odasındaki kombinin pompa ve ateşleme sesleri uykuyu bölebilir.
- **Erişim:** Kombi, bakım ve acil durumda kolayca ulaşılabilecek bir yerde olmalıdır.
- **CO dedektörü:** Kombinin bulunduğu yer ne olursa olsun evde karbon monoksit dedektörü kullanılması önerilir.`,
    safety: true,
  }),
];
