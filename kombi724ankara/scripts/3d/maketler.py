# Dokuz ilçenin 3D maketleri: gerçek ilçe sınırı kalın bir tabla olur; üstünde o ilçeyi anlatan küçük yapılar durur.
#   python maketler.py <doku-klasoru> <ilçe> [ornek] [olcek]
# Sınırlar src/assets/harita/bolge-haritasi.json dosyasından gelir (kuzey arkada). Yapılar temsilîdir; dokular esya-doku.cjs çıktısıdır.
import json
import math
import os
import random
import sys
import time

import bpy  # bmesh ve mathutils bpy ile gelir: önce yüklenir
import bmesh
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import esyalar as E  # noqa: E402
import kombi  # noqa: E402
import studyo  # noqa: E402
from geometri import Parca, T, kalip, kutu, nesneye, silindir, supur, torna, yuvarlak_dortgen  # noqa: E402

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
HARITA = os.environ.get('HARITA') or os.path.join(KOK, 'src/assets/harita/bolge-haritasi.json')
Z0 = 1.2          # tablanın üst yüzü
EN, DERIN = 9.6, 6.9
RENK = {
    'cim': ((0.115, 0.235, 0.060), 0.0, 0.8), 'cim2': ((0.185, 0.330, 0.085), 0.0, 0.8), 'agac1': ((0.022, 0.120, 0.040), 0.0, 0.7), 'agac2': ((0.062, 0.190, 0.040), 0.0, 0.7), 'agac_govde': ((0.15, 0.075, 0.035), 0.0, 0.7),
    'tas': ((0.44, 0.315, 0.180), 0.0, 0.8), 'tas2': ((0.32, 0.225, 0.125), 0.0, 0.8), 'kiremit': ((0.46, 0.070, 0.018), 0.0, 0.55), 'siva': ((0.72, 0.655, 0.545), 0.0, 0.6), 'dam': ((0.56, 0.60, 0.65), 0.0, 0.6),
    'asfalt': ((0.075, 0.095, 0.13), 0.0, 0.7), 'kaldirim': ((0.52, 0.55, 0.60), 0.0, 0.7), 'su': ((0.008, 0.115, 0.30), 0.0, 0.07), 'kum': ((0.72, 0.60, 0.42), 0.0, 0.8), 'pencere': ((0.02, 0.055, 0.13), 0.0, 0.15),
}


def malzeme_ekle(mlz):
    for ad, (c, metal, puruz) in RENK.items():
        m = bpy.data.materials.new(ad); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = puruz
        if ad == 'su':
            b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = 0.03
        mlz[ad] = m
    for i in (1, 2, 3):
        E.dokulu(mlz, f'cephe{i}', f'cephe-{i}', 0.25 if i == 2 else 0.5, 0, 0.6 if i == 2 else 0)
    E.dokulu(mlz, 'bayrak', 'bayrak', 0.6)


# ------------------------------------------------------------------ sınır
def sinir(ad, olcek, don):
    d = json.load(open(HARITA))['ilceYollari'][ad]
    yollar = []
    for parca in d.replace('Z', ' ').split('M')[1:]:
        yollar.append([tuple(map(float, q.split())) for q in parca.replace('L', ',').split(',') if q.strip()])
    p = max(yollar, key=len)
    if p[0] == p[-1]:
        p = p[:-1]
    xs, ys = [q[0] for q in p], [q[1] for q in p]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    k = min(EN / (max(xs) - min(xs)), DERIN / (max(ys) - min(ys)))
    c, q2 = math.cos(math.radians(don)) * olcek, math.sin(math.radians(don)) * olcek
    p = [((x - cx) * k, -(y - cy) * k) for x, y in p]
    p = [(x * c - y * q2, x * q2 + y * c) for x, y in p]
    # Douglas–Peucker: küçük girintiler pah hesabını bozar
    def dp(q, e):
        if len(q) < 3:
            return q
        a, b = Vector(q[0]), Vector(q[-1]); u = b - a; L = u.length or 1e-9
        m, i = max((abs((Vector(c) - a).cross(u)) / L if L > 1e-6 else (Vector(c) - a).length, i) for i, c in enumerate(q[1:-1], 1))
        return dp(q[:i + 1], e)[:-1] + dp(q[i:], e) if m > e else [q[0], q[-1]]
    n = len(p) // 2
    p = dp(p[:n + 1], 0.05)[:-1] + dp(p[n:] + p[:1], 0.05)[:-1]
    if sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1])) < 0:
        p.reverse()
    return p


