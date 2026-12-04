#!/usr/bin/env python3
"""Hizmet bölgesi haritası: OpenStreetMap karolarından Ankara'nın 9 ilçesini kapsayan statik harita üretir.

Çıktılar:
  src/assets/harita/bolge-haritasi.webp    (harita görseli; -600 ve -900 sürümleriyle)
  src/assets/harita/bolge-haritasi.json    (çerçeve, izdüşüm, ilçe sınırı yolları, genel hizmet sınırı ve etiket yerleri)

İlçe sınırları: src/assets/harita/ilceler.geojson (OpenStreetMap, ODbL; resmî sınır değildir).
Etiketler eşit genişliktedir; genişlik, her ilçenin içine sığabilen en geniş etikete göre seçilir ve her etiket
kendi ilçesinin sınırları içinde, merkez etiketiyle çakışmayacak noktaya yerleştirilir. Gereken: pip install shapely numpy

Harita verisi © OpenStreetMap katkıda bulunanlar (ODbL). Karo kullanım kuralı gereği bir kez indirilir,
indirilen karolar scratch klasöründe önbellekte tutulur. Kullanım: python3 scripts/bolge-haritasi.py
"""
import json, math, os, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src/assets/harita')
CACHE = os.path.join(tempfile.gettempdir(), 'osm-karo-onbellek')
Z = 12
# Kuzey, güney, batı, doğu sınırları: Sincan'dan Mamak'a, Pursaklar'dan Gölbaşı'na
N, S, W, E = 40.215, 39.62, 32.39, 33.185
MERKEZ = (40.0119148, 32.8632261)  # config.mjs site.geo ile aynı olmalı (derlemede denetlenir)
ORAN = 0.2  # etiket yüksekliği / genişliği

