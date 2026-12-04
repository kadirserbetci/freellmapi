#!/usr/bin/env python3
"""Görsel lisans kaydı üretir: research/gorsel-kaynaklari.md ve src/content/credits.json (sitedeki Görsel Kaynakları sayfası için)."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import importlib.util
spec = importlib.util.spec_from_file_location('images', os.path.join(ROOT, 'scripts', 'images.py'))
images = importlib.util.module_from_spec(spec); spec.loader.exec_module(images)
meta = {m['key']: m for m in json.load(open(os.path.join(ROOT, 'research/data/secilen-gorseller.json')))}
LIC = {'by': 'CC BY', 'by-sa': 'CC BY-SA', 'cc0': 'CC0', 'pdm': 'Kamu malı'}
rows, credits = [], []
for name, (src, box, rects, widths) in images.CC.items():
    key = re.search(r'cc/(\w+)\.jpg', src).group(1)
    m = meta[key]
    lic = f"{LIC[m['license']]} {m.get('license_version') or ''}".strip()
    changes = ['ölçeklendirme', 'WebP/AVIF dönüşümü', 'hafif kontrast']
    if box: changes.insert(0, 'kırpma')
    if rects: changes.insert(0, 'üretici logosu rötuşla kaldırıldı')
    title = re.sub(r'\s*\((?:Creative commons|CC)[^)]*\)', '', m['title'], flags=re.I).strip()
    rows.append(f"| `{name}` | {title} | [{m['creator']}]({m['creator_url'] or m['foreign_landing_url']}) | [{lic}]({m['license_url']}) | [kaynak]({m['foreign_landing_url']}) | {', '.join(changes)} |")
    credits.append({'file': name, 'title': title, 'creator': m['creator'], 'creatorUrl': m['creator_url'] or m['foreign_landing_url'],
                    'license': lic, 'licenseUrl': m['license_url'], 'source': m['foreign_landing_url'], 'changes': ', '.join(changes)})
unused = [m for k, m in meta.items() if k not in {re.search(r'cc/(\w+)\.jpg', v[0]).group(1) for v in images.CC.values()}]
md = f"""# Görsel kaynakları ve lisans kaydı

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

## Creative Commons fotoğraflar ({len(rows)} adet)

| Dosya | Başlık | Yazar | Lisans | Kaynak | Yapılan değişiklik |
| --- | --- | --- | --- | --- | --- |
""" + '\n'.join(rows) + f"""

## İndirilip kullanılmayan adaylar ({len(unused)})

Bu görseller indirildi ancak kalite, konu uyumu veya üretici logosu nedeniyle sitede kullanılmadı: {', '.join(m['key'] for m in unused) or '—'}.

## Elenen adaylar

Openverse’te 730 aday incelendi. Üretici logosunun büyük ve merkezde olduğu, beyaz eşya veya klima içeren, düşük çözünürlüklü, NC/ND lisanslı ya da kişisel veri (ev adresi, plaka) taşıyan görseller elendi.

## Atıf biçimi

Sitede her lisanslı görselin altında kısa bir “Fotoğraf: Yazar · Lisans” notu, tam liste ise `/gorsel-kaynaklari/` sayfasındadır. CC BY-SA lisanslı görsellerde yapılan değişiklikler (kırpma, ölçek, format) aynı lisansla paylaşılır.
"""
open(os.path.join(ROOT, 'research/gorsel-kaynaklari.md'), 'w').write(md)
json.dump(credits, open(os.path.join(ROOT, 'src/content/credits.json'), 'w'), ensure_ascii=False, indent=1)
print(len(rows), 'kayıt;', len(unused), 'kullanılmayan')
