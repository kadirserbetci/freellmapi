# 3D sahneler ve görseller

Sitedeki bütün 3D içerik bu projede modellendi; hazır model ya da stok görsel kullanılmadı. Kombi, belirli bir üreticinin cihazı değildir; çalışma ilkesini anlatan kavramsal bir modeldir ve sayfada “temsilî” olduğu yazar.

## İki katman

| Katman | Nerede | Nasıl üretilir |
| --- | --- | --- |
| **Canlı 3D** (WebGL) | Ana ekrandaki kombi, “Kombinizin İçinde Neler Var?”, “Isı Nasıl Üretilir, Nasıl Dağıtılır?”, hizmet sayfaları, bilgi merkezi girişi ve kategorileri, parça sayfaları | `src/js/3d/*.mjs` + three.js → `src/assets/js/uc.js` |
| **Hazır çizim** (AVIF/WebP) | Canlı 3D’nin ilk karesi ve yedeği, hizmet kartları, adımlar, aletler, servis aracı, ilçe maketleri, 30 kombi parçası, çalışma prensibi kesitleri, blog kapakları | Blender (Cycles) → `src/assets/img` |

Canlı sahne, hazır çizimin üstüne aynı kamerayla oturur. WebGL yoksa, cihaz yavaşsa ya da betik yüklenmezse hazır çizim ve parça listesi kalır; hiçbir bilgi yalnız 3D’de durmaz.

## Canlı 3D

- **Dosyalar:** `giris.mjs` (başlatma), `motor.mjs` (tek WebGL çizici, bütün sahneler), `kahraman.mjs` (ana ekran), `anatomi.mjs` (kapak, parçalar, işaret noktaları), `sistem.mjs` (ısıtma ve sıcak su akışı), `alev.mjs`, `malzeme.mjs`, `yerlesim.mjs` (kamera ve parça yerleri; `posterler.py` içindeki kamera değerleri bununla aynı tutulur), `yay.mjs` (yay fiziği).
- **Yükleme:** `src/assets/js/sahne3d.js` motoru ancak sahne ekrana yaklaşınca indirir. Telefonda ana ekrandaki kombi ilk dokunuşta ya da yüklemeden 2,5 sn sonra canlanır.
- **Çizim:** yalnız gerektiğinde. Sahne ekrandan çıkınca ve sekme gizlenince durur. Piksel oranı sınırlıdır; `hizOlc` ilk karelerde cihazı ölçer, yavaşsa `motor.hafif` açılır ya da hazır çizime dönülür.
- **Bağlam kaybı:** tarayıcı WebGL’i geri alırsa `motor.hazir(...)` görselleri yeniden gösterir; düğmeler hazır çizimlerle çalışmayı sürdürür.
- **Deneme:** `sessionStorage['3d'] = 'zorla'` (her cihazda aç) ya da `'kapali'` (hiç açma).

```bash
# src/js/3d değişince motoru yeniden paketle (three ve esbuild ayrı bir klasöre kurulur; site derlemesi bağımlılıksız kalır)
NODE_PATH=<node_modules> node scripts/3d/paketle.mjs && node src/build.mjs
```

## Modeller (Blender 5, `bpy` paketi)

| Betik | İçerik |
| --- | --- |
| `kombi.py` | Kombi: kasa, kapak, ana eşanjör, yanma odası, fan, genleşme tankı, gaz valfi, pompa, plaka eşanjör, elektronik kart, borular |
| `sistem.py` | Isıtma sistemi: petekler, musluk, renkli su yolları |
| `arac.py` | Servis aracı: panelvan gövdesi, camlar, farlar, jantlar, tavan merdiveni, giydirme (ek paket: `scikit-image`) |
| `esyalar.py` | Aletler, telefon, takvim, form, adım ve arıza çizimleri; sahneler `SAHNE` sözlüğündedir |
| `parcalar.py` | Bilgi merkezindeki parçalar (üç yollu vana, sensörler, sifon, filtre, manometre…) ve önü açılmış kesitler (pompa, tank, vana, yoğuşma). Renk dili: mavi su ve hava, kırmızı sıcak, sarı gaz |
| `yazilar.py` | Blog kapaklarının nesneleri: ev, dükkân, dedektör, sayaç, belge… |
| `maketler.py` | Dokuz ilçe maketi (gerçek ilçe sınırı, temsilî yapılar) |
| `oda.py`, `manzara.py`, `gece-usta.py` | Ana ekranın gece odası, penceredeki Ankara manzarası, teknisyen katmanı |
| `geometri.py`, `studyo.py` | Ortak geometri; ışık düzenleri: `studyo()` beyaz, `gece()` ana ekran, `gece_dis()` lacivert panolar |