def px(lat, lng):
    n = 2 ** Z * 256
    x = (lng + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x, y

def main():
    os.makedirs(CACHE, exist_ok=True)
    x0, y0 = px(N, W)
    x1, y1 = px(S, E)
    tx0, ty0, tx1, ty1 = int(x0 // 256), int(y0 // 256), int(x1 // 256), int(y1 // 256)
    canvas = Image.new('RGB', ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256), 'white')
    for tx in range(tx0, tx1 + 1):
        for ty in range(ty0, ty1 + 1):
            f = os.path.join(CACHE, f'{Z}-{tx}-{ty}.png')
            if not os.path.exists(f):
                subprocess.run(['curl', '-sf', '-m', '25', '-A', 'KombiSiteBuild/1.0 (one-off static service-area map)',
                                '-o', f, f'https://tile.openstreetmap.org/{Z}/{tx}/{ty}.png'], check=True)
            canvas.paste(Image.open(f).convert('RGB'), ((tx - tx0) * 256, (ty - ty0) * 256))
    crop = (round(x0 - tx0 * 256), round(y0 - ty0 * 256), round(x1 - tx0 * 256), round(y1 - ty0 * 256))
    img = canvas.crop(crop)
    w = 1200
    img = img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
    img.save(os.path.join(OUT, 'bolge-haritasi.webp'), 'WEBP', quality=76, method=6)
    # Küçük ekranlar ve ilçe sayfası hero'su için hafif sürümler (srcset)
    for vw in (600, 900):
        img.resize((vw, round(img.height * vw / img.width)), Image.LANCZOS).save(
            os.path.join(OUT, f'bolge-haritasi-{vw}.webp'), 'WEBP', quality=74, method=6)
    meta = {'zoom': Z, 'north': N, 'south': S, 'west': W, 'east': E, 'width': img.width, 'height': img.height,
            'attribution': '© OpenStreetMap katkıda bulunanlar (ODbL)'}
    meta.update(katmanlar(img.width, img.height))
    json.dump(meta, open(os.path.join(OUT, 'bolge-haritasi.json'), 'w'), indent=1)
    print('bolge-haritasi.webp', img.size, 'karo:', (tx1 - tx0 + 1) * (ty1 - ty0 + 1))

def katmanlar(Wp, Hp):
    """İlçe sınırı yolları, genel sınır ve eşit genişlikte etiketlerin yerleri (piksel uzayı: Wp × Hp)."""
    import numpy as np
    from shapely.geometry import shape, box, Polygon, MultiPolygon
    from shapely.ops import unary_union, polylabel
    from PIL import ImageDraw
    my = lambda lat: math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))
    def pr(lng, lat):
        return ((lng - W) / (E - W) * Wp, (my(N) - my(lat)) / (my(N) - my(S)) * Hp)
    def proj(g):
        polys = [g] if g.geom_type == 'Polygon' else list(g.geoms)
        return unary_union([Polygon([pr(*c) for c in p.exterior.coords], [[pr(*c) for c in r.coords] for r in p.interiors]) for p in polys])
    def yol(g):
        polys = [g] if g.geom_type == 'Polygon' else [x for x in g.geoms if x.geom_type == 'Polygon']
        d = ''
        for p in polys:
            for ring in [p.exterior, *p.interiors]:
                c = [f'{x:.1f} {y:.1f}' for x, y in ring.coords[:-1]]
                d += 'M' + 'L'.join(c) + 'Z'
        return d.replace('.0 ', ' ').replace('.0L', 'L').replace('.0Z', 'Z')
    gj = json.load(open(os.path.join(OUT, 'ilceler.geojson'), encoding='utf-8'))
    cerceve = box(0, 0, Wp, Hp)
    ic = box(8, 8, Wp - 8, Hp - 8)
    ilce = {f['properties']['slug']: proj(shape(f['geometry'])) for f in gj['features']}
    birlesik = unary_union([g.buffer(2) for g in ilce.values()]).buffer(-2)
    sx, sy = pr(MERKEZ[1], MERKEZ[0])
    def maske(g):
        im = Image.new('L', (Wp, Hp), 0); dr = ImageDraw.Draw(im)
        for p in ([g] if g.geom_type == 'Polygon' else [x for x in g.geoms if x.geom_type == 'Polygon']):
            dr.polygon(list(p.exterior.coords), fill=1)
            for r in p.interiors: dr.polygon(list(r.coords), fill=0)
        return np.array(im, dtype=np.int32)
    yon = 'sag'
    def merkez_kutu(pw):  # "Merkezimiz" etiketi noktanın sağına, soluna ya da altına yazılır
        ph = pw * ORAN
        if yon == 'sag': return box(sx - ph * .9, sy - ph * .9, sx + pw + ph * .3, sy + ph * .9)
        if yon == 'sol': return box(sx - pw - ph * .3, sy - ph * .9, sx + ph * .9, sy + ph * .9)
        return box(sx - pw / 2, sy - ph * .9, sx + pw / 2, sy + ph * 2.2)
    def uygun(m, pw):  # m maskesinde pw × ph etiketin sığabileceği merkez noktaları
        w, h = int(pw), int(pw * ORAN) + 1
        I = np.pad(m.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
        t = I[h:, w:] - I[:-h, w:] - I[h:, :-w] + I[:-h, :-w]
        ys, xs = np.nonzero(t == w * h)
        return xs + w / 2, ys + h / 2
    def alanlar(pw):
        return {k: maske(g.intersection(ic).difference(merkez_kutu(pw).buffer(6))) for k, g in ilce.items()}
    def en_genis():
        lo, hi = 40, 400
        while hi - lo > 2:
            mid = (lo + hi) / 2
            A = alanlar(mid)
            if all(len(uygun(m, mid)[0]) for m in A.values()): lo = mid
            else: hi = mid
        return lo
    sonuc = {}
    for y in ('sag', 'sol', 'alt'):
        yon = y; sonuc[y] = en_genis()
    yon = max(sonuc, key=sonuc.get); lo = sonuc[yon]
    print('merkez etiketi yönü:', sonuc, '→', yon)
    pw = lo * 0.9  # kenarlara pay
    A = alanlar(pw)
    etiket = {}
    for k, m in A.items():
        xs, ys = uygun(m, pw)
        bolge = ilce[k].intersection(ic).difference(merkez_kutu(pw).buffer(6))
        if bolge.geom_type != 'Polygon': bolge = max(bolge.geoms, key=lambda g: g.area)
        hedef = polylabel(bolge, 1)
        i = int(np.argmin((xs - hedef.x) ** 2 + (ys - hedef.y) ** 2))
        etiket[k] = {'x': round(xs[i] / Wp * 100, 2), 'y': round(ys[i] / Hp * 100, 2)}
    # Dar haritalar için numaralı işaretler: ilçenin içine çizilebilen en büyük dairenin merkezi
    nokta = {}
    for k, g in ilce.items():
        b = g.intersection(ic).difference(box(sx - 14, sy - 14, sx + 14, sy + 14))
        if b.geom_type != 'Polygon': b = max(b.geoms, key=lambda x: x.area)
        q = polylabel(b, 1)
        nokta[k] = {'x': round(q.x / Wp * 100, 2), 'y': round(q.y / Hp * 100, 2), 'r': round(b.exterior.distance(q) / Wp * 100, 2)}
    print('etiket genişliği:', round(pw), 'px /', Wp)
    return {
        'etiketGenislik': round(pw / Wp * 100, 2), 'etiketOran': ORAN,
        'merkez': {'x': round(sx / Wp * 100, 2), 'y': round(sy / Hp * 100, 2)},
        'etiketler': etiket, 'merkezYon': yon, 'noktalar': nokta,
        'ilceYollari': {k: yol(g.intersection(cerceve.buffer(4)).simplify(1.0)) for k, g in ilce.items()},
        'genelSinir': yol(birlesik.intersection(cerceve.buffer(4)).simplify(1.0)),
        'sinirKaynagi': gj['attribution'],
    }

if __name__ == '__main__':
    sys.exit(main())
