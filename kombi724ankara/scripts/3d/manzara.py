# Ana ekrandaki pencereden görünen gece manzarası: Ankara Kalesi, Atakule ve ışıklı bloklar (yalnız silüet, PIL ile çizilir).
#   python3 scripts/3d/manzara.py <klasor>   ->  <klasor>/manzara.png
import math
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter

B = 1500                      # 30 birimlik kare görünüm: 1 birim = 50 px
PX = B / 30
rs = random.Random(6)
KX = 12.6                     # kale tepesinin yatay kayması (sağ camda görünür)


def y(z):                     # z: 0 (alt) – 30 (üst)
    return B - z * PX


def gradyan(duraklar):
    im = Image.new('RGB', (1, B))
    for i in range(B):
        t = 1 - i / B
        for (a, ca), (b, cb) in zip(duraklar, duraklar[1:]):
            if a <= t <= b:
                k = (t - a) / (b - a)
                im.putpixel((0, i), tuple(round(p + (q - p) * k) for p, q in zip(ca, cb)))
                break
    return im.resize((B, B))


gok = gradyan([(0, (150, 86, 60)), (0.17, (128, 80, 72)), (0.26, (66, 76, 112)), (0.42, (30, 54, 98)), (0.7, (14, 32, 66)), (1, (7, 18, 40))])
c = ImageDraw.Draw(gok)
for _ in range(70):           # yıldızlar
    X, Z = rs.uniform(0, B), rs.uniform(17, 30)
    g = rs.randint(60, 140); c.ellipse((X - 1, y(Z) - 1, X + 1, y(Z) + 1), fill=(g, g + 12, g + 30))

isik = Image.new('RGB', (B, B))
q = ImageDraw.Draw(isik)


def bina(x0, w, h, ton, taban=0, pencere=0.45):
    c.rectangle((x0 * PX, y(taban + h), (x0 + w) * PX, B), fill=ton)
    if rs.random() < 0.5:     # çatı ekleri
        a = x0 + w * rs.uniform(0.15, 0.6); c.rectangle((a * PX, y(taban + h + 0.35), (a + w * 0.22) * PX, y(taban + h)), fill=ton)
    satir, sutun = int(h / 0.52), int(w / 0.40)
    for i in range(satir):
        for k in range(sutun):
            if rs.random() < pencere:
                X, Z = x0 + 0.14 + k * 0.40, taban + h - 0.40 - i * 0.52
                if Z < taban + 0.3 or X + 0.26 > x0 + w:
                    continue
                r = rs.choice([(255, 196, 120), (255, 214, 150), (255, 170, 92), (210, 226, 255)])
                s = rs.uniform(0.35, 1)
                q.rectangle((X * PX, y(Z), (X + 0.15) * PX, y(Z - 0.20)), fill=tuple(int(v * s) for v in r))


# uzak sıra
x = -0.5
while x < 30:
    w = rs.uniform(1.2, 2.6); bina(x, w, rs.uniform(4.6, 7.8), (22, 34, 62), pencere=0.22); x += w * rs.uniform(0.8, 1.05)

# kale tepesi: sırt boyunca sıralanan beşgen burçlar, aşağıdan aydınlatılmış surlar
def sirt(a):
    return 5.0 + 4.6 * math.exp(-((a - 6.6 - KX) / 4.2) ** 2)


c.polygon([(-PX, B)] + [(i * 0.25 * PX, y(sirt(i * 0.25))) for i in range(0, 124)] + [(31 * PX, B)], fill=(15, 25, 47))


def sur(x0, x1, z0, z1, ton):
    """Aşağıdan yukarı sönen sıcak ışık."""
    n = 26
    for i in range(n):
        t = i / (n - 1); k = (1 - t) ** 1.25
        r = tuple(int((d + (p - d) * k) * ton) for p, d in zip((226, 150, 84), (56, 46, 54)))
        c.rectangle((x0 * PX, y(z0 + (z1 - z0) * (i + 1) / n), x1 * PX, y(z0 + (z1 - z0) * i / n)), fill=r)