class Alan:
    """İlçe tablası üzerinde yerleşim: nesneler sınırın içinde ve birbirinden uzak kalır."""

    def __init__(self, p, tohum):
        self.p = p; self.dolu = []; self.r = random.Random(tohum)

    def ic(self, x, y):
        c = False
        for (x0, y0), (x1, y1) in zip(self.p, self.p[1:] + self.p[:1]):
            if (y0 > y) != (y1 > y) and x < (x1 - x0) * (y - y0) / (y1 - y0) + x0:
                c = not c
        return c

    def sigar(self, x, y, r):
        return all(self.ic(x + r * math.cos(a), y + r * math.sin(a)) for a in [math.tau * i / 12 for i in range(12)])

    def serp(self, adet, r, dene=700):
        out = []
        for _ in range(dene):
            if len(out) >= adet:
                break
            x, y = self.r.uniform(-EN / 2, EN / 2), self.r.uniform(-DERIN / 2, DERIN / 2)
            if self.sigar(x, y, r * 1.1) and all(math.hypot(x - a, y - b) > r + c for a, b, c in self.dolu):
                self.dolu.append((x, y, r)); out.append((x, y))
        return out

    def isin(self, x, y, aci):
        """(x, y) noktasından verilen yönde sınıra kadar gider."""
        a = math.radians(aci); t = 0
        while self.ic(x + (t + 0.05) * math.cos(a), y + (t + 0.05) * math.sin(a)) and t < 20:
            t += 0.05
        return x + (t - 0.1) * math.cos(a), y + (t - 0.1) * math.sin(a)


# ------------------------------------------------------------------ küçük yapılar (tabanı z = 0)
def blok(p, x, y, w, d, h, c=1, rz=0, goz=0.30):
    """Apartman ya da kule: cephe dokusu pencere ölçüsüne göre tekrarlanır."""
    bm = bmesh.new(); uv = bm.loops.layers.uv.new('UVMap'); k = 4 * goz if c != 2 else 6 * goz * 0.62
    q = [(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)]
    nw, nd, nh = max(1, round(w / goz)) * goz, max(1, round(d / goz)) * goz, max(1, round(h / goz)) * goz
    for i in range(4):
        a, b = q[i], q[(i + 1) % 4]; L = nw if i % 2 == 0 else nd
        f = bm.faces.new([bm.verts.new((*a, 0)), bm.verts.new((*b, 0)), bm.verts.new((*b, h)), bm.verts.new((*a, h))])
        for lp, (u, v) in zip(f.loops, ((0, 0), (L, 0), (L, nh), (0, nh))):
            lp[uv].uv = (u / k, v / k)
    M = T(x, y, 0, 0, 0, rz)
    p.ekle(f'cephe{c}', bm, M); p.ekle('dam', kutu(w + 0.07, d + 0.07, 0.09, 0.02, 2), M @ T(0, 0, h + 0.04)); p.ekle('ak', kutu(w * 0.42, d * 0.5, 0.2, 0.02, 1), M @ T(w * 0.12, 0, h + 0.17))
    p.ekle('kaldirim', kutu(w + 0.22, d + 0.22, 0.05, 0.02, 1), M @ T(0, 0, 0.02))


