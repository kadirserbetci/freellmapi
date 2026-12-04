#!/usr/bin/env python3
"""research/turkiye-50-kombi-servisi-analizi.md dosyasını üretir (otomatik ölçüm + nitel notlar)."""
import json, os, sys, statistics as st
sys.path.insert(0, os.path.dirname(__file__))
from notes import N

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = os.path.join(ROOT, 'research', 'data')
first = json.load(open(os.path.join(D, 'competitors.json')))
retry = {x['name']: x for x in json.load(open(os.path.join(D, 'competitors-retry.json')))}

merged = []
for x in first:
    r = retry.get(x['name'])
    if r and r['ok'] and (not x['ok'] or x['name'] in N):
        x = r
    merged.append(x)

analyzed = [x for x in merged if x['ok'] and x['name'] in N]
skipped = [x for x in merged if x not in analyzed]


def yn(v):
    return 'Var' if v else 'Yok'


def palette(x):
    cols = [p['hex'] for p in x.get('palette', []) if p['share'] >= 3][:5]
    return ', '.join(f'`{c}`' for c in cols) or '—'


def nav(x):
    items = [n for n in x['home']['nav'] if 2 < len(n) < 30][:9]
    return ' · '.join(items) or '—'


def forms(x):
    f = x['home']['forms']
    if not f:
        return 'Ana sayfada servis formu yok' + ('; WhatsApp ile talep' if x['home']['wa'] else '')
    return f"Ana sayfada form ({len(f[0]['fields'])} alan: {', '.join(f[0]['fields'][:7])})"


def blog(x):
    b = x.get('inner', {}).get('blog')
    if b and b.get('title'):
        return f"Var — örnek: “{b['title'][:70]}”"
    return 'Bağlantı bulunamadı' if not x['home']['blogLinks'] else 'Bağlantı var'


def seo(x):
    h = x['home']
    st_ = ', '.join(h['schemaTypes'][:6]) or 'yapılandırılmış veri yok'
    return (f"Title: “{h['title'][:80]}”; meta açıklama {'var' if h['description'] else 'yok'}; "
            f"H1: {('“' + h['h1'][0][:60] + '”') if h['h1'] else 'yok'}; şema: {st_}; "
            f"ana sayfa ≈{h['words']} kelime; sitemap: {x.get('sitemap') if x.get('sitemap') is not None else '?'} URL")


