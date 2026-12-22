# Ana ekrandaki teknisyen katmanı: kaynak fotoğraftan (src/images-src/ai/hero/kapak-teknisyen.webp) kesilir ve gece ışığına uyarlanır.
#   python gece-usta.py <cikti.png> [--maske <maske.npy>]      (opencv, numpy, pillow, pymatting gerekir)
# Adımlar: elle çizilmiş kaba çokgen -> GrabCut -> kapalı biçim matting -> arka plan renginden arındırma -> ışık: soldan sıcak (alev), sağdan serin (pencere).
import os
import sys

import cv2
import numpy as np
from PIL import Image
from pymatting import estimate_alpha_cf, estimate_foreground_ml

KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
X0, Y0, X1, Y1 = 1340, 180, 2680, 1874   # kaynakta kırpılan alan
OLCEK = 0.8                              # çıktı: 1072 px en
DIS = [(26, 492), (130, 476), (131, 466), (170, 462), (165, 450), (166, 440), (185, 428), (215, 417), (250, 414), (285, 417), (300, 430), (318, 462), (335, 488), (366, 504),
       (410, 520), (470, 546), (520, 553), (560, 546), (600, 520), (640, 490), (664, 470), (668, 455), (640, 456), (600, 463), (575, 452), (569, 436), (574, 412), (558, 405), (556, 392), (546, 380),
       (540, 366), (515, 363), (510, 345), (520, 325), (527, 308), (507, 262), (514, 251), (520, 248), (522, 215), (526, 172), (506, 167), (497, 148), (499, 122), (520, 95), (560, 72), (620, 50),
       (680, 40), (740, 44), (790, 68), (820, 108), (838, 150), (841, 195), (832, 250), (826, 310), (836, 342), (858, 330), (882, 360), (890, 386), (922, 420), (997, 475), (1047, 545), (1080, 645),
       (1097, 745), (1105, 810), (1115, 920), (1130, 990), (1145, 1040), (1165, 1070), (1160, 1110), (1163, 1160), (1170, 1220), (1181, 1280), (1179, 1310), (1158, 1335), (1145, 1370), (1185, 1357),
       (1230, 1368), (1260, 1420), (1273, 1470), (1268, 1500), (1295, 1550), (1308, 1600), (1300, 1650), (1285, 1694), (565, 1694), (560, 1690), (400, 1655), (402, 1625), (415, 1602), (460, 1590),
       (522, 1573), (518, 1560), (500, 1520), (462, 1455), (400, 1355), (350, 1275), (310, 1200), (280, 1140), (272, 1100), (285, 1060), (330, 1030), (400, 1018), (500, 1020), (580, 1030), (640, 1042),
       (665, 1031), (697, 1055), (692, 1015), (678, 963), (590, 992), (530, 970), (450, 935), (380, 905), (310, 880), (260, 850), (244, 815), (243, 803), (205, 800), (150, 800), (115, 785), (95, 755),
       (90, 738), (75, 715), (50, 700), (46, 688), (60, 680), (100, 672), (88, 655), (98, 643), (160, 644), (190, 648), (254, 644), (255, 668), (215, 670), (240, 685), (283, 712), (330, 735), (370, 755),
       (440, 770), (520, 795), (560, 802), (600, 772), (640, 730), (640, 692), (560, 720), (540, 718), (470, 682), (400, 640), (345, 600), (303, 562), (290, 550), (255, 525), (232, 520), (222, 533),
       (196, 522), (176, 505), (172, 488), (132, 490), (27, 500)]
DELIK = [[(605, 1293), (670, 1325), (728, 1340), (715, 1370), (697, 1410), (670, 1370), (640, 1340)]]
KESIN = [((34, 496), (134, 480), 5)]     # tornavidanın ince ucu


