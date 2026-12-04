// İlçe sayfalarındaki semt notları. Her not, o semtteki konut tipine göre kombi servisinde öne çıkan
// konuları anlatır; doğrulanamayan sayı, tarih veya iddia içermez. Mahalle adları src/content/mahalleler.mjs ile tutarlıdır.

export const semtler = {
  kecioren: [
    { ad: 'Osmangazi, Ufuktepe, Bademlik ve Uyanış', metin: 'Servis merkezimiz Osmangazi Mahallesi’ndeki Aşıkpaşa Caddesi’ndedir. Osmangazi ile çevresindeki Ufuktepe, Bademlik ve Uyanış ekibimizin gün içinde en sık bulunduğu mahallelerdir; bu bölgedeki servis kayıtları çoğunlukla daha kolay planlanır.' },
    { ad: 'Etlik', metin: 'Etlik, Keçiören’in en bilinen semtlerindendir ve farklı dönemlerde yapılmış apartmanları bir arada barındırır. Eski binalarda petek temizliği ve vana kontrolleri, kombi bakımıyla birlikte sık istenen işlerdendir.' },
    { ad: 'Kalaba, Aktepe ve Şehit Kubilay', metin: 'Yoğun apartman dokusundaki bireysel kombili dairelerde kış başında basınç kaybı ve ateşleme sorunlarıyla ilgili kayıtlar artar. Sezon öncesi yapılan bakım bu şikâyetlerin önemli bir kısmını önler.' },
    { ad: 'Bağlum ve Ovacık', metin: 'İlçenin kuzeyindeki Bağlum ve Ovacık çevresindeki yeni site tipi konutlarda yoğuşmalı kombiler yaygındır. Bu cihazlarda yoğuşma gideri, sifon ve baca bağlantısı bakımda ayrıca kontrol edilir.' },
  ],
  cankaya: [
    { ad: 'Kızılay ve çevresi', metin: 'Kızılay çevresinde iş yerleriyle konutların iç içe olduğu eski apartmanlar çoğunluktadır. Merkezi sistemden bireysel kombiye geçmiş dairelerde tesisat yaşı nedeniyle petek temizliği ve hava alma işlemleri öne çıkar.' },
    { ad: 'Bahçelievler ve Emek', metin: 'Yenilenen binalarla eski apartmanlar bir aradadır. Yeni binalarda yoğuşmalı kombilerin yıllık bakımı, eski binalarda ise vana ve petek kaynaklı basınç kayıpları sık karşılaşılan konulardır.' },
    { ad: 'Ayrancı, Dikmen ve Balgat', metin: 'Çok katlı apartmanların yoğun olduğu bu semtlerde petekler arasındaki ısınma farkları ve tesisatta biriken hava, bakım sırasında özellikle kontrol edilir. Aşağı Dikmen ve Yukarı Dikmen mahallelerine de servis veriyoruz.' },
    { ad: 'Çayyolu, Ümitköy ve Konutkent', metin: 'Site ve müstakil tipi konutların yaygın olduğu bu bölgede yoğuşmalı ve yüksek kapasiteli kombiler çoğunluktadır. Baca bağlantısı ve yoğuşma giderinin bakımı servis kontrol listemizin önemli parçasıdır.' },
  ],
  yenimahalle: [
    { ad: 'Batıkent', metin: 'Batıkent, kooperatif konutlarıyla planlı biçimde yapılaşmış geniş bir semttir; Kentkoop, Batı Sitesi ve Yenibatı gibi mahallelerden oluşur. Benzer dönemde yapılmış bloklarda kombi revizyonu ve petek temizliği sık talep edilir.' },
    { ad: 'Demetevler ve çevresi', metin: 'Demetevler, Demetgül ve Demetlale çevresinde yoğun apartman dokusu bulunur. Bireysel kombiye sonradan geçilmiş dairelerde tesisat temizliği ve basınç kontrolü önemlidir.' },
    { ad: 'Şentepe ve Karşıyaka', metin: 'Kentsel dönüşümle yenilenen binaların arttığı bu bölgede yeni dairelerdeki yoğuşmalı kombilerin düzenli bakımı, cihaz ömrü ve verim açısından öne çıkar.' },
  ],
  etimesgut: [
    { ad: 'Eryaman', metin: 'Eryaman, toplu konut projeleriyle planlı biçimde gelişmiş büyük bir yerleşim alanıdır. Site tipi binalarda bireysel kombili daireler yaygındır; servis kaydında site ve blok bilgisini yazmanız planlamayı kolaylaştırır.' },
    { ad: 'Elvankent ve Bağlıca', metin: 'Elvan ve Bağlıca çevresinde yeni yapılaşma hızlıdır. Yoğuşmalı kombilerin yıllık bakımı ve kış öncesi basınç kontrolü en sık talep edilen işlerdir.' },
    { ad: 'Göksu ve Etimesgut merkez', metin: 'Farklı dönemlerden kalma binaların bir arada olduğu bu bölgede eski tesisatlarda petek temizliği, yeni binalarda ise düzenli kombi bakımı öne çıkar.' },
  ],
  mamak: [
    { ad: 'Abidinpaşa ve Tuzluçayır', metin: 'Mamak’ın şehir merkezine en yakın ve en yoğun yerleşim alanlarındandır. Eski apartmanlarda tesisat ve petek bakımı, kombi bakımıyla aynı ziyarette planlanabilir.' },
    { ad: 'Kayaş, Cengizhan ve Demirlibahçe', metin: 'Yeni yapılan konutlarla eski binaların bir arada olduğu bu mahallelerde servis talepleri bina yaşına göre yıllık bakım ile petek temizliği arasında dağılır.' },
    { ad: 'Kırsal mahalleler', metin: 'Lalahan, Kutludüğün ve Bayındır gibi kırsal mahallelerde müstakil evler yaygındır. Bu bölgelere servis, merkeze uzaklık nedeniyle önceden randevuyla planlanır.' },
  ],
  sincan: [
    { ad: 'Sincan merkez', metin: 'Fatih, Pınarbaşı ve Atatürk gibi merkez mahallelerde yoğun apartman dokusu bulunur. Kış başında basınç ve ateşleme sorunlarıyla ilgili kayıtlar artar; sezon öncesi bakım önerilir.' },
    { ad: 'Törekent', metin: 'Toplu konut alanlarının bulunduğu Törekent’te site tipi binalarda bireysel kombiler yaygındır. Servis kaydında blok ve daire bilgisini yazmanız ekibin sizi hızlı bulmasını sağlar.' },
    { ad: 'Yenikent ve Temelli', metin: 'İlçe merkezine uzak olan Yenikent ve Temelli semtlerine servis, gün içindeki rota planına göre önceden randevuyla verilir. Kesin saat telefonda netleştirilir.' },
  ],
  altindag: [
    { ad: 'Ulus, Samanpazarı ve Hacı Bayram', metin: 'Ankara’nın tarihî merkezinde eski yapılar ve iş yerleri yoğundur. Dar sokaklar ve park koşulları nedeniyle servis saatini telefonda netleştirmenizi öneririz.' },
    { ad: 'Aydınlıkevler ve Karapürçek', metin: 'Yoğun apartman dokusundaki bu mahallelerde kombi bakımı, petek temizliği ve basınç kontrolleri en sık talep edilen işlerdir.' },
  ],
  pursaklar: [
    { ad: 'Pursaklar merkez', metin: 'Hızla büyüyen ilçede Merkez, Fatih, Yunus Emre ve Tevfik İleri gibi mahallelerde yeni ve eski binalar bir aradadır. Yoğuşmalı kombilerin yıllık bakımı en sık talep edilen hizmettir.' },
    { ad: 'Saray ve Sirkeli', metin: 'Saray Cumhuriyet, Saray Fatih, Saray Gümüşoluk ve Saray Osmangazi ile Sirkeli Yeşilova ve Sirkeli Yeşilyurt mahallelerine de servis veriyoruz; planlama konumunuza göre telefonda netleştirilir.' },
  ],
  golbasi: [
    { ad: 'Gölbaşı merkez', metin: 'Eymir, Bahçelievler, Seğmenler ve Karşıyaka gibi merkez mahallelerde apartman ve site tipi konutlar yaygındır. Kış öncesi bakım ve basınç kontrolü en çok talep edilen işlerdir.' },
    { ad: 'İncek ve Kızılcaşar', metin: 'Site ve villa tipi konutların yaygın olduğu bu bölgede yüksek kapasiteli ve yoğuşmalı kombilerin bakımı ile baca bağlantısı kontrolü öne çıkar.' },
    { ad: 'Karagedik, Oyaca ve Karaali', metin: 'Ana yerleşimden uzak bu semtlere servis, önceden randevuyla ve rota planına göre verilir. Müstakil evlerde kombi ile birlikte tesisat ve petek durumu da kontrol edilir.' },
  ],
};

/** İlçe adının iyelik hâli (Keçiören’in, Çankaya’nın …) */
export const ilceIlgi = {
  kecioren: 'Keçiören’in', cankaya: 'Çankaya’nın', yenimahalle: 'Yenimahalle’nin', mamak: 'Mamak’ın', etimesgut: 'Etimesgut’un',
  sincan: 'Sincan’ın', altindag: 'Altındağ’ın', pursaklar: 'Pursaklar’ın', golbasi: 'Gölbaşı’nın',
};
