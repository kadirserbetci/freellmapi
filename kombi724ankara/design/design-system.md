# Tasarım sistemi

Tek kaynak: `src/assets/css/site.css` (`:root` değişkenleri). Bu belge, değişkenlerin ve bileşenlerin ne zaman, nasıl kullanılacağını açıklar.

## 1. Tasarım ilkeleri

1. **Önce eylem:** Her sayfanın ilk ekranında “Servis kaydı oluştur”, “Ara” ve “WhatsApp” görünür; mobilde alt sabit çubukta her zaman erişilebilir.
2. **Tek cesur unsur:** Ana hero’daki geniş, büyük harf başlık ve manometre motifi. Geri kalan her şey sakin ve düzenli.
3. **Bilgi hiyerarşisi:** Kurumsal üretici sitelerindeki gibi açık bölüm başlıkları, kısa giriş, kartlar ve tablo; süs yerine bilgi.
4. **Doğrulanabilirlik:** Uydurma sayı, puan, yorum, rozet gösterilmez. Güven unsurları yalnızca gerçek bilgilerden kurulur (adres, telefon, hizmet bölgesi, çalışma ilkeleri, kaynak belgeler).
5. **Erişilebilirlik:** WCAG 2.2 AA kontrastı, 44×44px dokunma alanı, görünür odak halkası, klavye ile tam kullanım, `prefers-reduced-motion` desteği.

## 2. Değişkenler (tokens)

### Renk

| Değişken | Değer | Kullanım | Kontrast |
| --- | --- | --- | --- |
| `--navy` | `#0B2545` | Başlık, koyu bant, footer | Beyazla 15,4:1 |
| `--navy-2` / `--navy-3` | `#13315C` / `#1F4472` | Koyu bant kartı, hover | |
| `--ember` | `#D2401C` | Birincil buton zemini, simge, vurgu çizgisi | Beyaz yazı 4,7:1 |
| `--ember-strong` | `#B23417` | Hover, beyaz üstünde vurgu metni | Beyazla 6,2:1 |
| `--ember-soft` | `#FCEBE5` | Simge kutusu, rozet zemini | |
| `--ember-on-navy` | `#FF8A5C` | Lacivert üstünde vurgu metni | Lacivertle 6,6:1 |
| `--wa` / `--wa-strong` | `#0E7A3E` / `#0A6332` | Yalnızca WhatsApp | Beyaz yazı 5,4:1 |
| `--paper` / `--porcelain` / `--mist` | `#FFF` / `#F3F6F9` / `#E6ECF2` | Zeminler | |
| `--line` | `#D5DDE7` | Kenarlık, ayraç | |
| `--text` / `--muted` / `--steel` | `#13223A` / `#4D5B70` / `#5A6B85` | Metin | Beyazla 15,1 / 6,9 / 5,4:1 |
| `--ok`, `--cold`, `--warn`, `--danger` (+ `-soft`) | | Durum: güvenli kontrol, bilgi, uyarı, tehlike | |

### Tipografi

| Değişken | Değer | Kullanım |
| --- | --- | --- |
| `--fs-hero` | `clamp(2.3rem, 1.15rem + 4.3vw, 4.5rem)` | Yalnızca ana sayfa H1 |
| `--fs-h1` | `clamp(2rem, 1.45rem + 2.2vw, 3.1rem)` | Alt sayfa H1 |
| `--fs-h2` | `clamp(1.6rem, 1.3rem + 1.2vw, 2.25rem)` | Bölüm başlığı |
| `--fs-h3` | `1.2rem` | Kart başlığı |
| `--fs-body` / `--fs-small` / `--fs-xs` | 17 / 15 / 13px | Metin |

Başlık genişliği: H1 `font-stretch: 118–125%`, H2 `112%`, H3 `106%`. Metin satır uzunluğu en fazla `68ch`.

### Ölçü ve yüzey

- Kap genişliği `--wrap: 1200px`; başlık ve geniş bölümler 1360px.
- Boşluk ölçeği (px): 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64 · 96. Bölüm dikey boşluğu `clamp(56px, 8vw, 104px)`.
- Köşe: `--radius-s` 10px (alan, rozet), `--radius` 14px (kart), `--radius-l` 20px (hero görseli, büyük panel).
- Gölge: `--shadow-1` (kart), `--shadow-2` (açılır menü, öne çıkan panel). Koyu bantta gölge yok.

