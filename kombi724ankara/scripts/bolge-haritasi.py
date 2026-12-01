#!/usr/bin/env python3
"""Hizmet bölgesi haritası: OpenStreetMap karolarından Ankara'nın 9 ilçesini kapsayan statik harita üretir.

Çıktılar:
  src/assets/harita/bolge-haritasi.webp    (harita görseli; -600 ve -900 sürümleriyle)
  src/assets/harita/bolge-haritasi.json    (sınırlar ve izdüşüm bilgisi; ilçe pinleri derlemede buna göre yerleştirilir)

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
N, S, W, E = 40.085, 39.745, 32.515, 33.0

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
    json.dump(meta, open(os.path.join(OUT, 'bolge-haritasi.json'), 'w'), indent=1)
    print('bolge-haritasi.webp', img.size, 'karo:', (tx1 - tx0 + 1) * (ty1 - ty0 + 1))

if __name__ == '__main__':
    sys.exit(main())