a = 2.2 + KX
while a < 11.4 + KX:
    z0 = sirt(a + 0.3) - 0.55
    sur(a - 0.05, a + 0.62, z0, z0 + 1.15, 0.72)                      # beden duvarı
    sur(a + 0.10, a + 0.30, z0 - 0.08, z0 + 1.62, 0.62); sur(a + 0.30, a + 0.50, z0 - 0.08, z0 + 1.62, 1.0)  # burcun iki yüzü
    a += 0.62
for x0, x1, h, t in ((5.5, 6.35, 3.1, 0.66), (6.35, 7.35, 3.1, 0.98), (7.35, 8.3, 2.5, 0.82)):  # iç kale
    x0, x1 = x0 + KX, x1 + KX
    sur(x0, x1, sirt(6.6 + KX) - 0.2, sirt(6.6 + KX) + h - 0.5, t)
    n = 4
    for i in range(n):
        w = (x1 - x0) / (2 * n - 1); X = x0 + 2 * i * w
        c.rectangle((X * PX, y(sirt(6.6 + KX) + h - 0.34), (X + w) * PX, y(sirt(6.6 + KX) + h - 0.5)), fill=(int(56 * t), int(46 * t), int(54 * t)))
dz = sirt(6.6 + KX) + 2.6
c.line(((6.4 + KX) * PX, y(dz), (6.4 + KX) * PX, y(dz + 1.7)), fill=(150, 150, 165), width=3)
c.polygon([((X + KX) * PX, y(dz + Z)) for X, Z in ((6.42, 1.7), (6.95, 1.62), (7.45, 1.68), (7.43, 0.98), (6.95, 0.92), (6.42, 1.0))], fill=(178, 24, 32))

# Atakule
ax = 8.3
c.polygon([((ax - 0.42) * PX, y(3)), ((ax - 0.27) * PX, y(15.4)), ((ax + 0.27) * PX, y(15.4)), ((ax + 0.42) * PX, y(3))], fill=(52, 66, 98))
c.polygon([((ax - 0.27) * PX, y(15.0)), ((ax - 1.35) * PX, y(16.1)), ((ax - 1.45) * PX, y(16.9)), ((ax + 1.45) * PX, y(16.9)), ((ax + 1.35) * PX, y(16.1)), ((ax + 0.27) * PX, y(15.0))], fill=(62, 78, 112))
c.rectangle(((ax - 1.15) * PX, y(17.5), (ax + 1.15) * PX, y(16.9)), fill=(46, 60, 92))
c.pieslice(((ax - 0.95) * PX, y(18.55), (ax + 0.95) * PX, y(16.65)), 180, 360, fill=(70, 88, 124))
c.polygon([((ax - 0.10) * PX, y(18.4)), (ax * PX, y(21.2)), ((ax + 0.10) * PX, y(18.4))], fill=(96, 112, 146))
for k in range(15):
    X = ax - 1.32 + k * 2.64 / 14; q.ellipse((X * PX - 4, y(16.62) - 4, X * PX + 4, y(16.62) + 4), fill=(255, 190, 110))
for k in range(12):
    X = ax - 1.05 + k * 2.1 / 11; q.rectangle((X * PX - 4, y(17.34), X * PX + 4, y(17.08)), fill=(255, 224, 170))
q.ellipse((ax * PX - 5, y(21.2) - 5, ax * PX + 5, y(21.2) + 5), fill=(255, 60, 40))
q.line(((ax - 0.0) * PX, y(4), (ax - 0.0) * PX, y(15)), fill=(60, 74, 112), width=5)

# yakın sıra
x = -0.8
while x < 30:
    w = rs.uniform(2.2, 4.0); bina(x, w, rs.uniform(2.6, 5.6), (10, 18, 37), pencere=0.42); x += w * rs.uniform(0.85, 1.1)

# alan derinliği: ışıklar yayılır, bütün manzara hafif bulanıktır
im = ImageChops.screen(gok, isik)
im = ImageChops.screen(im, isik.filter(ImageFilter.GaussianBlur(7)))
im = ImageChops.screen(im.filter(ImageFilter.GaussianBlur(2.6)), isik.filter(ImageFilter.GaussianBlur(20)))
im.save(sys.argv[1].rstrip('/') + '/manzara.png'); print('manzara', im.size)
