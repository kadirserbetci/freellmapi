#!/usr/bin/env python3
"""Gerçek saha fotoğraflarını yapay zekâ destekli olarak iyileştirir; içeriğe dokunmaz.

Adımlar:
  1. Hafif gürültü giderme.
  2. ×2 süper çözünürlük, bir sinir ağı modeliyle (OpenCV dnn_superres): EDSR (yavaş, en iyi) ya da FSRCNN (hızlı).
     Görüntü parça parça büyütülür ve özgün boyuta geri indirilir. Böylece kenarlar netleşir,
     JPEG bozulmaları azalır, ölçü de değişmez: scripts/images.py içindeki kırpma kutuları geçerli kalır.
  3. Işık ve renk düzeltmesi:
     - beyaz dengesi kısmen nötrlenir;
     - L kanalında yerel kontrast (CLAHE) ve seviye ayarı yapılır;
     - doygunluk hafifçe artırılır ve hafif keskinleştirme uygulanır.

Hiçbir nesne eklenmez, silinmez ya da yeniden çizilmez. Özgün dosyalar src/images-src/orijinal/ klasöründe durur.

Kullanım (opencv-contrib-python-headless, numpy, pillow gerekir):
  python3 scripts/saha-iyilestir.py --model <EDSR_x2.pb> [--onbellek <klasör>] [ad1 ad2 ...]
  --onbellek: ağın çıktısı (yavaş adım) burada saklanır; renk ayarı değişince yeniden hesaplanmaz.
  Model: https://github.com/Saafke/EDSR_Tensorflow (models/EDSR_x2.pb) ya da
         https://github.com/Saafke/FSRCNN_Tensorflow (models/FSRCNN_x2.pb); tür dosya adından anlaşılır.
"""
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'images-src')
ORJ = os.path.join(SRC, 'orijinal')
ADLAR = ['saha-ariza', 'saha-bakim', 'saha-kontrol', 'saha-petek', 'saha-revizyon', 'saha-teknisyen',
         'saha-baca', 'saha-test', 'saha-esanjor', 'saha-fan', 'saha-acik', 'saha-anakart', 'saha-panel']


def buyut(sr, img, tile=160, pad=10):
    h, w = img.shape[:2]
    out = np.zeros((h * 2, w * 2, 3), np.uint8)
    for y in range(0, h, tile):
        for x in range(0, w, tile):
            y0, x0 = max(y - pad, 0), max(x - pad, 0)
            y1, x1 = min(y + tile + pad, h), min(x + tile + pad, w)
            up = sr.upsample(img[y0:y1, x0:x1])
            hh, ww = min(tile, h - y) * 2, min(tile, w - x) * 2
            ty, tx = (y - y0) * 2, (x - x0) * 2
            out[y * 2:y * 2 + hh, x * 2:x * 2 + ww] = up[ty:ty + hh, tx:tx + ww]
    return out


def ton(img):
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB).astype(np.float32)
    f32 = np.float32
    L, a, b = cv2.split(lab)
    # Beyaz dengesi: renk kaymasının %35'i giderilir (tamamen nötrlemek ortamın sıcaklığını öldürür)
    a -= (a.mean() - 128) * 0.35
    b -= (b.mean() - 128) * 0.35
    # Seviye: %0,6 ve %99,6 dilimleri 4..250 aralığına yayılır
    lo, hi = (f32(v) for v in np.percentile(L, (0.6, 99.6)))
    L = np.clip((L - lo) * f32(246.0 / max(hi - lo, 1)) + f32(4), 0, 255).astype(f32)
    # Yerel kontrast (CLAHE), %65 karışım
    cl = cv2.createCLAHE(clipLimit=1.7, tileGridSize=(8, 8)).apply(L.astype(np.uint8)).astype(np.float32)
    L = (L * f32(0.35) + cl * f32(0.65)).astype(f32)
    # Hafif S eğrisi: orta tonlarda kontrast
    x = L / f32(255)
    L = (f32(255) * (x - f32(0.11) * np.sin(f32(2 * np.pi) * x) / f32(2 * np.pi))).astype(f32)
    lab = np.clip(cv2.merge([L, a.astype(f32), b.astype(f32)]), 0, 255).astype(np.uint8)
    img = cv2.cvtColor(lab, cv2.COLOR_LAB2BGR)
    # Doygunluk: az doygun piksellere daha çok (vibrance)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)
    s = hsv[..., 1] / 255.0
    hsv[..., 1] = np.clip((s + 0.18 * s * (1 - s)) * 255, 0, 255)
    img = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    # Hafif keskinleştirme
    blur = cv2.GaussianBlur(img, (0, 0), 1.1)
    return cv2.addWeighted(img, 1.35, blur, -0.35, 0)


def main():
    args = sys.argv[1:]
    model = args[args.index('--model') + 1]
    secenek = {'--model', '--onbellek'}
    onbellek = args[args.index('--onbellek') + 1] if '--onbellek' in args else None
    adlar = [a for i, a in enumerate(args) if a not in secenek and (i == 0 or args[i - 1] not in secenek)] or ADLAR
    sr = cv2.dnn_superres.DnnSuperResImpl_create()
    sr.readModel(model)
    sr.setModel('fsrcnn' if 'fsrcnn' in os.path.basename(model).lower() else 'edsr', 2)
    os.makedirs(ORJ, exist_ok=True)
    for ad in adlar:
        kaynak = os.path.join(ORJ, ad + '.jpg')
        if not os.path.exists(kaynak):  # ilk çalıştırma: özgün dosya arşive alınır
            os.replace(os.path.join(SRC, ad + '.jpg'), kaynak)
        pil = ImageOps.exif_transpose(Image.open(kaynak)).convert('RGB')
        img = cv2.cvtColor(np.asarray(pil), cv2.COLOR_RGB2BGR)
        h, w = img.shape[:2]
        ara = os.path.join(onbellek, ad + '-sr.png') if onbellek else None
        if ara and os.path.exists(ara):
            img = cv2.imread(ara)
        else:
            img = cv2.fastNlMeansDenoisingColored(img, None, 3, 3, 7, 21)
            img = buyut(sr, img)
            img = cv2.resize(img, (w, h), interpolation=cv2.INTER_AREA)
            if ara:
                os.makedirs(onbellek, exist_ok=True)
                cv2.imwrite(ara, img)
        img = ton(img)
        cikti = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
        cikti.thumbnail((2000, 2000), Image.LANCZOS)  # depoda en fazla 2000 px; sitede en geniş 1600 px kullanılır
        cikti.save(os.path.join(SRC, ad + '.jpg'), quality=92, optimize=True)
        print('iyileştirildi:', ad, f'{w}x{h}')


if __name__ == '__main__':
    main()
