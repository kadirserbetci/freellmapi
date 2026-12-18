# Görsel kaynakları ve lisans kaydı

Sitede kullanılan her fotoğrafın kaynağı, yazarı ve lisansı bu dosyada tutulur. Aynı bilgi sitede **/gorsel-kaynaklari/** sayfasında yayımlanır (CC BY ve CC BY-SA lisanslarının atıf koşulu).

## Seçim ilkeleri

1. **İşletmenin kendi fotoğrafları** (`saha-*`): Mevcut kombi724ankara.com sitesinde yayımlanan, işletmeye ait saha fotoğrafları. Kullanım hakkı işletmededir.
2. **Creative Commons fotoğraflar:** Openverse API üzerinden Flickr ve Wikimedia Commons’ta arandı. Yalnızca ticari kullanıma ve uyarlamaya izin veren lisanslar alındı: **CC0, Kamu malı, CC BY, CC BY-SA**. NC (ticari olmayan) ve ND (türetme yasak) lisanslı görseller elendi.
3. **Rakip ve üretici sitelerinin fotoğrafları kullanılmadı.** Bu görseller telif ve marka hakkıyla korunur; izinsiz kopyalanmaları hem hukuki risk hem de proje kuralları gereği kabul edilmedi.
4. Üretici logosu belirgin olan fotoğraflar ya elendi ya da logo küçük ve rötuşla kaldırılabiliyorsa kaldırıldı (değişiklik aşağıda belirtilmiştir). Sitede üretici logosu, sertifikası veya “yetkili servis” ifadesi yer almaz.
5. Fotoğraflarda görünen kişiler, Flickr’da yayımlayan kaynakların (çoğunlukla Heatable ve CORGI HomePlan) tanıtım çekimlerindeki kişilerdir; sitede bu kişiler işletmenin çalışanı olarak **tanıtılmaz**. Alt metinler ve görsel açıklamaları yalnızca konuyu anlatır.
6. Teknik şemalar (kombi kesiti, parça vurguları, basınç göstergesi vb.) bu proje için **özgün olarak SVG** çizildi; telif sorunu yoktur.

## İşletmenin kendi fotoğrafları

| Dosya | Açıklama | Kaynak |
| --- | --- | --- |
| `saha-kontrol` | Kombi kontrolü | Mevcut site (işletmeye ait) |
| `saha-bakim` | Kombi bakımı | Mevcut site (işletmeye ait) |
| `saha-ariza` | Arıza tespiti | Mevcut site (işletmeye ait) |
| `saha-revizyon` | Revizyon çalışması | Mevcut site (işletmeye ait) |
| `saha-petek` | Petek / kalorifer | Mevcut site (işletmeye ait) |

> Not: Bu fotoğrafların düşük çözünürlüklü olması nedeniyle ana görsel olarak lisanslı yüksek çözünürlüklü fotoğraflar tercih edildi. İşletme yeni saha fotoğrafları çektiğinde (yüz ve plaka bulanıklaştırılarak, müşteri izniyle) `src/images-src/` klasörüne eklenip `python3 scripts/images.py` çalıştırılması yeterlidir.

## Creative Commons fotoğraflar (42 adet)

| Dosya | Başlık | Yazar | Lisans | Kaynak | Yapılan değişiklik |
| --- | --- | --- | --- | --- | --- |
| `kombi-teknisyen-ayar` | Male plumber fixing combi boiler | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51634867111) | kırpma, ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kombi-teknisyen-kontrol` | Plumber repairing combi boiler | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51634867156) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kombi-modern-duvar` | Wall hung combi boiler in kitchen | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51634867281) | üretici logosu rötuşla kaldırıldı, ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kombi-yakin-teknisyen` | Plumber installing combi boiler | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51635082813) | üretici logosu rötuşla kaldırıldı, ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kombi-mutfak-genis` | Combi boiler wall mounted in kitchen | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51634824026) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kombi-alt-kontrol` | Plumber installing tankless water heater | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51635717090) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `baca-kontrol` | Vertical boiler flue on external wall | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51634867096) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kondens-borusu-donma` | broken british gas condenser boiler pipe | [fsse8info](https://www.flickr.com/photos/37031529@N00) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/37031529@N00/4269430445) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kondens-borusu` | british gas condenser boiler pipe | [fsse8info](https://www.flickr.com/photos/37031529@N00) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/37031529@N00/4270172518) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kondens-isitici-kablo` | british gas condenser boiler fix | [fsse8info](https://www.flickr.com/photos/37031529@N00) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/37031529@N00/4269426279) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `servis-ziyareti` | Boiler Engineer | [CORGI HomePlan](https://www.flickr.com/photos/151653494@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/151653494@N04/33261653826) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `petek-hava-alma` | Radiator Key Being Used | [CORGI HomePlan](https://www.flickr.com/photos/151653494@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/151653494@N04/33261639596) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `petek-hava-alma-teknisyen` | Radiator Key Being Used | [CORGI HomePlan](https://www.flickr.com/photos/151653494@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/151653494@N04/33302365855) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `petek-teknisyen` | bleeding radiator | [CORGI HomePlan](https://www.flickr.com/photos/151653494@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/151653494@N04/32459484234) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `petek-teknisyen-vana` | Engineer Bleeding Radiator | [CORGI HomePlan](https://www.flickr.com/photos/151653494@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/151653494@N04/33261639976) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `petek-anahtari` | Project 365 #164: 130617 The Magic Key | [comedy_nose](https://www.flickr.com/photos/23408922@N07) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/23408922@N07/35291776045) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `petek-bosaltma` | jason-phillips | [Oregon State University](https://www.flickr.com/photos/33247428@N08) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/33247428@N08/8119605325) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kombi-reset-dugmesi` | Boiler Circle Gauge | [CORGI HomePlan](https://www.flickr.com/photos/151653494@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/151653494@N04/33261634806) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kombi-panel-ekran` | Boiler Reset Button | [CORGI HomePlan](https://www.flickr.com/photos/151653494@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/151653494@N04/32487731703) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `termomanometre` | Pressure Gauge ~ Squared Circle | [Sally E J Hunter](https://www.flickr.com/photos/38891164@N02) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/38891164@N02/4272132711) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `manometre-bar` | Pressure gauge | [zimpenfish](https://www.flickr.com/photos/12708857@N00) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/12708857@N00/490380276) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `termostatik-vana` | Room Thermostat | [www.trek.today](https://www.flickr.com/photos/34107995@N00) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/34107995@N00/1497415968) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `termostatik-vana-hesap` | Thermostats for batteries heating concept | [EU-Ukraine cooperation](https://www.flickr.com/photos/149400054@N04) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/149400054@N04/54436185556) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `akilli-termostat` | 2013-12-28_16-30-04.iPhone.t | [aaronx](https://www.flickr.com/photos/87262707@N00) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/87262707@N00/11653235114) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `termostat-ayari` | Nest smart thermostat switched on | [Heatable](https://www.flickr.com/photos/194279519@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/194279519@N04/51635799354) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kart-tamiri-lehim` | Heat & Pry | [shalf](https://www.flickr.com/photos/99525316@N00) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/99525316@N00/2500468767) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `devre-karti` | Printed circuit board - side B | [JPC24M](https://www.flickr.com/photos/59963594@N02) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/59963594@N02/5854441717) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `devre-karti-yakin` | Printed Circuit Board | [Me in ME](https://www.flickr.com/photos/12357841@N02) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/12357841@N02/39360982490) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `lehim-calismasi` | 170920-N-ZO915-036 | [SurfaceWarriors](https://www.flickr.com/photos/55244200@N05) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/55244200@N05/37101937500) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `sirkulasyon-pompasi` | Circulation-Pump_Heating-System__63377 | [Public Domain Photos](https://www.flickr.com/photos/28958738@N06) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/28958738@N06/6983410825) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `gaz-alevi` | Gas stove flame | [Ervins Strauhmanis](https://www.flickr.com/photos/76523360@N03) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/76523360@N03/13936690129) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `gaz-alevi-koyu` | Metano | [Conanil](https://www.flickr.com/photos/24559254@N00) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/24559254@N00/3394476525) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `gaz-alevi-halka` | Pyro | [AZAdam](https://www.flickr.com/photos/38074672@N00) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/38074672@N00/126758121) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `alev-yakin` | gas burner, 2x | [jlodder](https://www.flickr.com/photos/45040421@N06) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/45040421@N06/45804250535) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `bakir-tesisat` | Pipes | [Beige Alert](https://www.flickr.com/photos/53332339@N00) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/53332339@N00/5334612) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `tesisat-baglantilari` | Hot H2O Exchange | [Editor B](https://www.flickr.com/photos/11018968@N00) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/11018968@N00/4260049767) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `dus-sicak-su` | Shower Water Running Arizona | [Aqua Science Arizona](https://www.flickr.com/photos/188296186@N07) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/188296186@N07/49860561536) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `isinma-maliyeti` | Cost of Heating | [Images_of_Money](https://www.flickr.com/photos/59937401@N07) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/59937401@N07/5857338470) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `donmus-boru` | Frozen Pipe | [Skakerman (Archive)](https://www.flickr.com/photos/27482959@N08) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/27482959@N08/3324523470) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `buzlanmis-tesisat` | Frozen Pipes | [Cha già José](https://www.flickr.com/photos/12448900@N04) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [kaynak](https://www.flickr.com/photos/12448900@N04/2311358162) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `kis-apartman` | Our ghetto | [Anton Novoselov](https://www.flickr.com/photos/45495368@N07) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/45495368@N07/5370150359) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |
| `karli-ev` | our doghouse | [Aiko, Thomas & Juliette+Isaac](https://www.flickr.com/photos/22567737@N04) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [kaynak](https://www.flickr.com/photos/22567737@N04/16526106827) | ölçeklendirme, WebP/AVIF dönüşümü, hafif kontrast |

## İndirilip kullanılmayan adaylar (10)

Bu görseller indirildi ancak kalite, konu uyumu veya üretici logosu nedeniyle sitede kullanılmadı: f042b9, 6161d0, be6745, cecc15, ce3b97, e20835, 82efa5, e487bf, 5b8a39, a88137.

## Elenen adaylar

Openverse’te 730 aday incelendi. Üretici logosunun büyük ve merkezde olduğu, beyaz eşya veya klima içeren, düşük çözünürlüklü, NC/ND lisanslı ya da kişisel veri (ev adresi, plaka) taşıyan görseller elendi.

## Atıf biçimi

Sitede her lisanslı görselin altında kısa bir “Fotoğraf: Yazar · Lisans” notu, tam liste ise `/gorsel-kaynaklari/` sayfasındadır. CC BY-SA lisanslı görsellerde yapılan değişiklikler (kırpma, ölçek, format) aynı lisansla paylaşılır.