def ev(p, x, y, s=1.0, rz=0, renk='siva', cati='kiremit'):
    w, d, h, e = 1.05 * s, 0.82 * s, 0.56 * s, 0.46 * s
    M = T(x, y, 0, 0, 0, rz)
    p.ekle(renk, kalip([(-d / 2, 0), (d / 2, 0), (d / 2, h), (0, h + e), (-d / 2, h)], w, 0.012, 1), M @ T(0, 0, 0, 90, 0, 90))
    for y2 in (-1, 1):  # çatı kanatları
        a = math.degrees(math.atan2(e, d / 2)); L = math.hypot(e, d / 2) + 0.12 * s
        p.ekle(cati, kutu(w + 0.2 * s, L, 0.07 * s, 0.015, 1), M @ T(0, y2 * (d / 4 + 0.035 * s), h + e / 2 - 0.015 * s, -y2 * a))
    p.ekle(renk, kutu(0.13 * s, 0.13 * s, 0.36 * s, 0.01, 1), M @ T(w * 0.27, d * 0.2, h + e * 0.86)); p.ekle(cati, kutu(0.17 * s, 0.17 * s, 0.04 * s, 0.01, 1), M @ T(w * 0.27, d * 0.2, h + e * 0.86 + 0.18 * s))
    on = -d / 2 - 0.006
    p.ekle('laci', kutu(0.2 * s, 0.03, 0.36 * s, 0.006, 1), M @ T(0.0, on, 0.18 * s))
    for dx in (-0.33, 0.33):
        p.ekle('ak', kutu(0.24 * s, 0.02, 0.24 * s, 0.004, 1), M @ T(dx * s, on, 0.32 * s)); p.ekle('pencere', kutu(0.18 * s, 0.03, 0.18 * s, 0.004, 1), M @ T(dx * s, on - 0.003, 0.32 * s))


def agac(p, x, y, s=1.0, tip=0, r=None):
    r = r or random
    p.ekle('agac_govde', silindir(0.05 * s, 0.34 * s, 10, 0.01, 1), T(x, y, 0.17 * s))
    if tip:  # çam
        for i, (q, z) in enumerate(((0.30, 0.24), (0.235, 0.50), (0.16, 0.74))):
            p.ekle('agac1', torna([(0, z * s), (q * s, z * s), (q * s * 0.94, (z + 0.035) * s), (0.02 * s, (z + 0.40) * s), (0, (z + 0.41) * s)], 16, kapat=False), T(x, y, 0))
    else:
        for dx, dy, dz, q in ((0, 0, 0.56, 0.30), (0.17, -0.06, 0.44, 0.2), (-0.16, 0.05, 0.47, 0.21), (0.03, 0.12, 0.74, 0.2)):
            bm = bmesh.new(); bm.loops.layers.uv.new('UVMap'); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=q * s)
            p.ekle('agac2', bm, T(x + dx * s, y + dy * s, dz * s, r.random() * 90, r.random() * 90))


def mazgal(p, m, x0, y0, x1, y1, z, h, kal=0.16, dis=0.13):
    """İki nokta arasında mazgallı sur."""
    L = math.hypot(x1 - x0, y1 - y0); a = math.degrees(math.atan2(y1 - y0, x1 - x0)); M = T((x0 + x1) / 2, (y0 + y1) / 2, z, 0, 0, a)
    p.ekle(m, kutu(L, kal, h, 0.012, 1), M @ T(0, 0, h / 2)); n = max(2, int(L / (dis * 1.9)))
    for i in range(n):
        p.ekle(m, kutu(dis, kal, 0.11, 0.01, 1), M @ T(-L / 2 + L * (i + 0.5) / n, 0, h + 0.05))


def burc(p, m, x, y, z, r, h, seg=24):
    p.ekle(m, torna([(0, z), (r * 1.08, z), (r, z + h * 0.8), (r * 1.14, z + h * 0.86), (r * 1.14, z + h), (0, z + h)], seg, kapat=False), T(x, y, 0))
    for i in range(8):
        a = math.tau * i / 8; p.ekle(m, kutu(0.1, 0.12, 0.11, 0.01, 1), T(x + r * 1.05 * math.cos(a), y + r * 1.05 * math.sin(a), z + h + 0.05, 0, 0, math.degrees(a)))


