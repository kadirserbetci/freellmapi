#!/usr/bin/env python3
"""Site görsellerini hazırlar: kırpma, (gerekirse) marka logosu rötuşu, AVIF + WebP çıktıları.

Kaynaklar:
  src/images-src/*.jpg        İşletmenin kendi saha fotoğrafları (mevcut siteden)
  src/images-src/cc/*.jpg     Creative Commons lisanslı fotoğraflar (Openverse/Flickr) — bkz. research/gorsel-kaynaklari.md
Çıktı:
  src/assets/img/<ad>-<genişlik>.avif|webp, <ad>.jpg (paylaşım/şema için), manifest.json
Kullanım: python3 scripts/images.py                 (tüm görseller)
          python3 scripts/images.py --sadece ad1,ad2  (yalnızca bu görseller; diğerleri olduğu gibi kalır)
"""
import json, os
from PIL import Image, ImageEnhance, ImageOps, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'images-src')
OUT = os.path.join(ROOT, 'src', 'assets', 'img')
os.makedirs(OUT, exist_ok=True)

# ad: (kaynak, kırpma kutusu veya None, rötuş dikdörtgenleri, genişlikler)
OWN = {
    'saha-kontrol': ('saha-kontrol.jpg', (40, 0, 1000, 1130), [], (480, 720, 960)),
    'saha-bakim': ('saha-bakim.jpg', (0, 40, 1000, 1000), [], (480, 720, 1000)),
    'saha-ariza': ('saha-ariza.jpg', (0, 120, 1000, 1000), [], (480, 720, 1000)),
    'saha-revizyon': ('saha-revizyon.jpg', (180, 90, 900, 880), [], (480, 720)),
    'saha-petek': ('saha-petek.jpg', None, [], (480, 800, 1200, 1600)),
    'saha-teknisyen': ('saha-teknisyen.jpg', None, [], (480, 800, 1200, 1400)),
    # İşletme sahibinin 11.12.2026'da gönderdiği saha fotoğrafları (scripts/saha-iyilestir.py ile iyileştirildi)
    'saha-fan': ('saha-fan.jpg', (0, 0, 1125, 1850), [], (480, 800, 1125)),
    'saha-anakart': ('saha-anakart.jpg', (0, 120, 1125, 1560), [], (480, 800, 1125)),
    'saha-panel': ('saha-panel.jpg', None, [], (480, 800, 1200)),
    'saha-esanjor': ('saha-esanjor.jpg', (0, 0, 1125, 1680), [], (480, 800, 1125)),
    'saha-acik': ('saha-acik.jpg', (0, 0, 1125, 1900), [], (480, 800, 1125)),
    'saha-test': ('saha-test.jpg', (0, 0, 1125, 1880), [], (480, 800, 1125)),
    'saha-baca': ('saha-baca.jpg', (330, 200, 1125, 1450), [], (480, 795)),
    # Kırpılmamış hâller: /sahadan-kareler/ galerisi (işletme sahibinin isteği, Aralık 2026: fotoğraflar kırpılmadan gösterilir)
    'saha-kontrol-tam': ('saha-kontrol.jpg', None, [], (480, 960)),
    'saha-bakim-tam': ('saha-bakim.jpg', None, [], (480, 960)),
    'saha-ariza-tam': ('saha-ariza.jpg', None, [], (480, 960)),
    'saha-revizyon-tam': ('saha-revizyon.jpg', None, [], (480, 960)),
    'saha-petek-tam': ('saha-petek.jpg', None, [], (640, 1280)),
    'saha-fan-tam': ('saha-fan.jpg', None, [], (480, 960)),
    'saha-anakart-tam': ('saha-anakart.jpg', None, [], (480, 960)),
    'saha-panel-tam': ('saha-panel.jpg', None, [], (640, 1280)),
    'saha-esanjor-tam': ('saha-esanjor.jpg', None, [], (480, 960)),
    'saha-acik-tam': ('saha-acik.jpg', None, [], (480, 960)),
    'saha-test-tam': ('saha-test.jpg', None, [], (480, 960)),
    'saha-baca-tam': ('saha-baca.jpg', None, [], (480, 960)),
}
CC = {
    # Kahraman ve hizmet görselleri (Heatable, CC BY 2.0) — kapşondaki küçük rozet ve kombi logoları rötuşlandı
    'kombi-teknisyen-ayar': ('cc/ee653e.jpg', (0, 0, 1024, 612), [], (480, 800, 1024)),
    'kombi-teknisyen-kontrol': ('cc/78abd9.jpg', None, [], (480, 800, 1024)),
    'kombi-modern-duvar': ('cc/9f4fad.jpg', None, [(648, 116, 754, 154)], (480, 800, 1024)),
    'kombi-yakin-teknisyen': ('cc/0d5c27.jpg', None, [(578, 58, 678, 94)], (480, 800, 1024)),
    'kombi-mutfak-genis': ('cc/44ee56.jpg', None, [], (480, 800, 1024)),
    'kombi-alt-kontrol': ('cc/53163d.jpg', None, [], (480, 800, 1024)),
    'baca-kontrol': ('cc/85726e.jpg', None, [], (480, 800, 1024)),
    'kondens-borusu-donma': ('cc/3e2870.jpg', None, [], (480, 768)),
    'kondens-borusu': ('cc/c754e4.jpg', None, [], (480, 768)),
    'kondens-isitici-kablo': ('cc/cb1dcc.jpg', None, [], (480, 768)),
    'servis-ziyareti': ('cc/947711.jpg', None, [], (480, 800, 1023)),
    'petek-hava-alma': ('cc/3ca919.jpg', None, [], (480, 800, 1023)),
    'petek-hava-alma-teknisyen': ('cc/43bd9a.jpg', None, [], (480, 800, 1023)),
    'petek-teknisyen': ('cc/8a4b07.jpg', None, [], (480, 681)),
    'petek-teknisyen-vana': ('cc/793ef2.jpg', None, [], (480, 682)),
    'petek-anahtari': ('cc/a45bca.jpg', None, [], (480, 800, 1024)),
    'petek-bosaltma': ('cc/8190b0.jpg', None, [], (480, 687)),
    'kombi-reset-dugmesi': ('cc/48044f.jpg', None, [], (480, 800, 1023)),
    'kombi-panel-ekran': ('cc/ec0c1d.jpg', None, [], (480, 681)),
    'termomanometre': ('cc/85fcca.jpg', None, [], (480, 800, 1024)),
    'manometre-bar': ('cc/c385c4.jpg', None, [], (480, 800, 1023)),
    'termostatik-vana': ('cc/10412d.jpg', None, [], (480, 800, 1000)),
    'termostatik-vana-hesap': ('cc/d4997d.jpg', None, [], (480, 800, 1024)),
    'akilli-termostat': ('cc/9bfc96.jpg', None, [], (480, 768)),
    'termostat-ayari': ('cc/13edca.jpg', None, [], (480, 800, 1024)),
    'kart-tamiri-lehim': ('cc/8cfe07.jpg', None, [], (480, 800, 1023)),
    'devre-karti': ('cc/8e9608.jpg', None, [], (480, 800, 1023)),
    'devre-karti-yakin': ('cc/940c60.jpg', None, [], (480, 800, 1023)),
    'lehim-calismasi': ('cc/4cfca6.jpg', None, [], (480, 800, 1024)),
    'sirkulasyon-pompasi': ('cc/c67a99.jpg', None, [], (480, 800, 1024)),
    'gaz-alevi': ('cc/9c7d4c.jpg', None, [], (480, 800, 1024)),
    'gaz-alevi-koyu': ('cc/278c23.jpg', None, [], (480, 800, 1024)),
    'gaz-alevi-halka': ('cc/eeb782.jpg', None, [], (480, 800, 1024)),
    'alev-yakin': ('cc/85b769.jpg', None, [], (480, 800, 1024)),
    'bakir-tesisat': ('cc/163c34.jpg', None, [], (480, 800, 1023)),
    'tesisat-baglantilari': ('cc/3d31eb.jpg', None, [], (480, 800, 972)),
    'dus-sicak-su': ('cc/6f4ff1.jpg', None, [], (480, 800, 1024)),
    'isinma-maliyeti': ('cc/fb8347.jpg', None, [], (480, 800, 1024)),
    'donmus-boru': ('cc/d728a5.jpg', None, [], (480, 800, 1024)),
    'buzlanmis-tesisat': ('cc/a27c4c.jpg', None, [], (480, 800, 1024)),
    'kis-apartman': ('cc/7608fb.jpg', None, [], (480, 800, 1024)),
    'karli-ev': ('cc/64c1ab.jpg', None, [], (480, 800, 1024)),
}


