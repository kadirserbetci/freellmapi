"""Düz stüdyo fonunda çekilmiş ürün fotoğrafını dekupe eder (saydam PNG).

Kullanım:
  uv run --no-project --with opencv-python-headless --with pymatting --with pillow \
      python -I scripts/dekupaj.py <girdi> <cikti.png> [--yukseklik 480]

Yöntem (harici model indirmez):
1. Fon rengi, kenar şeridindeki piksellerden ikinci dereceden bir yüzeyle modellenir (yumuşak geçişli fonlar için).
2. Lab uzayında fona uzaklık; kesin fon / olası fon / olası nesne / kesin nesne başlangıç maskesi.
3. OpenCV GrabCut ile maske iyileştirilir; küçük parçalar atılır, küçük delikler kapatılır.
4. Kenar bandında closed-form matting (pymatting) ile yumuşak alfa; renkler fondan arındırılır.
5. Nesneye göre kırpılır ve istenen yüksekliğe ölçeklenir.
"""

import sys

import cv2
import numpy as np
from PIL import Image
from pymatting import estimate_alpha_cf, estimate_foreground_ml

args = [a for a in sys.argv[1:] if not a.startswith("--")]
girdi, cikti = args[0], args[1]
hedef_y = int(sys.argv[sys.argv.index("--yukseklik") + 1]) if "--yukseklik" in sys.argv else 480

img = cv2.imread(girdi, cv2.IMREAD_COLOR)
if img is None:
    sys.exit(f"Okunamadı: {girdi}")
h0, w0 = img.shape[:2]
olcek = min(1.0, 1024 / max(h0, w0))
img = cv2.resize(img, (round(w0 * olcek), round(h0 * olcek)), interpolation=cv2.INTER_AREA) if olcek < 1 else img
h, w = img.shape[:2]
lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB).astype(np.float32)

# 1. Fon modeli: kenar şeridi + ikinci dereceden yüzey (her kanal için)
b = max(6, int(0.035 * min(h, w)))
kenar = np.zeros((h, w), bool)
kenar[:b, :] = kenar[-b:, :] = True
kenar[:, :b] = kenar[:, -b:] = True
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
xn, yn = xx / w - 0.5, yy / h - 0.5
A = np.stack([np.ones_like(xn), xn, yn, xn * xn, yn * yn, xn * yn], -1)
fon = np.zeros_like(lab)
for k in range(3):
    katsayi, *_ = np.linalg.lstsq(A[kenar], lab[..., k][kenar], rcond=None)
    fon[..., k] = A @ katsayi
fark = lab - fon
# Lab'de L 0..255 ölçeğinde; renk farkını biraz daha ağır say (gölge çoğunlukla yalnızca L'yi düşürür)
uzaklik = np.sqrt((0.7 * fark[..., 0]) ** 2 + (1.4 * fark[..., 1]) ** 2 + (1.4 * fark[..., 2]) ** 2)
kenar_gurultu = np.percentile(uzaklik[kenar], 99)

# Yerel kontrast: düz fonda düşük, nesne kenarlarında ve dokuda yüksek (beyaz cihaz + beyaz fon için)
gri = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
gradyan = cv2.magnitude(cv2.Sobel(gri, cv2.CV_32F, 1, 0, ksize=3), cv2.Sobel(gri, cv2.CV_32F, 0, 1, ksize=3))
gradyan = cv2.GaussianBlur(gradyan, (0, 0), 2)

# Yer gölgesi: fondan yalnızca biraz daha koyu, rengi fonla aynı ve kenarları yumuşak bölgeler.
renk_farki = np.sqrt(fark[..., 1] ** 2 + fark[..., 2] ** 2)
# Sobel büyüklüğü: keskin nesne kenarında ~100+, yumuşak gölge geçişinde ~10'un altında.
gradyan_esik = max(np.percentile(gradyan[kenar], 99.5) * 1.5, 24.0)
golge = (fark[..., 0] < -2) & (fark[..., 0] > -110) & (renk_farki < 7) & (gradyan < 18.0)

# 2. Başlangıç maskesi
esik = max(10.0, kenar_gurultu * 1.6)
aday = ((uzaklik > esik) & ~golge) | (gradyan > gradyan_esik)
aday = cv2.morphologyEx(aday.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
# Kapalı bölgeleri doldur (beyaz gövde içindeki düz alanlar)
dolu = aday.copy()
tasma = np.zeros((h + 2, w + 2), np.uint8)
cv2.floodFill(dolu, tasma, (0, 0), 1)
aday = aday | (1 - dolu)

gc = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
gc[uzaklik < max(4.0, kenar_gurultu)] = cv2.GC_BGD
gc[golge & ~aday.astype(bool)] = cv2.GC_BGD
gc[kenar] = cv2.GC_BGD
gc[aday.astype(bool)] = cv2.GC_PR_FGD
cekirdek = cv2.erode(aday, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25)))
gc[cekirdek.astype(bool)] = cv2.GC_FGD

# 3. GrabCut
bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
cv2.grabCut(img, gc, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
maske = ((gc == cv2.GC_FGD) | (gc == cv2.GC_PR_FGD)).astype(np.uint8)
maske[golge & ~aday.astype(bool)] = 0
maske = cv2.morphologyEx(maske, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))

# Küçük parçaları at, küçük delikleri kapat (büyük delikler, ör. hortum halkasının içi, fon olarak kalır)
n, etiket, ist, _ = cv2.connectedComponentsWithStats(maske, 8)
if n > 1:
    en_buyuk = ist[1:, cv2.CC_STAT_AREA].max()
    tut = [i for i in range(1, n) if ist[i, cv2.CC_STAT_AREA] >= 0.04 * en_buyuk]
    maske = np.isin(etiket, tut).astype(np.uint8)
ters = 1 - maske
n, etiket, ist, _ = cv2.connectedComponentsWithStats(ters, 4)
for i in range(1, n):
    x, y, ww, hh, alan = ist[i]
    kenara_degiyor = x == 0 or y == 0 or x + ww == w or y + hh == h
    if not kenara_degiyor and alan < 0.004 * h * w:
        maske[etiket == i] = 1

# 4. Yumuşak alfa: kenar bandında matting
bant = max(3, int(0.006 * max(h, w)))
ic = cv2.erode(maske, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * bant + 1, 2 * bant + 1)))
dis = cv2.dilate(maske, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * bant + 1, 2 * bant + 1)))
trimap = np.where(ic > 0, 1.0, np.where(dis > 0, 0.5, 0.0))
rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB).astype(np.float64) / 255
alfa = np.clip(estimate_alpha_cf(rgb, trimap), 0, 1)
on = np.clip(estimate_foreground_ml(rgb, alfa), 0, 1)

# 5. Kırp ve ölçekle
ys, xs = np.where(alfa > 0.04)
pay = int(0.015 * max(h, w))
y0, y1 = max(0, ys.min() - pay), min(h, ys.max() + 1 + pay)
x0, x1 = max(0, xs.min() - pay), min(w, xs.max() + 1 + pay)
rgba = np.dstack([on, alfa])[y0:y1, x0:x1]
sonuc = Image.fromarray((rgba * 255).round().astype(np.uint8), "RGBA")
if sonuc.height > hedef_y:
    sonuc = sonuc.resize((round(sonuc.width * hedef_y / sonuc.height), hedef_y), Image.LANCZOS)
sonuc.save(cikti, optimize=True)
print(f"{cikti}: {sonuc.width}×{sonuc.height}, nesne alanı %{100 * maske.mean():.1f}, fon gürültüsü {kenar_gurultu:.1f}")