def bayrak(p, x, y, z, s=1.0):
    p.ekle('krom', silindir(0.022 * s, 1.1 * s, 10, 0.004, 1), T(x, y, z + 0.55 * s))
    bm = bmesh.new(); uv = bm.loops.layers.uv.new('UVMap'); n = 14; w, h = 0.78 * s, 0.52 * s
    v = [[bm.verts.new((w * i / n, 0.045 * s * math.sin(i / n * 5.2) * (i / n) ** 0.6, k * h - 0.05 * s * (i / n))) for k in (0, 1)] for i in range(n + 1)]
    for i in range(n):
        f = bm.faces.new([v[i][0], v[i + 1][0], v[i + 1][1], v[i][1]])
        for lp, c in zip(f.loops, ((i / n, 0), ((i + 1) / n, 0), ((i + 1) / n, 1), (i / n, 1))):
            lp[uv].uv = c
    p.ekle('bayrak', bm, T(x + 0.02 * s, y, z + 0.55 * s))


def tepe(p, x, y, r, h, m='cim'):
    p.ekle(m, torna([(0, -0.02), (r, -0.02), (r * 0.985, 0.03), (r * 0.80, h * 0.42), (r * 0.56, h * 0.82), (r * 0.42, h * 0.96), (r * 0.30, h), (0, h)], 56, kapat=False), T(x, y, 0))


def hisar(p, x, y, s=1.0):
    """Ankara Kalesi: tepe üstünde kat kat sur ve iç kale."""
    tepe(p, x, y, 1.75 * s, 0.85 * s)
    for R, z, h, m in ((1.22, 0.34, 0.52, 'tas2'), (0.78, 0.74, 0.62, 'tas')):
        q = [(x + R * s * math.cos(math.tau * i / 7 + 0.45), y + R * s * 0.86 * math.sin(math.tau * i / 7 + 0.45)) for i in range(7)]
        for a, b in zip(q, q[1:] + q[:1]):
            mazgal(p, m, *a, *b, z * s, h * s, 0.15 * s, 0.12 * s)
        for a in q:
            burc(p, m, *a, (z - 0.05) * s, 0.17 * s, (h + 0.22) * s, 14)
    p.ekle('tas', kutu(0.74 * s, 0.62 * s, 1.12 * s, 0.02, 1), T(x + 0.06 * s, y + 0.1 * s, 1.36 * s)); p.ekle('tas2', kutu(0.42 * s, 0.4 * s, 1.5 * s, 0.02, 1), T(x - 0.22 * s, y + 0.16 * s, 1.5 * s))
    mazgal(p, 'tas', x - 0.31 * s, y - 0.19 * s, x + 0.43 * s, y - 0.19 * s, 1.88 * s, 0.05, 0.1 * s, 0.1 * s)
    bayrak(p, x + 0.12 * s, y + 0.1 * s, 1.9 * s, 1.05 * s)


def saray(p, x, y, s=1.0):
    """Keçiören’deki Estergon Kalesi’ni andıran kültür yapısı: köşe kuleleri ve ince tuğla gövde."""
    w, d, h = 2.3 * s, 1.35 * s, 0.86 * s
    p.ekle('tas', kutu(w, d, h, 0.02, 1), T(x, y, h / 2))
    for a, b in (((-w / 2, -d / 2), (w / 2, -d / 2)), ((w / 2, -d / 2), (w / 2, d / 2)), ((w / 2, d / 2), (-w / 2, d / 2)), ((-w / 2, d / 2), (-w / 2, -d / 2))):
        mazgal(p, 'tas', x + a[0], y + a[1], x + b[0], y + b[1], h - 0.03, 0.06, 0.12 * s, 0.12 * s)
    for dx, dy, r, H in ((-w / 2, -d / 2, 0.29, 1.35), (w / 2, -d / 2, 0.29, 1.35), (-w / 2, d / 2, 0.27, 1.55), (w / 2, d / 2, 0.27, 1.55), (0.1, 0.12, 0.36, 2.0)):
        burc(p, 'tas', x + dx * 0.98, y + dy * 0.98, 0, r * s, H * s)
        p.ekle('kiremit', torna([(0, H * s + 0.02), (r * s * 1.0, H * s + 0.02), (0.02, (H + 0.62) * s), (0, (H + 0.62) * s)], 28, kapat=False), T(x + dx * 0.98, y + dy * 0.98, 0.03))
    p.ekle('laci', kalip([(-0.17 * s, 0), (0.17 * s, 0), (0.17 * s, 0.3 * s), (0.12 * s, 0.42 * s), (0, 0.48 * s), (-0.12 * s, 0.42 * s), (-0.17 * s, 0.3 * s)], 0.05, 0.005, 1), T(x, y - d / 2 - 0.005, 0, 90))
    for dx in (-0.72, -0.42, 0.42, 0.72):
        p.ekle('pencere', kutu(0.12 * s, 0.05, 0.26 * s, 0.01, 1), T(x + dx * s, y - d / 2, 0.46 * s))