def retouch(img, rects):
    """Küçük logo/rozet alanlarını, çevresindeki dokuyla doğrusal geçiş yaparak temizler."""
    px = img.load()
    for (x0, y0, x1, y1) in rects:
        for y in range(y0, y1):
            l = px[max(x0 - 3, 0), y]
            r = px[min(x1 + 3, img.width - 1), y]
            for x in range(x0, x1):
                t = (x - x0) / max(1, (x1 - x0))
                px[x, y] = tuple(int(l[i] * (1 - t) + r[i] * t) for i in range(3))
        # dikey yönde de yumuşat
        region = img.crop((x0 - 4, y0 - 4, x1 + 4, y1 + 4)).filter(ImageFilter.GaussianBlur(1.6))
        img.paste(region, (x0 - 4, y0 - 4))
    return img


def prepare(path, own):
    img = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    if own:
        img = ImageOps.autocontrast(img, cutoff=0.6)
        img = ImageEnhance.Color(img).enhance(0.92)
    img = ImageEnhance.Contrast(img).enhance(1.03)
    return img


# Yapay zekâ ile üretilen görseller (Google Gemini): src/content/ai-gorseller.json
AI = {g['name']: (g['src'], g.get('box'), [], tuple(g.get('widths', (480, 800, 1200)))) for g in json.load(open(os.path.join(ROOT, 'src', 'content', 'ai-gorseller.json'), encoding='utf8'))}