lines = []
A = lines.append
A('# Türkiye genelinde kombi servisi internet siteleri analizi')
A('')
A(f'Hazırlanma tarihi: 1 Aralık 2026 · İncelenen aday: {len(merged)} · Analiz edilebilen: **{len(analyzed)}** · Erişilemeyen/çalışmayan: {len(skipped)}')
A('')
A('## Yöntem')
A('')
A('- Adaylar 20 şehir için ayrı arama sorgularıyla bulundu (İstanbul, Ankara, İzmir, Bursa, Antalya, Konya, Adana, Gaziantep, Kocaeli, Eskişehir, Mersin, Kayseri, Samsun, Trabzon, Sakarya, Balıkesir, Manisa, Denizli, Aydın, Tekirdağ).')
A('- Her site gerçek bir Chromium tarayıcıyla açıldı (`research/tools/crawl.mjs`). Ana sayfa ile birlikte bulunabildiğinde bir hizmet, bir blog ve bir iletişim sayfası da açıldı; “İncelenen sayfalar” satırı bunları listeler.')
A('- Ölçülen özellikler: title/meta/H1/H2, menü bağlantıları, `tel:` ve WhatsApp bağlantıları, formlar ve alanları, yapılandırılmış veri türleri, görsel sayısı ve WebP kullanımı, kelime sayısı, kullanılan yazı tipi, mobilde yatay taşma ve ekranın altına sabitlenmiş öğeler, yükleme süresi ve aktarılan veri miktarı, sitemap URL sayısı.')
A('- Renk paleti, masaüstü ilk ekran görüntüsündeki baskın renklerden çıkarıldı (yaklaşık değerler).')
A('- Tasarım, logo, görsel yaklaşımı, güçlü/zayıf yönler ve fikirler ekran görüntüleri tek tek incelenerek yazıldı. Bu notlar ilk ekran ve taranan sayfalarla sınırlıdır; sitenin tamamı gezilmemiştir.')
A('- Ekran görüntüleri yalnızca iç inceleme için alındı, depoya eklenmedi. Rakip sitelerden **hiçbir görsel, metin, logo veya kod kopyalanmadı**.')
A('- Yükleme süreleri, bulut ortamındaki tek bir ölçümdür; kullanıcı deneyimini kesin olarak temsil etmez.')
A('')
ok = analyzed
pct = lambda f: round(100 * sum(1 for x in ok if f(x)) / len(ok))
A('## Genel bulgular (analiz edilen siteler üzerinden)')
A('')
A('| Özellik | Oran |')
A('| --- | --- |')
A(f"| Telefon (`tel:`) bağlantısı | %{pct(lambda x: x['home']['tel'])} |")
A(f"| WhatsApp bağlantısı | %{pct(lambda x: x['home']['wa'])} |")
A(f"| Ana sayfada servis/iletişim formu | %{pct(lambda x: x['home']['forms'])} |")
A(f"| Mobilde ekranın altına sabit iletişim öğesi | %{pct(lambda x: x.get('mobileFixed'))} |")
A(f"| Blog/rehber bağlantısı | %{pct(lambda x: x['home']['blogLinks'])} |")
A(f"| İşletme türünde yapılandırılmış veri (LocalBusiness vb.) | %{pct(lambda x: any(t in ('LocalBusiness','HVACBusiness','HomeAndConstructionBusiness','Plumber','ProfessionalService','Organization') for t in x['home']['schemaTypes']))} |")
A(f"| FAQPage yapılandırılmış verisi | %{pct(lambda x: 'FAQPage' in x['home']['schemaTypes'])} |")
A(f"| Hata kodu içeriğinden söz ediyor | %{pct(lambda x: x['home']['errorCodes'])} |")
A(f"| “Yetkili servis” ifadesi geçiyor | %{pct(lambda x: x['home']['yetkili'])} |")
A(f"| WebP/AVIF görsel kullanımı | %{pct(lambda x: x['home']['webp'] > 0)} |")
A(f"| WordPress altyapısı | %{pct(lambda x: x['home']['wordpress'])} |")
A(f"| Ortanca ana sayfa kelime sayısı | {int(st.median(x['home']['words'] for x in ok))} |")
A(f"| Ortanca aktarılan veri / yükleme süresi | {int(st.median(x.get('transferKB', 0) for x in ok))} KB / {round(st.median(x.get('loadMs', 0) for x in ok) / 1000, 1)} sn |")
A('')
A('Öne çıkan gözlemler:')
A('')
A('- Sitelerin önemli bir kısmı hâlâ kayan banner (karusel), kırık görseller, birden fazla telefon numarası ve beyaz eşya ile karışık hizmet listeleri kullanıyor. Kurumsal görünen site sayısı az.')
A('- En başarılı siteler ortak üç şey yapıyor: ilk ekranda tek ve net başlık, telefon ile WhatsApp’ı eşit ağırlıkta sunma, hero içinde ya da hemen altında kısa bir talep formu.')
A('- Güven unsurlarında doğrulanamayan rakamlar (“5000+ mutlu müşteri”, “4,9 puan”, “30 dakikada kapıda”) yaygın. Kombi 7/24 Ankara’da bu tür sayılar kullanılmayacak.')
A('- Bazı siteler üretici logolarını banner’da kullanıyor ya da “yetkili” ifadesiyle yanıltıcı izlenim veriyor; bu yaklaşım marka hakkı ve tüketici mevzuatı açısından risklidir.')
A('- Hata kodu, parça ve arıza içerikleri SEO açısından yoğun ilgi gören alanlar; ancak içeriklerin çoğu kaynak göstermeden yazılmış ve model ayrımı yapmıyor.')
A('')
A('## Site bazında analiz')
A('')
for i, x in enumerate(analyzed, 1):
    n = N[x['name']]
    h = x['home']
    pages = [x['url']] + [v.get('url') for v in x.get('inner', {}).values() if v.get('url')]
    A(f"### {i}. {x['name']} — {x['city']}")
    A('')
    A(f"- **İnternet sitesi:** {x['url']}")
    A(f"- **İncelenen sayfalar:** " + ', '.join(dict.fromkeys(pages)))
    A(f"- **Tasarım ve hero:** {n['d']}")
    A(f"- **Renk paleti (yaklaşık):** {palette(x)} · Yazı tipi: {', '.join(h['fonts'][:2]) or '—'}")
    A(f"- **Logo:** {n['logo']}")
    A(f"- **Görsel yaklaşımı:** {n['img']} (ana sayfada {h['imgCount']} görsel, {h['webp']} WebP/AVIF)")
    A(f"- **Menü:** {nav(x)}")
    A(f"- **İletişim:** telefon bağlantısı {yn(h['tel'])}, WhatsApp {yn(h['wa'])}, mobilde sabit alt öğe: {', '.join(x.get('mobileFixed') or []) or 'yok'}")
    A(f"- **Servis kayıt sistemi:** {forms(x)}")
    A(f"- **Blog yapısı:** {blog(x)}")
    A(f"- **SEO yaklaşımı:** {seo(x)}")
    A(f"- **Performans (tek ölçüm):** {round(x.get('loadMs', 0) / 1000, 1)} sn, {x.get('transferKB', 0)} KB; mobilde yatay taşma: {x.get('mobileOverflow', 0)} px")
    A(f"- **Güçlü yönler:** {n['s']}")
    A(f"- **Zayıf yönler:** {n['w']}")
    A(f"- **Kombi724Ankara için fikir:** {n['i']}")
    A(f"- **Genel izlenim (1–5):** {n['score']}")
    A('- **Kaynak ve görsel lisans notu:** Ekran görüntüsü yalnızca iç inceleme için alındı; sitedeki görsel ve metinlerin kullanım hakkı site sahibine aittir, kopyalanmadı.')
    A('')