def kule(p, x, y, s=1.0):
    """Atakule."""
    p.ekle('ak', torna([(0, 0), (0.34, 0), (0.24, 0.35), (0.175, 1.1), (0.165, 2.7), (0.22, 2.86), (0, 2.86)], 32, kapat=False), T(x, y, 0, s=s))
    p.ekle('cephe2', torna([(0.22, 2.84), (0.70, 3.26), (0.70, 3.30)], 40, kapat=False, uv_u=6), T(x, y, 0, s=s)); p.ekle('ak', torna([(0, 3.28), (0.76, 3.28), (0.78, 3.33), (0.76, 3.38), (0, 3.38)], 40, kapat=False), T(x, y, 0, s=s))
    p.ekle('pencere', torna([(0.66, 3.37), (0.64, 3.56)], 40, kapat=False), T(x, y, 0, s=s)); p.ekle('kor', torna([(0, 3.55), (0.68, 3.55), (0.68, 3.61), (0, 3.61)], 40, kapat=False), T(x, y, 0, s=s))
    p.ekle('ak', torna([(0.6, 3.6), (0.52, 3.80), (0.34, 3.96), (0.13, 4.04), (0, 4.05)], 40, kapat=False), T(x, y, 0, s=s)); p.ekle('krom', torna([(0, 4.0), (0.06, 4.0), (0.045, 4.5), (0.02, 5.0), (0, 5.02)], 14, kapat=False), T(x, y, 0, s=s))


