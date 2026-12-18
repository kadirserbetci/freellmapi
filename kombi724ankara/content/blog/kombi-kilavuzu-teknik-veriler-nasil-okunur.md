---
title: Kombi Kılavuzundaki Teknik Veriler Tablosu Nasıl Okunur?
seoTitle: Kombi Teknik Veriler Tablosu Nasıl Okunur? | Kombi 7/24 Ankara
description: Kombi kılavuzundaki kW, ısıl yük, verim, ΔT 25 K sıcak su debisi, gaz tüketimi, mbar, IP sınıfı, baca tipi ve NOx değerleri ne anlama gelir? Satır satır açıklama.
date: 2026-12-03
updated: 2026-12-03
category: teknik-bilgiler
services: kombi-ariza-tespiti, kombi-bakimi
kb: enerji-verimliligi/kombi-kapasitesi-nasil-secilir
related: kombi-model-ve-seri-numarasi-nasil-bulunur, kombi-mi-isi-pompasi-mi, oda-termostati-secim-rehberi
sources: Üretici kullanım ve montaj kılavuzlarındaki teknik veri tabloları (genel yapı)
---

Her kombinin kullanım veya montaj kılavuzunun sonunda bir **teknik veriler** tablosu bulunur. Bu tablo ilk bakışta karmaşık görünür; ama kombinizi tanımak, sıcak su beklentinizi doğru kurmak ve servisle aynı dili konuşmak için çok değerlidir. Aşağıda tablolarda en sık görülen satırları sırayla açıklıyoruz.

## Güç değerleri

**Isıl güç (kW):** Kombinin suya aktarabildiği ısı miktarıdır. Çoğu tabloda **en düşük ve en yüksek** değer olarak verilir, örneğin “5,5 – 24 kW”. En düşük değer, kombinin ısı ihtiyacı azaldığında inebileceği gücü gösterir; düşük olması kısa aralıklarla çalışmayı azaltır.

**Isıl yük (kW):** Kombinin yaktığı gazın enerjisidir. Isıl güç ile ısıl yük arasındaki fark kayıplardır.

**Isıtma ve sıcak su gücü farklı olabilir:** Bazı kombilerde sıcak su için ısıtmadan daha yüksek bir güç kullanılır. Bu, kombinin “24 kW” diye satılmasına rağmen ısıtmada daha düşük bir güçle sınırlandırılabileceği anlamına gelir.

## Verim

Verim genellikle iki koşulda verilir:

- **80/60 °C:** Gidiş 80, dönüş 60 °C; yüksek sıcaklıkta çalışma.
- **50/30 °C:** Gidiş 50, dönüş 30 °C; yoğuşmanın en iyi olduğu düşük sıcaklıkta çalışma.

Yoğuşmalı kombilerde 50/30 değeri belirgin şekilde yüksektir. Bu fark, kombiyi düşük sıcaklıkta çalıştırmanın neden önemli olduğunu gösterir. Avrupa enerji etiketindeki **mevsimsel verim** ise yıl boyunca beklenen ortalama verimi ifade eder; [ErP ve enerji etiketi](/kombi-teknik-bilgi-merkezi/teknik-sozluk/erp-enerji-etiketi/) sayfamıza bakabilirsiniz.

## Sıcak su debisi: ΔT 25 K ve 30 K

Tablolarda sıcak su kapasitesi çoğunlukla "ΔT = 25 K'de … L/dk" şeklinde verilir. Bu, suyun **25 derece ısıtılması** durumunda dakikada kaç litre sıcak su elde edileceğidir. Örneğin şebeke suyu 10 °C ise 35 °C'lik su.

Kaba bir hesap şöyledir:

> Debi (L/dk) ≈ Güç (kW) × 14,3 ÷ ΔT