A('## Erişilemeyen veya analiz edilemeyen siteler')
A('')
A('Bu siteler iki ayrı denemede açılamadı ya da içerik göstermedi; incelenmiş gibi raporlanmadı.')
A('')
A('| Firma | Şehir | Adres | Durum |')
A('| --- | --- | --- | --- |')
reasons = {
    'Erciyes Petek': 'Barındırma hesabı askıya alınmış (503 DEPLOYMENT_PAUSED)',
    'Kombine Teknik Servis': '403 Forbidden (otomatik erişim engelli)',
    'Adana Kombi Servisi': '403 Forbidden (otomatik erişim engelli)',
    'Denizli Kombi Servis': '403 Forbidden (otomatik erişim engelli)',
    'Antalya Kombi': 'Sayfada “SATILIK SİTE” yazıyor; faaliyette değil',
    'İzmir Kombi Servisi (org)': 'Sayfa boş döndü / üst sunucu hatası',
    'İzmir Kombi Bakımı': 'Sayfa boş döndü',
    'Arda Kombi Servisi': 'Sayfa boş döndü',
    'Merkez Mersin Servis': 'Üst sunucu hatası (upstream request failed)',
}
for x in skipped:
    r = reasons.get(x['name']) or ('Bağlantı kurulamadı (' + (x.get('error') or 'bilinmiyor')[:60] + ')')
    A(f"| {x['name']} | {x['city']} | {x['url']} | {r} |")
A('')
A(f'**Sonuç:** Hedeflenen 50 sitenin {len(analyzed)} tanesi analiz edilebildi.')
A('')
A('## En başarılı 10 tasarım yaklaşımı')
A('')
A('Ayrıntılı açıklama ve Kombi724Ankara’ya uyarlanışı için bkz. `research/tasarim-referanslari.md`.')
A('')
for t in [
    '1. Hero’da tek, güçlü başlık + telefon ve WhatsApp’ın eşit ağırlıkta sunulması (Kombi Servisi info.tr, OrjinalServis, Aktan).',
    '2. Hero içinde ya da hemen altında 3–4 alanlı hızlı servis talep formu (DT Teknik, Sakarya Kombi Servis, İzmir Kombi Servisi gen.tr).',
    '3. “Sorununuzu seçin” etkileşimi ile belirtiye göre yönlendirme (Kayahan Teknikel).',
    '4. Hizmet sürecinin numaralı adımlarla anlatılması (Kombicim Ankara, Kombi Servis Antalya).',
    '5. Mobilde ekranın altına sabitlenmiş Ara / WhatsApp / Servis çubuğu (Kombi Servis Antalya ve sitelerin %57’si).',
    '6. Beyaz zemin + tek kurumsal renk + net ürün/iş fotoğrafı (Limit Kombi, Özteknik; üretici sitelerinden Bosch ve Vaillant).',
    '7. Doğrulanabilir bilgilerle kısa güven şeridi (Kombi Servisi info.tr’nin rakam satırı; biz yalnızca doğrulanabilir rakamları kullanacağız).',
    '8. Şeffaf bağımsızlık/marka bildirimi (Kombicim Ankara, Kombi Servis Antalya).',
    '9. Hata kodu ve araç sayfaları ile bilgi merkezi (Kayahan Teknikel; üreticilerden Bosch’un kod bazlı sayfaları).',
    '10. Mevsimsel kanca: “Kombiniz kışa hazır mı?” (Konya ATS Kombi).',
]:
    A(t)
A('')
open(os.path.join(ROOT, 'research', 'turkiye-50-kombi-servisi-analizi.md'), 'w', encoding='utf-8', errors='replace').write('\n'.join(lines).encode('utf-8', 'replace').decode('utf-8') + '\n')
print('analyzed', len(analyzed), 'skipped', len(skipped))