## 3. Bileşenler

| Bileşen | Sınıf / işlev | Not |
| --- | --- | --- |
| Buton | `.btn` + `--ember` (birincil), `--navy`, `--wa`, `--outline`, `--light`; boyut `--sm`, `--lg`, `--block` | Ekranda tek birincil (turuncu) buton. Telefon butonunda numara `.btn__num` ile görünür. |
| Eylem satırı | `.cta-row` | Mobilde 2 sütun; birincil buton tam genişlik. |
| Üst şerit | `topbar()` | Masaüstünde adres, çalışma bilgisi, telefon. |
| Başlık ve menü | `header()` | Masaüstünde açılır menüler (Hizmetler, Teknik Bilgi Merkezi), mobilde tam ekran panel; menü içinde Ara / WhatsApp / Servis kaydı. |
| Hero | `.hero` | Ana sayfa: büyük harf H1, alt başlık, üç eylem, hızlı talep kartı, fotoğraf + manometre göstergesi. |
| Görev kartları | `.tasks` | Hero altı: Servis kaydı · Hata kodumu bul · Kombim çalışmıyor. |
| Güven şeridi | `trustStrip()` | Yalnızca doğrulanabilir bilgiler. |
| Hizmet kartı | `featureCard()` | Fotoğraf, başlık, kısa açıklama, “Ayrıntılar” bağlantısı. |
| Belirti listesi | `.symptoms` | Belirti → arıza rehberi sayfası. |
| Süreç | `processSteps()` | Numaralı 4 adım. |
| Bilgi kartı | `.kcard` | Bilgi merkezi kategorisi/konusu; simge veya şema küçük resmi. |
| Kombi kesit şeması | `boilerDiagram({ highlight })` | Özgün SVG; parça sayfasında ilgili parça turuncu vurgulanır, diğerleri çelik. |
| Bilgi kutuları | `.note--safe` (yeşil: kullanıcı yapabilir), `.note--stop` (kırmızı: yapmayın), `.note--info` (mavi), `.note--source` (kaynak belge) | Bilgi merkezi ve hata kodu sayfalarında tutarlı. |
| Hata kodu tablosu | `.codes` | Kod · anlamı · olası nedenler · kullanıcı ne yapabilir; mobilde kart görünümü; arama kutusu. |
| İçindekiler | `.toc` | Uzun yazılarda başlıklardan otomatik; masaüstünde yan sütunda yapışkan. |
| SSS | `faqList()` | `<details>`; aynı sorular FAQPage şemasına girer. |
| Form | `serviceForm()` | Adım adım gruplar, satır içi doğrulama, fotoğraf yükleme (en fazla 3 × 5 MB), KVKK onayı. |
| Blog kartı | `.post-card` | Kapak, kategori, başlık, özet, okuma süresi. |
| Filtre çubuğu | `.filters` | Blog ve bilgi merkezi: kategori çipleri + arama. |
| Sayfalama | `.pager` | Önceki/sonraki ve sayfa numaraları. |
| Kapanış CTA | `finalCta()` | Lacivert bant, telefon + WhatsApp + form. |
| Alt sabit çubuk | `actionBar()` | Mobil/tablet: Ara · WhatsApp · Servis kaydı; güvenli alan boşluklu. |
| Yönetim paneli | `/yonetim/` | Ayrı, sade arayüz: liste, filtre, durum rozeti, ayrıntı çekmecesi. |

### Durum rozetleri (yönetim paneli)

| Durum | Renk |
| --- | --- |
| Yeni | Turuncu |
| İletişime geçildi | Mavi |
| Randevu verildi | Lacivert |
| Tamamlandı | Yeşil |
| İptal | Gri |

## 4. Hareket

Süre 150–220 ms, `ease-out`. Yalnızca hover, açılır menü ve SSS açılışı. `prefers-reduced-motion: reduce` durumunda geçişler kapanır. Kayan banner, otomatik oynayan video ve paralaks yok.

## 5. Görseller

- `img()` yardımcısı: AVIF + WebP `srcset`, `width/height` (yerleşim kayması yok), ilk ekran dışındakiler `loading="lazy"`.
- Her lisanslı fotoğrafın altında kısa atıf (`figcaption`), tam liste `/gorsel-kaynaklari/`.
- Alt metin, görselde ne olduğunu anlatır; anahtar kelime doldurulmaz.