```bash
python scripts/3d/esyalar.py <klasor> uc-arac 160 1      # eşya: ad, örnek sayısı, ölçek (deneme: 12 0.5)
node scripts/3d/esya-doku.cjs <klasor>                   # eşya dokuları (yazılar, ekranlar, araç giydirmesi)
python scripts/3d/posterler.py <klasor> kapali 200 1     # kombi çizimleri
python scripts/3d/parcalar.py <klasor> vana 144 1        # parça ve kesit çizimleri (çerçeveye kendiliğinden sığar)
python scripts/3d/yazilar.py <klasor> yazi-ev 160 1      # blog kapakları
python3 scripts/3d/gorsel.py <klasor> uc-arac            # AVIF/WebP + manifest.json (yeni ad önce IS sözlüğüne eklenir)
python scripts/3d/aktar.py <doku> kombi-ham.glb          # canlı 3D modeli; köşe gölgesi pişer (incelt uzun kenarları böler)
NODE_PATH=<node_modules> node scripts/3d/kucult.mjs kombi-ham.glb src/assets/3d/kombi.bin
node scripts/3d/noktalar.mjs                             # işaret noktalarının yerleri
```

`gorsel.py` aynı anda iki kez çalıştırılmaz (ikisi de `manifest.json` yazar) ve o bitmeden site derlenmez. Kombi modeli değişince hazır çizimler, `kombi.bin` ve `noktalar.json` birlikte yenilenir.

## Görselin sayfayla eşlenmesi

| Dosya | Eşlediği |
| --- | --- |
| `src/content/uc-parcalar.mjs` | Canlı modeldeki sekiz parçanın metinleri; 30 parça sayfası ve çalışma prensibi yazılarının çizimi, alternatif metni ve açıklaması |
| `src/templates/yazi-gorseli.mjs` | Blog yazısı → kapak ve kart görseli |
| `src/templates/kb.mjs` | Bilgi merkezi kategorileri ve öne çıkan rehberler |

## CSS 3D ve tarayıcı kuralları

Bunların her biri gerçek bir hatadan çıktı; değiştirirken Safari’de (WebKit) de deneyin.

1. **Duran kartta `preserve-3d` + `translateZ` bırakılmaz.** Safari kaydırırken bu katmanları kartın dışında çiziyordu. Derinlik yalnız fareyle eğilen kartta (`.is-egik`) açıktır.
2. **Eğilen kartta düğmeler öne alınır** (`translateZ`), öne alınan ama tıklanmayan katmanlara `pointer-events: none` verilir. Yoksa kartı kaplayan bağlantı düğmeyi örter.
3. **Sürekli animasyon yalnız `transform`, `opacity`, `rotate`, `scale` kullanır.** `left` ya da `background-position` ile dönen animasyon dokunmaları geciktirir.
4. **Kaydırmaya bağlı hareketler** `animation-timeline: view()` ile yazılır, `@supports` ve `prefers-reduced-motion` içinde durur. Desteklemeyen tarayıcı son hâli görür. Sayfa kaydırması ele geçirilmez.
5. **`mix-blend-mode` görsellerde kullanılmaz** (Chromium’da siyah şerit).
6. **`fieldset` ızgara yapılmaz**; Safari `legend` öğesini farklı yerleştirir. İçteki `div` ızgara olur.
7. **İlk ekrandaki görseller `decoding="sync"`** ile basılır (`picture()`); Safari `async` olanı yazıdan sonra gösteriyordu.

## Sayfa geçişi

Sayfalar arası geçiş, tarayıcının kendi özelliğiyle (cross-document View Transitions) çalışır: ileri giderken sayfa kombi kapağı gibi açılır, geri dönerken kapanır (`src/assets/js/gecis.js`). Desteklemeyen tarayıcıda sayfa olduğu gibi açılır; “hareketi azalt” açıksa geçiş yoktur.