def yol(p, a, b, en=0.62):
    """Düz cadde ve kesik orta çizgi."""
    L = math.hypot(b[0] - a[0], b[1] - a[1]); r = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])); M = T((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, 0, 0, r)
    p.ekle('kaldirim', kutu(L, en + 0.24, 0.05, 0.015, 1), M @ T(0, 0, 0.012)); p.ekle('asfalt', kutu(L, en, 0.02, 0.004, 1), M @ T(0, 0, 0.034))
    n = int(L / 0.52)
    for i in range(n):
        p.ekle('ak', kutu(0.24, 0.045, 0.01, 0.002, 1), M @ T(-L / 2 + L * (i + 0.5) / n, 0, 0.045))
    return M, r


def teleferik(p, a, b, h=1.9):
    """Yenimahalle–Şentepe teleferiği: iki direk, kablo ve kabinler."""
    d = Vector((b[0] - a[0], b[1] - a[1])); r = math.degrees(math.atan2(d.y, d.x))
    for q in (a, b):
        p.ekle('ak', torna([(0, 0), (0.13, 0), (0.065, h), (0, h)], 18, kapat=False), T(*q, 0)); p.ekle('ak', kutu(0.09, 0.8, 0.1, 0.02, 1), T(*q, h, 0, 0, r)); p.ekle('kaldirim', kutu(0.5, 0.5, 0.08, 0.02, 1), T(*q, 0.03, 0, 0, r))
    nm = Vector((-d.y, d.x)).normalized() * 0.34
    for s in (-1, 1):
        c = [Vector((a[0], a[1])) + nm * s - d * 0.0, Vector((b[0], b[1])) + nm * s]
        p.ekle('koyu', supur([(*(c[0].lerp(c[1], i / 16)), h + 0.05 - 0.22 * math.sin(math.pi * i / 16)) for i in range(17)], 0.018, 8))
        for t in ((0.3, 0.72) if s < 0 else (0.52,)):
            m = c[0].lerp(c[1], t); z = h + 0.05 - 0.22 * math.sin(math.pi * t); M = T(m.x, m.y, z, 0, 0, r)
            p.ekle('koyu', silindir(0.016, 0.24, 8, 0.002, 1), M @ T(0, 0, -0.12)); p.ekle('kor', kutu(0.46, 0.34, 0.36, 0.08, 3), M @ T(0, 0, -0.40)); p.ekle('pencere', kutu(0.40, 0.36, 0.15, 0.02, 1), M @ T(0, 0, -0.36))


# ------------------------------------------------------------------ ilçeler
# Her ilçe: (sınır ölçeği, tablanın dönüşü, ağaç sayısı, kameranın baktığı yer, yapılar). Yapı yerleri sınır planındaki birimlerle verilir
# (kuzey yukarı); açılar sahneye göredir, böylece yol ve ön cepheler kameraya döner.
PLAN = {
    'kecioren': (1.32, 30, 13, (0.1, 0.0, 0.70), [('yol', 0.62, -2.15, -4, 0.0), ('saray', 0.52, -0.62, 0.84), ('igne', -1.08, 1.30, 0.86), ('blok', -0.05, 2.80, 0.86, 0.74, 1.55, 1), ('blok', -0.62, 2.62, 0.72, 0.62, 1.05, 3)]),
    'cankaya': (1.04, -4, 14, (0.0, 0.25, 0.95), [('yol', 2.6, -1.02, -2, -0.2), ('kule', 0.72, 0.98, 0.64), ('blok', -0.62, 1.95, 0.95, 0.82, 1.75, 2), ('blok', -1.85, 1.85, 0.92, 0.82, 2.35, 2), ('blok', -3.05, 1.62, 0.95, 0.82, 1.45, 3), ('ev', 3.35, -0.42, 0.75, -6, 'ak')]),
    'yenimahalle': (1.10, 0, 14, (-0.1, 0.05, 0.85), [('yol', 0.9, -1.35, 2, 0.2), ('teleferik', -2.85, 0.42, 2.02, -0.02, 2.25), ('blok', 0.05, 1.75, 0.98, 0.82, 1.65, 3), ('blok', 1.30, 2.15, 0.95, 0.82, 2.05, 1), ('blok', 2.02, 1.32, 0.80, 0.70, 0.95, 3), ('blok', -0.75, 0.80, 0.85, 0.72, 0.95, 1)]),
    'etimesgut': (1.20, -26, 14, (0.0, -0.05, 0.75), [('yol', -1.3, -2.1, 0, 0.1), ('blok', -1.95, -1.15, 0.9, 0.78, 1.6, 3), ('blok', -0.85, -0.95, 0.9, 0.78, 2.1, 3), ('ev', 0.35, 1.05, 0.95, -6, 'siva'), ('ev', 1.35, 1.5, 0.9, 8, 'ak'), ('blok', -0.22, 2.62, 0.9, 0.78, 1.55, 1), ('ev', -0.35, 1.55, 0.85, 0, 'ak')]),
    'mamak': (1.10, 0, 16, (0.0, -0.25, 0.72), [('yamac', 0.30, 0.66, 2.15, 1.02), ('yol', 0.95, -1.62, 2, -0.2), ('blok', -2.45, 0.5, 0.9, 0.78, 1.5, 1), ('blok', 2.5, 0.1, 0.85, 0.75, 1.25, 3)]),
    'sincan': (1.20, -42, 13, (0.0, -0.25, 0.80), [('yol', -0.22, -2.5, 0, 0.1), ('blok', -0.62, -1.05, 0.86, 0.76, 1.65, 1), ('blok', 0.45, 0.15, 0.88, 0.78, 1.95, 3), ('blok', 0.42, 1.25, 0.82, 0.72, 1.35, 1), ('blok', -0.15, 2.15, 0.80, 0.70, 1.55, 1)]),
    'altindag': (1.02, 0, 15, (-0.1, 0.0, 0.88), [('hisar', 0.72, 0.92, 0.98), ('yol', -2.15, -0.92, 8, 0.0), ('ev', 3.35, 1.1, 0.85, -10, 'ak'), ('ev', -1.55, 0.75, 0.9, 10, 'siva'), ('ev', -1.15, 1.75, 0.85, 0, 'ak')]),
    'pursaklar': (1.24, 12, 17, (0.0, -0.05, 0.66), [('yol', 1.1, -1.82, 0, 0.1), ('ev', -1.72, 0.55, 1.05, 10, 'siva'), ('ev', -0.45, 0.45, 1.05, -6, 'ak'), ('ev', -1.05, 1.62, 1.0, 0, 'siva'), ('blok', 0.92, -0.72, 0.85, 0.74, 1.35, 1), ('ev', -0.85, 2.65, 0.85, 4, 'ak')]),
    'golbasi': (1.04, 0, 20, (0.0, 0.0, 0.62), [('gol', -1.25, -0.62), ('yol', -1.4, -2.28, 0, 1.6), ('ev', 1.75, 1.25, 1.05, -8, 'ak'), ('ev', 0.35, 1.55, 1.1, 4, 'siva'), ('ev', -0.95, 1.55, 0.95, 8, 'ak')]),
}


def kur(ad, mlz):
    k, don, agaclar, hedef, yapi = PLAN[ad]
    A = Alan(sinir(ad, k, don), 7); p = Parca('maket'); R = A.r
    c, q = math.cos(math.radians(don)) * k, math.sin(math.radians(don)) * k
    N = lambda x, y: (x * c - y * q, x * q + y * c)  # noqa: E731  plan → sahne
    t = Parca('tabla')
    t.ekle('laci', kalip(A.p, 0.46, 0.05, 3), T(0, 0, -0.29)); t.ekle('kor', kalip(A.p, 0.05, 0.0, 1), T(0, 0, -0.035)); t.ekle('cim2', kalip(A.p, 0.05, 0.02, 2), T(0, 0, -0.012))
    van = None
    for tur, *v in yapi:
        x, y = N(v[0], v[1]); yer = [(x, y, 0.62)]
        if tur == 'yol':
            aci, kay = v[2], v[3]; a, b = A.isin(x, y, 180 + aci), A.isin(x, y, aci); yol(p, a, b); L = math.hypot(b[0] - a[0], b[1] - a[1])
            yer = [(a[0] + (b[0] - a[0]) * i / 16, a[1] + (b[1] - a[1]) * i / 16, 0.46) for i in range(17)]; van = (x + kay * math.cos(math.radians(aci)), y + kay * math.sin(math.radians(aci)), aci); yer += [(van[0] + d, van[1] - 0.78, 0.55) for d in (-0.6, 0, 0.6)]
        elif tur == 'blok':
            blok(p, x, y, *v[2:6], rz=-2)
        elif tur == 'ev':
            ev(p, x, y, *v[2:])
        elif tur == 'kule':
            kule(p, x, y, v[2])
        elif tur == 'hisar':
            hisar(p, x, y, v[2]); yer = [(x, y, 1.75 * v[2])]
        elif tur == 'saray':
            saray(p, x, y, v[2]); yer = [(x + d, y, 0.8) for d in (-0.75, 0, 0.75)]
        elif tur == 'teleferik':
            a, b = N(v[0], v[1]), N(v[2], v[3]); teleferik(p, a, b, v[4]); yer = [(*a, 0.35), (*b, 0.35)]
        elif tur == 'igne':
            i = E.igne(mlz); i.location = (x, y, Z0); i.scale = (v[2],) * 3; i.rotation_euler = (0, 0, math.radians(14)); yer = [(x, y, 0.35)]
        elif tur == 'yamac':
            r, h = v[2] * k, v[3]; tepe(p, x, y, r, h, 'cim'); yer = [(x, y, r * 0.95)]
            for aci, u, z in ((-158, 0.70, 0.28), (-120, 0.66, 0.32), (-80, 0.66, 0.32), (-36, 0.70, 0.28), (-140, 0.30, 0.80), (-40, 0.30, 0.80), (88, 0.24, 0.96)):
                X, Y, Q = x + u * r * math.cos(math.radians(aci)), y + u * r * math.sin(math.radians(aci)), Parca('ev'); ev(Q, X, Y, 0.70, (aci + 90) * 0.3, 'siva' if z < 0.8 else 'ak')
                for m, bm in Q.bm.items():
                    p.ekle(m, bm, T(0, 0, z))
                p.ekle('siva', kutu(0.75, 0.59, 0.5, 0.01, 1), T(X, Y, z - 0.24, 0, 0, (aci + 90) * 0.3))
        elif tur == 'gol':
            g = [(x + (1.95 + 0.22 * math.sin(3 * a + 0.8) + 0.15 * math.sin(5 * a)) * math.cos(a), y + (1.12 + 0.18 * math.sin(2 * a + 1)) * math.sin(a)) for a in [math.tau * i / 48 for i in range(48)]]
            p.ekle('kum', kalip([(x + (X - x) * 1.07, y + (Y - y) * 1.09) for X, Y in g], 0.03, 0.01, 1), T(0, 0, 0.012)); p.ekle('su', kalip(g, 0.03, 0.01, 1), T(0, 0, 0.022))
            for i in range(7):  # iskele
                p.ekle('agac_govde', kutu(0.12, 0.40, 0.04, 0.005, 1), T(x + 1.0 + i * 0.14, y + 0.30, 0.10))
            M = T(x - 0.45, y - 0.1, 0.03, 0, 0, 14)  # yelkenli
            p.ekle('ak', kalip([(-0.50, 0.15), (-0.40, 0), (0.36, 0), (0.56, 0.15)], 0.28, 0.03, 2), M @ T(0, 0, 0, 90)); p.ekle('ak', kalip([(0, 0), (0.50, 0), (0, 1.05)], 0.012, 0.0, 1), M @ T(0.03, 0, 0.24, 90)); p.ekle('kor', kalip([(-0.05, 0.05), (-0.34, 0.05), (-0.05, 0.86)], 0.012, 0.0, 1), M @ T(0.02, 0, 0.24, 90)); p.ekle('krom', silindir(0.014, 1.14, 8, 0.002, 1), M @ T(0, 0, 0.72))
            yer = [(x + d, y, 1.12) for d in (-1.2, 0, 1.2)]
        A.dolu += yer
    for i, (x, y) in enumerate(A.serp(agaclar, 0.27)):
        agac(p, x, y, R.uniform(0.78, 1.12), i % 3 == 0, R)
    nesneye(t, mlz, 40).location.z += Z0; nesneye(p, mlz, 40).location.z += Z0
    if van:
        x, y, r = van; a = E.arac_sade(mlz); a.matrix_world = T(x, y, Z0 + 0.045, 0, 0, r, 0.31)
    return hedef


def main():
    E.D['k'], ad = sys.argv[1], sys.argv[2]
    ornek = int(sys.argv[3]) if len(sys.argv) > 3 else 112; olcek = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    t = time.time(); mlz = {}
    n = kombi.kur(E.D['k'], True, mlz); E.malzeme_ekle(mlz); malzeme_ekle(mlz)
    for x in n.values():
        x.hide_render = True
    hedef = kur(ad, mlz)
    E.zemin(Z0 - 0.52, 60)
    studyo.studyo(ortam=(0.14, 0.52), paneller=False)
    g = bpy.data.lights.new('gunes', 'SUN'); g.energy = 1.35; g.angle = math.radians(5); g.color = (1, 0.95, 0.86); go = bpy.data.objects.new('gunes', g); go.rotation_euler = (math.radians(48), math.radians(-6), math.radians(-42)); bpy.context.scene.collection.objects.link(go)
    studyo.kamera((hedef[0], hedef[1], Z0 + hedef[2]), 40, -10, 33, 9.6, int(960 * olcek), int(560 * olcek))
    studyo.ciz(os.path.join(E.D['k'], f'poster-ilce-{ad}.png'), ornek, esik=0.012); studyo.maske(os.path.join(E.D['k'], f'maske-ilce-{ad}.png'))
    print(f'ilce-{ad}: {time.time() - t:.0f} sn')


if __name__ == '__main__':
    main()
