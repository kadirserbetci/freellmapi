"""Model fotoğraflarını model sayfalarına eşleştirir ve web için hazırlar.

KULLANIM
  1. Fotoğrafları gelen/model-fotolari/ klasörüne koyun (git'e girmez). Dosya adı markayı ve modeli içersin:
       demirdokum-nitromix-on.jpg        → DemirDöküm nitromiX, önden görünüm
       vaillant ecotec pure panel 2.png  → Vaillant ecoTEC pure, kontrol paneli (2. fotoğraf)
     Tür sözcükleri (isteğe bağlı): on, panel, etiket, parca, ic, cihaz. Yazılmazsa "on" kabul edilir.
  2. python3 scripts/model-foto.py            → eşleşenleri hazırlar, eşleşmeyenleri onaya bırakır
     python3 scripts/model-foto.py --deneme   → hiçbir şey yazmadan yalnızca eşleşme raporunu gösterir
  3. Emin olunamayan dosya için elle onay:
       python3 scripts/model-foto.py --onayla "IMG_2041.jpg=demirdokum/nitromix:panel"
  4. node src/build.mjs → fotoğraflar ilgili model sayfasında (ve görsel envanterinde) yayına girer.

KURALLAR
  - Yalnızca adı tek bir modelle TAM eşleşen fotoğraf otomatik yayına alınır. Benzer adlar (ör. "nitromix" ile
    "nitromix ioni") birbirine karıştırılmaz; kesin olmayan her dosya content/model-fotolari-bekleyen.json
    listesine yazılır ve yayına girmez.
  - Üretici veya başka sitelerin ürün fotoğrafları izinsiz kullanılmaz; bu klasöre yalnızca işletmenin
    kendi çektiği ya da kullanım izni olan fotoğraflar konur. Kaynak, --kaynak ile değiştirilebilir.
  - Model listesi derlenmiş sitedeki dist/servis-modelleri.json dosyasından okunur (önce node src/build.mjs).
"""
import datetime, difflib, json, os, re, sys, unicodedata
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GELEN = os.path.join(ROOT, 'gelen', 'model-fotolari')
OUT = os.path.join(ROOT, 'src', 'assets', 'img', 'modeller')
KAYIT = os.path.join(ROOT, 'content', 'model-fotolari.json')
BEKLEYEN = os.path.join(ROOT, 'content', 'model-fotolari-bekleyen.json')
WIDTHS = (480, 960)
TURLER = {'on': 'on', 'onden': 'on', 'panel': 'panel', 'ekran': 'panel', 'etiket': 'etiket', 'parca': 'parca',
          'ic': 'ic', 'iceri': 'ic', 'cihaz': 'cihaz', 'montaj': 'cihaz'}
UZANTI = ('.jpg', '.jpeg', '.png', '.webp', '.avif')  # HEIC: telefonda JPG olarak paylaşın
MARKA_TAKMA = {'demirdokum': ['demir dokum', 'dd'], 'eca': ['e c a'], 'bosch': [], 'vaillant': ['valiant', 'vailant']}


def sade(t):
    t = t.replace('İ', 'i').replace('I', 'ı').lower()
    t = t.translate(str.maketrans('çğıöşü', 'cgiosu'))
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


def modeller():
    p = os.path.join(ROOT, 'dist', 'servis-modelleri.json')
    if not os.path.exists(p):
        sys.exit('Önce siteyi derleyin: node src/build.mjs (dist/servis-modelleri.json gerekli)')
    out = []
    for marka_ad, liste in json.load(open(p, encoding='utf8')).items():
        for m in liste:
            _, _, marka, slug, _ = m['yol'].split('/')
            out.append({'marka': marka, 'marka_ad': marka_ad, 'slug': slug, 'ad': m['ad'], 'tam': f"{marka_ad} {m['ad']}"})
    return out


