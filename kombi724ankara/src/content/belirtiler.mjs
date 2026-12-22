// Ana sayfa: "Kombiniz hangi sorunu yaşıyor?" seçicisi.
// neden: en sık görülen olası nedenler · bak: kapağı açmadan yapılabilecek güvenli kontrol · hizmet: ilgili hizmet
// form: servis kaydındaki "Arıza / Talep Türü" değeri · kb: bilgi merkezindeki arıza sayfası
export const BELIRTILER = [
  {
    ad: 'Kombi çalışmıyor', ikon: 'power', kb: 'kombi-devreye-girmiyor', hizmet: 'kombi-tamirati', form: 'Kombi hiç çalışmıyor / yanmıyor',
    neden: ['Tesisat basıncının düşmesi', 'Oda termostatının ısı istememesi', 'Fan, sensör ya da kontrol kartı arızası'],
    bak: 'Kombi kış konumunda mı, prizde elektrik var mı, oda termostatının pili bitmiş mi?',
    wa: 'Merhaba, kombim çalışmıyor. Servis desteği almak istiyorum.',
  },
  {
    ad: 'Kombi sıcak su vermiyor', ikon: 'tap', kb: 'kombi-sicak-su-vermiyor', hizmet: 'kombi-tamirati', form: 'Musluktan sıcak su gelmiyor',
    neden: ['Su akış sensörünün akışı algılamaması', 'Üç yollu vananın sıcak suya geçmemesi', 'Plakalı eşanjörde kireçlenme'],
    bak: 'Sorun tek muslukta mı, yoksa evdeki bütün musluklarda mı?',
    wa: 'Merhaba, kombim musluklara sıcak su vermiyor. Servis desteği almak istiyorum.',
  },
  {
    ad: 'Petekler ısınmıyor', ikon: 'radiator', kb: 'kombi-petekleri-isitmiyor', hizmet: 'petek-temizligi', form: 'Petekler / radyatörler ısınmıyor',
    neden: ['Pompanın suyu yeterince dolaştıramaması', 'Peteklerde hava ya da tortu birikmesi', 'Üç yollu vananın sıcak su konumunda kalması'],
    bak: 'Petek vanaları açık mı? Üst kısmı soğuk petekte hava birikmiş olabilir.',
    wa: 'Merhaba, kombim çalışıyor ama petekler ısınmıyor. Servis desteği almak istiyorum.',
  },
  {
    ad: 'Kombi su akıtıyor', ikon: 'drop', kb: 'kombi-su-akitiyor', hizmet: 'kombi-tamirati', form: 'Kombi su akıtıyor / su kaçırıyor',
    neden: ['Emniyet ventilinin fazla basıncı boşaltması', 'Yoğuşma giderinin tıkanması', 'Eskiyen conta ya da bağlantı'],
    bak: 'Su elektrikli bölüme yakınsa fişi çekin. Kombinin kapağını açmayın.',
    wa: 'Merhaba, kombimin altından su geliyor. Servis desteği almak istiyorum.',
  },
  {
    ad: 'Kombi basıncı düşüyor', ikon: 'gauge', kb: 'kombi-basinc-dusuruyor', hizmet: 'kombi-ariza-tespiti', form: 'Kombi basıncı düşüyor',
    neden: ['Petek, boru ya da vanada su kaçağı', 'Genleşme tankının hava basıncının azalması', 'Emniyet ventilinin su kaçırması'],
    bak: 'Kombi soğukken gösterge 1 ile 1,5 bar arasında olmalı. Haftada bir su ekliyorsanız kaçak aranmalı.',
    wa: 'Merhaba, kombimin basıncı sürekli düşüyor. Servis desteği almak istiyorum.',
  },
  {
    ad: 'Kombi ses yapıyor', ikon: 'sound', kb: 'kombi-ses-yapiyor', hizmet: 'kombi-bakimi', form: 'Kombi ses yapıyor / gürültülü çalışıyor',
    neden: ['Kaynama sesi: kireç ya da yetersiz su dolaşımı', 'Şırıltı: tesisatta hava', 'Uğultu: fan ya da pompa yatağı'],
    bak: 'Sesin ateşlemede mi, ısıtırken mi geldiğini not edin. Patlama sesi varsa kombiyi kapatıp servis çağırın.',
    wa: 'Merhaba, kombim çalışırken ses yapıyor. Servis desteği almak istiyorum.',
  },
  {
    ad: 'Kombi hata kodu veriyor', ikon: 'code', kb: 'kombi-hata-kodu-veriyor', hizmet: 'kombi-ariza-tespiti', form: 'Kombi ekranında hata / arıza kodu var',
    neden: ['Ateşleme ya da alev algılama sorunu', 'Basınç veya sıcaklık sınırının aşılması', 'Fan, baca, sensör ya da kart arızası'],
    bak: 'Kodu not edin. Kombiyi en fazla bir kez resetleyin; kod geri geliyorsa denemeyi bırakın.',
    wa: 'Merhaba, kombim hata kodu veriyor. Ekrandaki kod: ',
    kod: true,
  },
  {
    ad: 'Kombi sürekli kapanıyor', ikon: 'cycle', kb: 'kombi-surekli-kapaniyor', hizmet: 'kombi-ariza-tespiti', form: 'Kombi kendiliğinden sönüyor / kapanıyor',
    neden: ['Su dolaşımı azalınca aşırı ısınma', 'Baca ya da fan güvenliğinin devreye girmesi', 'Yoğuşma giderinin tıkanması'],
    bak: 'Kapandığı anda ekrandaki kodu ve basınç değerini not edin.',
    wa: 'Merhaba, kombim çalışırken kendiliğinden kapanıyor. Servis desteği almak istiyorum.',
  },
];