def maskele(im):
    k = OLCEK
    h, w = im.shape[:2]
    pg = lambda p: (np.array(p, np.float32) * k).round().astype(np.int32)  # noqa: E731
    kaba = np.zeros((h, w), np.uint8)
    cv2.fillPoly(kaba, [pg(DIS)], 255)
    for d in DELIK:
        cv2.fillPoly(kaba, [pg(d)], 0)
    el = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1, 2 * n + 1))  # noqa: E731
    ic, dis = cv2.erode(kaba, el(9)), cv2.dilate(kaba, el(8))
    ic[-10:] = np.maximum(ic[-10:], cv2.erode(kaba, np.ones((1, 19), np.uint8))[-10:])
    for a, b, g in KESIN:
        cv2.line(ic, tuple(pg([a])[0].tolist()), tuple(pg([b])[0].tolist()), 255, max(2, round(g * k)))
    gc = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
    gc[kaba > 0] = cv2.GC_PR_FGD; gc[ic > 0] = cv2.GC_FGD; gc[dis == 0] = cv2.GC_BGD
    m0, m1 = np.zeros((1, 65)), np.zeros((1, 65))
    cv2.grabCut(cv2.cvtColor(im, cv2.COLOR_RGB2BGR), gc, None, m0, m1, 4, cv2.GC_INIT_WITH_MASK)
    kesin = np.isin(gc, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8) * 255
    kesin = cv2.morphologyEx(cv2.morphologyEx(kesin, cv2.MORPH_OPEN, el(1)) | ic, cv2.MORPH_CLOSE, el(2))
    n, et, ist, _ = cv2.connectedComponentsWithStats(kesin)          # yalnız büyük parça
    kesin = np.where(et == 1 + np.argmax(ist[1:, cv2.CC_STAT_AREA]), 255, 0).astype(np.uint8)
    tri = np.full((h, w), 0.5)
    tri[cv2.erode(kesin, el(4)) > 0] = 1; tri[cv2.dilate(kesin, el(4)) == 0] = 0
    sac = np.zeros((h, w), np.uint8)                                  # saç çizgisi: daha geniş belirsiz bant
    cv2.fillPoly(sac, [pg([(470, 20), (870, 20), (870, 330), (790, 330), (700, 60), (560, 90), (540, 180), (470, 190)])], 255)
    genis = (cv2.dilate(kesin, el(9)) > 0) & (cv2.erode(kesin, el(8)) == 0) & (sac > 0)
    tri[genis] = 0.5
    tri[-3:][kesin[-3:] > 0] = 1
    alfa = estimate_alpha_cf(im / 255.0, tri)
    return np.clip((alfa - 0.04) / 0.92, 0, 1)


def isikla(rgb, a):
    """Gece ışığı: alfa kabartmasından kenar yönü bulunur; sola bakan yüzler alevle ısınır, sağa bakanlar pencereden serin ışık alır."""
    h, w = a.shape
    lin = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
    X, Y = np.meshgrid(np.arange(w) / w, np.arange(h) / h)
    sol = np.zeros((h, w)); sag = np.zeros((h, w)); ust = np.zeros((h, w))
    for s, g in ((9, 0.42), (26, 0.34), (70, 0.30)):
        b = cv2.GaussianBlur(a, (0, 0), s, borderType=cv2.BORDER_REPLICATE)
        gx = cv2.Sobel(b, cv2.CV_64F, 1, 0, ksize=3) * s * 0.62; gy = cv2.Sobel(b, cv2.CV_64F, 0, 1, ksize=3) * s * 0.62
        sol += g * np.clip(gx, 0, 1); sag += g * np.clip(-gx, 0, 1); ust += g * np.clip(gy, 0, 1)
    lum = lin @ np.array([0.2126, 0.7152, 0.0722])
    kum = cv2.GaussianBlur(lum, (0, 0), 7)                            # kumaş kıvrımları ışığı kırsın
    yon = np.clip(cv2.Sobel(kum, cv2.CV_64F, 1, 0, ksize=3) * 26, -1, 1)
    yakin = np.exp(-((X - 0.02) / 0.62) ** 2) * np.exp(-((Y - 0.24) / 0.46) ** 2)  # aleve uzaklık
    taban = lin * np.array([0.205, 0.262, 0.385]) * 1.20
    sicak = np.clip(0.20 + 0.98 * sol + 0.25 * np.clip(yon, 0, 1), 0, 1.5) * yakin
    serin = np.clip(sag * 1.35 + 0.32 * ust + 0.12 * np.clip(-yon, 0, 1), 0, 1.6)
    out = taban + lin * sicak[..., None] * np.array([2.0, 1.0, 0.50]) + (lin + 0.030) * serin[..., None] * np.array([0.34, 0.56, 0.98]) * 0.92
    out += (sol ** 2 * yakin)[..., None] * np.array([0.060, 0.022, 0.006])
    out = np.clip(out, 0, None); out = out / (1 + out * 0.10)
    return np.clip(np.where(out <= 0.0031308, out * 12.92, 1.055 * np.maximum(out, 1e-9) ** (1 / 2.4) - 0.055), 0, 1)


if __name__ == '__main__':
    cikti = sys.argv[1]
    im = Image.open(os.path.join(KOK, 'src/images-src/ai/hero/kapak-teknisyen.webp')).convert('RGB').crop((X0, Y0, X1, Y1))
    im = np.asarray(im.resize((round((X1 - X0) * OLCEK), round((Y1 - Y0) * OLCEK)), Image.LANCZOS))
    yol = sys.argv[sys.argv.index('--maske') + 1] if '--maske' in sys.argv else None
    if yol and os.path.exists(yol):
        a, f = np.load(yol)['a'], np.load(yol)['f']
    else:
        a = maskele(im)
        f = estimate_foreground_ml(im / 255.0, a)
        if yol:
            np.savez_compressed(yol, a=a, f=f)
    r = isikla(np.clip(f, 0, 1), a)
    Image.fromarray((np.dstack([r, a]) * 255).round().astype(np.uint8), 'RGBA').save(cikti)
    print(cikti, r.shape)