def eslestir(ad, M):
    """Dosya adından (marka, model, tür, sıra) çıkarır. Tam eşleşme yoksa adaylarla birlikte None döner."""
    kok = sade(os.path.splitext(ad)[0]).split()
    sira = 1
    if kok and kok[-1].isdigit() and len(kok[-1]) <= 2:
        sira = int(kok.pop())
    tur = 'on'
    if kok and kok[-1] in TURLER:
        tur = TURLER[kok.pop()]
    metin = ' '.join(kok)
    markalar = {}
    for m in M:
        for a in [m['marka'], sade(m['marka_ad'])] + MARKA_TAKMA.get(m['marka'], []):
            markalar.setdefault(a.replace(' ', ''), m['marka'])
    bitisik = metin.replace(' ', '')
    marka = next((v for k, v in sorted(markalar.items(), key=lambda x: -len(x[0])) if bitisik.startswith(k)), None)
    if not marka:
        return None, difflib.get_close_matches(bitisik, [m['marka'] + m['slug'].replace('-', '') for m in M], 3, 0.5)
    kalan = bitisik[len(next(k for k, v in sorted(markalar.items(), key=lambda x: -len(x[0])) if v == marka and bitisik.startswith(k))):]
    adaylar = [m for m in M if m['marka'] == marka]
    tam = [m for m in adaylar if kalan in (m['slug'].replace('-', ''), sade(m['ad']).replace(' ', ''))]
    if len(tam) == 1:
        return (tam[0], tur, sira), []
    yakin = difflib.get_close_matches(kalan, [m['slug'].replace('-', '') for m in adaylar], 3, 0.5)
    return None, [f"{marka}/{m['slug']}" for m in adaylar if m['slug'].replace('-', '') in yakin]


def hazirla(src, ad):
    img = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    img.thumbnail((1600, 1600), Image.LANCZOS)
    w0, h0 = img.size
    ws = sorted({min(w, w0) for w in WIDTHS})
    os.makedirs(OUT, exist_ok=True)
    for w in ws:
        o = img.resize((w, round(h0 * w / w0)), Image.LANCZOS)
        o.save(os.path.join(OUT, f'{ad}-{w}.webp'), 'WEBP', quality=78, method=6)
        o.save(os.path.join(OUT, f'{ad}-{w}.avif'), 'AVIF', quality=58)
    return {'w': w0, 'h': h0, 'widths': ws}


def main():
    a = sys.argv[1:]
    deneme = '--deneme' in a
    kaynak = a[a.index('--kaynak') + 1] if '--kaynak' in a else 'İşletme fotoğrafı'
    elle = {}
    for i, x in enumerate(a):
        if x == '--onayla':
            dosya, hedef = a[i + 1].split('=', 1)
            elle[dosya] = hedef
    M = modeller()
    kayit = json.load(open(KAYIT, encoding='utf8')) if os.path.exists(KAYIT) else {}
    bekleyen = []
    dosyalar = sorted(f for f in os.listdir(GELEN) if f.lower().endswith(UZANTI)) if os.path.isdir(GELEN) else []
    if not dosyalar:
        print(f'Klasörde fotoğraf yok: {os.path.relpath(GELEN, ROOT)}')
    for f in dosyalar:
        if f in elle:
            hedef, _, tur = elle[f].partition(':')
            mk, _, sl = hedef.partition('/')
            m = next((x for x in M if x['marka'] == mk and x['slug'] == sl), None)
            if not m:
                print(f'✗ {f}: "{hedef}" diye bir model yok'); continue
            sonuc = (m, TURLER.get(tur, 'on'), 1)
        else:
            sonuc, adaylar = eslestir(f, M)
            if not sonuc:
                bekleyen.append({'dosya': f, 'adaylar': adaylar})
                print(f'? {f}: onay bekliyor' + (f" (adaylar: {', '.join(adaylar)})" if adaylar else ''))
                continue
        m, tur, sira = sonuc
        anahtar = f"{m['marka']}/{m['slug']}"
        liste = kayit.setdefault(anahtar, [])
        if any(x['kaynakDosya'] == f for x in liste):
            print(f'= {f}: zaten eklenmiş ({anahtar})'); continue
        while any(x['tur'] == tur and x['sira'] == sira for x in liste):
            sira += 1
        ad = f"{m['marka']}-{m['slug']}-{tur}-{sira}"
        print(f"✓ {f} → {m['tam']} ({tur} {sira})")
        if deneme:
            continue
        olcu = hazirla(os.path.join(GELEN, f), ad)
        liste.append({'ad': f'modeller/{ad}', 'tur': tur, 'sira': sira, **olcu, 'kaynak': kaynak,
                      'kaynakDosya': f, 'eklendi': datetime.date.today().isoformat()})
        liste.sort(key=lambda x: (list(dict.fromkeys(TURLER.values())).index(x['tur']), x['sira']))
    if deneme:
        return
    json.dump(dict(sorted(kayit.items())), open(KAYIT, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    json.dump(bekleyen, open(BEKLEYEN, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(f"{sum(len(v) for v in kayit.values())} model fotoğrafı kayıtlı, {len(bekleyen)} dosya onay bekliyor.")


if __name__ == '__main__':
    main()