def main():
    import sys
    only = None
    if '--sadece' in sys.argv:
        only = set(sys.argv[sys.argv.index('--sadece') + 1].split(','))
    mpath = os.path.join(OUT, 'manifest.json')
    old = json.load(open(mpath)) if os.path.exists(mpath) else {}
    if '--yeni' in sys.argv:  # yalnızca henüz işlenmemiş görseller (ör. yeni üretilen fotoğraflar)
        only = {k for k in list(OWN) + list(CC) + list(AI) if k not in old}
    # 3D görseller (scripts/3d/gorsel.py) bu betiğin listesinde değildir; kayıtları olduğu gibi korunur
    manifest = {k: v for k, v in old.items() if k not in OWN and k not in CC and k not in AI}
    for name, (src, box, rects, widths), own in [(k, v, True) for k, v in OWN.items()] + [(k, v, False) for k, v in CC.items()] + [(k, v, False) for k, v in AI.items()]:
        if only is not None and name not in only and name in old:
            manifest[name] = old[name]
            continue
        img = prepare(os.path.join(SRC, src), own)
        if rects:
            img = retouch(img, rects)
        if box:
            img = img.crop(box)
        if name.startswith('foto-'):  # içerik fotoğrafları: ortadan 3:2 kırpılır (sağlayıcılar farklı oran verebilir)
            W, H = img.size
            if W / H > 1.5:
                nw = round(H * 1.5); img = img.crop(((W - nw) // 2, 0, (W - nw) // 2 + nw, H))
            elif W / H < 1.5:
                nh = round(W / 1.5); img = img.crop((0, (H - nh) // 2, W, (H - nh) // 2 + nh))
        w0, h0 = img.size
        ws = sorted({min(w, w0) for w in widths})
        for w in ws:
            h = round(h0 * w / w0)
            out = img.resize((w, h), Image.LANCZOS)
            out.save(os.path.join(OUT, f'{name}-{w}.webp'), 'WEBP', quality=74, method=6)
            out.save(os.path.join(OUT, f'{name}-{w}.avif'), 'AVIF', quality=55)
        if not name.startswith('foto-'):  # içerik fotoğraflarının paylaşım JPEG'ine gerek yok
            jpg = img.copy()
            jpg.thumbnail((1200, 1200), Image.LANCZOS)
            jpg.save(os.path.join(OUT, f'{name}.jpg'), 'JPEG', quality=80, optimize=True, progressive=True)
        manifest[name] = {'w': w0, 'h': h0, 'widths': ws}
    json.dump(manifest, open(mpath, 'w'), indent=1)
    print(len(manifest), 'görsel hazırlandı')


if __name__ == '__main__':
    main()