24 kW sıcak su gücüne sahip bir kombi, 25 derecelik artışta dakikada yaklaşık 13,7 litre su verir. Kışın şebeke suyu soğuk geldiğinde aynı sıcaklığa ulaşmak için ΔT büyür ve debi azalır. Ayrıntılar için [sıcak su kapasitesi](/kombi-teknik-bilgi-merkezi/teknik-sozluk/sicak-su-kapasitesi/) sayfamıza bakın.

**En düşük çalışma debisi:** Kombinin sıcak su moduna geçmesi için gereken en az akıştır. Musluk bu değerin altında açılırsa kombi yanmaz.

## Sıcaklık ve basınç sınırları

- **Isıtma suyu sıcaklık aralığı:** Kalorifer için ayarlanabilecek en düşük ve en yüksek sıcaklık.
- **Sıcak su sıcaklık aralığı:** Musluk suyu için ayar aralığı.
- **En yüksek çalışma basıncı:** Kalorifer devresi için genellikle 3 bar; emniyet ventili bu değerde açılır.
- **Genleşme tankı hacmi ve ön basıncı:** Tankın kaç litre olduğu ve fabrika ön basıncı.
- **Şebeke suyu basıncı:** Sıcak su devresinin çalışması için gereken en düşük ve izin verilen en yüksek su basıncı.

## Gaz değerleri

- **Gaz tipi:** Doğal gaz veya LPG; tablolarda G20 (doğal gaz), G30/G31 (LPG) gibi kısaltmalarla görülür.
- **Gaz giriş basıncı (mbar):** Kombinin doğru çalışması için gereken gaz basıncı.
- **Gaz tüketimi (m³/h):** En yüksek güçte saatlik doğal gaz tüketimi. Kombi çoğu zaman bunun altında çalışır; bu değer gerçek faturayı göstermez.

## Elektrik

- **Besleme:** Genellikle 230 V, 50 Hz.
- **Elektrik gücü (W):** Kombinin çektiği en yüksek elektrik gücü.
- **Koruma sınıfı (IP):** Kombinin toz ve suya karşı korumasını gösterir; örneğin IPX4D gibi.

## Baca ve emisyon

- **Cihaz tipi:** C13, C33, B23 gibi kodlar kombinin baca bağlantı şeklini belirtir. “C” ile başlayan tipler hava ve atık gaz bağlantısı ortamdan kapalı (hermetik) cihazları, “B” ile başlayanlar ortam havası kullanan cihazları ifade eder.
- **Baca çapı ve en yüksek uzunluk:** 60/100 mm gibi çaplar ve izin verilen toplam baca uzunluğu.
- **NOx sınıfı:** Azot oksit salımının sınıfıdır; [NOx sınıfı](/kombi-teknik-bilgi-merkezi/teknik-sozluk/nox-sinifi/) sayfamızda açıkladık.

## Bu bilgiler ne işinize yarar?

- Sıcak su beklentinizin kombinin kapasitesine uygun olup olmadığını anlarsınız.
- Servisle konuşurken modelin özelliklerini doğru aktarırsınız.
- Kombi değişimi düşünüyorsanız seçenekleri karşılaştırmayı kolaylaştırır.

Kombinizin değerleriyle ilgili sorularınız için [kombi arıza tespiti](/hizmetler/kombi-ariza-tespiti/) veya bakım sırasında teknisyene danışabilirsiniz.

## Sık sorulan sorular

### “24 kW” kombi her zaman 24 kW mı çalışır?
Hayır. Kombi ihtiyaca göre gücünü ayarlar ve çoğu zaman en yüksek gücün altında çalışır. Etiketteki değer en yüksek güçtür.

### Tablodaki gaz tüketimi ile faturamı hesaplayabilir miyim?
Doğrudan hesaplayamazsınız. Tablodaki değer en yüksek güçteki saatlik tüketimdir; gerçek tüketim kombinin ne kadar süre ve hangi güçte çalıştığına bağlıdır.

### Teknik veriler tablosunu nerede bulurum?
Kullanım veya montaj kılavuzunun son sayfalarında yer alır. Kılavuz yoksa model adıyla üreticinin internet sitesinden indirebilirsiniz.
