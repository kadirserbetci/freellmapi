# Temsilî yoğuşmalı duvar tipi kombi: prosedürel model (Blender/bpy).
# Hiçbir üreticinin cihazı örnek alınmamıştır; parçaların yeri ve görevi genel yapıyı gösterir.
# Birim: 1 = 10 cm. x sağ, y arka (izleyici -y), z yukarı. Gövde: 44 x 31 x 72 cm.
import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geometri import (T, V, Parca, boru, civata, kalip, kutu, nesneye, silindir, somun, supur, torna, yuvarla, yuvarlak_dortgen)  # noqa: E402

EKSEN_X = Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))  # çokgen (x,y) -> (y,z), çekme -> x
ON = 90  # rx=90: z ekseni -y'ye (izleyiciye) döner

E = V(0.30, 0.10, 4.72)      # ana eşanjör merkezi
F = V(0.91, -0.95, 6.22)     # fan merkezi
TANK = V(-1.58, 0.18, 4.98)  # genleşme tankı
PLAKA = V(-0.36, -0.42, 1.74)  # yatay durur: uzun kenarı sağa-sola, plakalar üst üste
GAZ = V(0.36, -0.42, 2.66)     # gaz valfi, gaz girişinin üzerinde
VANA = V(-1.72, -0.32, 2.46)   # üç yollu vana
POMPA = V(1.25, -0.42, 2.32)
KART = V(0.0, -0.93, 0.80)
BAG_X = {'gidis': -1.5, 'sicak': -0.8, 'gaz': 0.0, 'soguk': 0.75, 'donus': 1.5}
BAG_Y = 0.35

# ad: (renk, metal, pürüz, vernik, vernik pürüzü)
MALZEME = {
    'emaye': ((0.86, 0.865, 0.86), 0.0, 0.34, 0.55, 0.12),
    'emaye_yan': ((0.0065, 0.028, 0.083), 0.25, 0.34, 0.5, 0.12),
    'cam': ((0.006, 0.0065, 0.008), 0.0, 0.08, 1.0, 0.03),
    'atlas': ((1, 1, 1), 0.0, 0.42, 0.0, 0.1),
    'ekran': ((1, 1, 1), 0.0, 0.3, 0.0, 0.1),
    'sac': ((0.56, 0.575, 0.59), 0.85, 0.42, 0.0, 0.1),
    'celik': ((0.62, 0.61, 0.595), 1.0, 0.24, 0.0, 0.1),
    'aluminyum': ((0.66, 0.67, 0.68), 0.92, 0.44, 0.0, 0.1),
    'bakir': ((0.83, 0.40, 0.23), 1.0, 0.27, 0.0, 0.1),
    'pirinc': ((0.78, 0.56, 0.24), 1.0, 0.3, 0.0, 0.1),
    'grafit': ((0.028, 0.032, 0.038), 0.0, 0.5, 0.15, 0.3),
    'dokum': ((0.055, 0.06, 0.068), 0.35, 0.52, 0.0, 0.1),
    'plastik': ((0.80, 0.80, 0.78), 0.0, 0.45, 0.1, 0.2),
    'kaucuk': ((0.018, 0.018, 0.02), 0.0, 0.78, 0.0, 0.1),
    'tank': ((0.42, 0.435, 0.45), 0.1, 0.38, 0.45, 0.15),
    'turuncu': ((0.76, 0.036, 0.0015), 0.0, 0.4, 0.3, 0.2),
    'isik': ((1.0, 0.22, 0.02), 0.0, 0.5, 0.0, 0.1),
    'brulor': ((0.60, 0.565, 0.52), 0.9, 0.38, 0.0, 0.1),
    'seramik': ((0.88, 0.87, 0.83), 0.0, 0.25, 0.5, 0.1),
    'kart': ((0.012, 0.09, 0.06), 0.0, 0.4, 0.4, 0.2),
    'mavi': ((0.03, 0.14, 0.42), 0.0, 0.4, 0.3, 0.2),
    'sari': ((0.80, 0.42, 0.02), 0.0, 0.4, 0.3, 0.2),  # gaz hattı
    'saydam': ((0.80, 0.90, 1.0), 0.0, 0.04, 0.0, 0.1),  # brülör penceresi
    'dolu': ((0.66, 0.67, 0.68), 0.92, 0.44, 0.0, 0.1),  # aynı kapağın döküm yüzü: brülör yerinden çıkınca pencerenin yerini alır
}


def bombe(x):
    """Ön yüzün hafif dışbükeyliği."""
    return 0.075 * (1 - min(1, (x / 2.2) ** 2))


def levha(w, h, px, x=0, y=0, z=0, rz=0, ry=0, bombeli=False, bol=1):
    """İzleyiciye bakan dokulu yüzey; px = atlas dikdörtgeni (x, y, w, h) 1024'lük düzende."""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('UVMap')
    n = bol
    M = T(0, 0, 0, 0, ry, rz)
    vs = []
    for i in range(n + 1):
        s = []
        for k in (0, 1):
            X, Z = -w / 2 + w * i / n, -h / 2 + h * k
            p = M @ V(X, 0, Z)
            X2, Y2 = p.x + x, p.y + y
            s.append(bm.verts.new((X2, Y2 - (bombe(X2) if bombeli else 0), p.z + z)))
        vs.append(s)
    for i in range(n):
        f = bm.faces.new([vs[i][0], vs[i + 1][0], vs[i + 1][1], vs[i][1]])
        u0, u1 = (px[0] + px[2] * i / n) / 1024, (px[0] + px[2] * (i + 1) / n) / 1024
        v0, v1 = 1 - (px[1] + px[3]) / 1024, 1 - px[1] / 1024
        for lp, c in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
            lp[uv].uv = c
    return bm


def disk(r, px, x, y, z, seg=40):
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('UVMap')
    vs = [bm.verts.new((x + r * math.cos(math.tau * i / seg), y, z + r * math.sin(math.tau * i / seg))) for i in range(seg)]
    f = bm.faces.new(vs)
    for i, lp in enumerate(f.loops):
        a = math.tau * i / seg
        lp[uv].uv = ((px[0] + px[2] * (0.5 + 0.5 * math.cos(a))) / 1024, 1 - (px[1] + px[3] * (0.5 - 0.5 * math.sin(a))) / 1024)
    return bm


def izgara(w, h, nx, ny):
    """AO ayrıntısı için bölünmüş düz levha (xz düzlemi, izleyiciye bakar)."""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('UVMap')
    vs = [[bm.verts.new((-w / 2 + w * i / nx, 0, -h / 2 + h * j / ny)) for j in range(ny + 1)] for i in range(nx + 1)]
    for i in range(nx):
        for j in range(ny):
            f = bm.faces.new([vs[i][j], vs[i + 1][j], vs[i + 1][j + 1], vs[i][j + 1]])
            for lp in f.loops:
                lp[uv].uv = (lp.vert.co.x, lp.vert.co.z)
    return bm


# ------------------------------------------------------------------ kapak
def kapak():
    p = Parca('kapak')

    def kabuk(z0, z1, pah):
        r, w, on, arka = 0.36, 2.2, -1.55, -0.925
        cok = []
        n = 14
        for i in range(n + 1):  # bombeli ön kenar, soldan sağa
            x = -(w - r) + 2 * (w - r) * i / n
            cok.append((x, on - bombe(x)))
        for i in range(1, 8):  # sağ ön köşe
            a = math.radians(-90 + 90 * i / 8)
            cok.append((w - r + r * math.cos(a), on - bombe(w - r) * (1 - i / 8) + r + r * math.sin(a)))
        cok += [(w, on + r), (w, arka), (-w, arka), (-w, on + r)]
        for i in range(1, 8):
            a = math.radians(180 + 90 * i / 8)
            cok.append((-(w - r) + r * math.cos(a), on - bombe(w - r) * (i / 8) + r + r * math.sin(a)))
        bm = kalip(cok, z1 - z0, pah, 4)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if all(v.co.y > arka - 0.13 for v in f.verts) and f.normal.y > 0.3], context='FACES')
        bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.05)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        return bm

    p.ekle('emaye', kabuk(1.685, 7.18, 0.085), T(0, 0, (1.685 + 7.18) / 2))
    p.ekle('emaye', kabuk(0.02, 1.635, 0.085), T(0, 0, (0.02 + 1.635) / 2))
    # dikişte ince metal çıta
    n = 24
    yol = [(-2.12 + 4.24 * i / n, -1.50 - bombe(-2.12 + 4.24 * i / n), 1.66) for i in range(n + 1)]
    yol = [(-2.17, -1.02, 1.66), (-2.17, -1.28, 1.66)] + [q for q in yol if abs(q[0]) < 1.9] + [(2.17, -1.28, 1.66), (2.17, -1.02, 1.66)]
    p.ekle('grafit', supur(yuvarla(yol, 0.28, 5), kesit=[(-0.03, -0.03), (0.03, -0.03), (0.03, 0.03), (-0.03, 0.03)], kapak=False, yukari=(0, 0, 1)))
    # siyah cam kumanda paneli
    cam = kalip(yuvarlak_dortgen(3.42, 0.84, 0.16, 8), 0.05, 0.018, 2)
    cam.transform(T(0, 0, 0, ON))
    # bombeye uydur: genişlik boyunca böl
    for k in range(1, 12):
        bmesh.ops.bisect_plane(cam, geom=cam.verts[:] + cam.edges[:] + cam.faces[:], plane_co=(-1.71 + 3.42 * k / 12, 0, 0), plane_no=(1, 0, 0))
    for v in cam.verts:
        v.co.y -= bombe(v.co.x)
    p.ekle('cam', cam, T(0, -1.562, 0.86))
    p.ekle('ekran', levha(3.3, 0.747, (0, 0, 1024, 232), 0, -1.592, 0.86, bombeli=True, bol=12))
    # durum ışığı
    isik = kutu(0.9, 0.03, 0.028, 0.012, 1)
    for v in isik.verts:
        v.co.y -= bombe(v.co.x)
    p.ekle('isik', isik, T(0, -1.555, 0.27))
    return p


# ------------------------------------------------------------------ gövde
def govde():
    p = Parca('govde')
    p.ekle('sac', izgara(4.26, 7.06, 26, 40), T(0, 1.46, 3.6))
    p.ekle('emaye_yan', kutu(4.36, 0.06, 7.14, 0.02, 1), T(0, 1.52, 3.6))
    for s in (-1, 1):
        p.ekle('emaye_yan', kutu(0.05, 2.5, 7.14, 0.018, 2), T(s * 2.165, 0.3, 3.6))
        ic = izgara(2.44, 7.0, 14, 34)
        p.ekle('sac', ic, T(s * 2.13, 0.28, 3.6, 0, 0, -s * 90))
        p.ekle('sac', kutu(0.16, 0.035, 7.04, 0.01, 1), T(s * 2.07, -0.93, 3.6))
    p.ekle('emaye_yan', kutu(4.36, 2.5, 0.05, 0.018, 2), T(0, 0.3, 7.155))
    p.ekle('sac', kutu(3.984, 0.033, 0.18, 0.01, 1), T(0, -0.93, 7.04))
    p.ekle('sac', kutu(3.984, 0.033, 0.12, 0.01, 1), T(0, -0.93, 0.10))
    alt = izgara(4.26, 2.4, 20, 12)
    p.ekle('sac', alt, T(0, 0.28, 0.05, -90))
    # yanma bölmesini ayıran ara sac
    ara = izgara(4.24, 1.9, 24, 12)
    p.ekle('sac', ara, T(0, 0.50, 3.30, -90))
    p.ekle('sac', kutu(4.24, 0.04, 0.16, 0.012, 1), T(0, -0.46, 3.23))
    # üstte iç yüz
    ust = izgara(4.24, 2.4, 20, 12)
    p.ekle('sac', ust, T(0, 0.28, 7.12, 90))
    # arka sacda preslenmiş kanallar
    for x in (-1.0, 1.75):
        p.ekle('sac', kutu(0.10, 0.05, 3.1, 0.022, 2), T(x, 1.44, 5.2))
    for s in (-1, 1):
        for z in (0.45, 3.0, 5.2, 6.75):
            civata(p, 'celik', s * 2.07, -0.965, z, 0.05, 0.04)
    # kablo kanalı ve askı bağlantısı
    p.ekle('grafit', kutu(0.18, 0.12, 2.6, 0.03, 2), T(1.94, 0.9, 5.0))
    return p


def baca():
    p = Parca('baca')
    p.ekle('emaye_yan', silindir(0.86, 0.10, 48, 0.03, 3), T(0, 0.6, 7.23))
    p.ekle('kaucuk', silindir(0.66, 0.09, 48, 0.03, 2), T(0, 0.6, 7.31))
    p.ekle('emaye', supur(yuvarla([(0, 0.6, 7.30), (0, 0.6, 8.16), (0, 1.62, 8.16)], 0.62, 12), 0.56, 40))
    p.ekle('emaye', silindir(0.62, 0.20, 40, 0.03, 2), T(0, 0.6, 7.52))
    p.ekle('kaucuk', silindir(0.635, 0.045, 40, 0.015, 1), T(0, 0.6, 7.43))
    for s in (-1, 1):  # ölçüm ağızları
        p.ekle('grafit', silindir(0.085, 0.10, 16, 0.02, 2), T(s * 0.20, 0.035, 7.66, ON))
    p.ekle('emaye_yan', silindir(0.92, 0.07, 48, 0.02, 2), T(0, 1.52, 8.16, ON))
    return p


# ------------------------------------------------------------------ bileşenler
def esanjor():
    p = Parca('esanjor')
    ex, ey, ez = E
    # yassı paslanmaz boru sarımları
    n = 8
    for i in range(n):
        y = ey - 0.60 + i * 0.185
        prof = [(1.0 + 0.135 * math.cos(math.tau * k / 8 + 0.39), 0.080 * math.sin(math.tau * k / 8 + 0.39)) for k in range(9)]
        p.ekle('celik', torna(prof, 48, kapat=False), T(ex, y, ez, ON))
    # ön flanş ve arka kapak
    p.ekle('aluminyum', torna([(0.80, -0.05), (0.80, 0.05), (1.02, 0.05), (1.05, 0.02), (1.05, -0.05), (0.80, -0.05)], 56, kapat=False), T(ex, ey - 0.74, ez, ON))
    for k in range(4):
        a = math.radians(45 + 90 * k)
        cx, cz = ex + 1.20 * math.cos(a), ez + 1.20 * math.sin(a)
        p.ekle('aluminyum', silindir(0.115, 0.10, 20, 0.02, 2), T(cx, ey - 0.74, cz, ON))
        kol = kutu(0.26, 0.09, 0.17, 0.02, 1)
        p.ekle('aluminyum', kol, T(ex + 1.08 * math.cos(a), ey - 0.74, ez + 1.08 * math.sin(a), 0, -math.degrees(a), 0))
        p.ekle('celik', silindir(0.034, 1.72, 10, 0.008, 1), T(cx, ey + 0.10, cz, ON))
        p.ekle('pirinc', somun(0.075, 0.07), T(cx, ey - 0.83, cz, ON))
    # arka yarım gövde (kesit: önü açık)
    p.ekle('grafit', torna([(1.24, -0.30), (1.27, -0.27), (1.27, 0.42), (1.18, 0.52), (0.0, 0.52)], 56, kapat=False), T(ex, ey + 0.52, ez, -ON))
    p.ekle('grafit', torna([(1.17, -0.30), (1.24, -0.30)], 56, kapat=False), T(ex, ey + 0.52, ez, -ON))
    # atık gaz çıkışı
    p.ekle('grafit', boru([(ex, ey + 0.55, ez + 1.15), (ex, ey + 0.55, ez + 1.50)], 0.36, 0, 32))
    # yoğuşma suyu çıkışı
    p.ekle('grafit', silindir(0.20, 0.26, 24, 0.04, 2, r2=0.30), T(ex, ey + 0.45, ez - 1.30))
    # su bağlantıları: gidiş (sol üst), dönüş (sağ alt)
    for s, y, z in ((-1, -0.42, 0.25), (1, 0.05, -0.45)):
        p.ekle('celik', silindir(0.13, 0.30, 20, 0.015, 1), T(ex + s * 1.12, ey + y, ez + z, 0, 90))
        p.ekle('pirinc', somun(0.19, 0.14), T(ex + s * 1.25, ey + y, ez + z, 0, 90))
    return p


def yanma():
    """Kesit yanma grubu: kapak yerindeyken ortası saydamdır ve brülörü saran alev görünür (gerçek cihazda kapalı dökümdür).
    Brülör sökülünce pencerenin yerini 'dolu' malzemeli döküm yüz alır (Cycles: kapak_dolu, tarayıcı: kombi.mjs)."""
    p = Parca('yanma')
    ex, ey, ez = E
    y0 = ey - 0.84
    p.ekle('kaucuk', torna([(0.72, -0.018), (0.87, -0.018), (0.87, 0.018), (0.72, 0.018), (0.72, -0.018)], 56, kapat=False), T(ex, y0 + 0.055, ez, ON))
    # döküm çerçeve, conta ve saydam pencere
    p.ekle('aluminyum', torna([(0.695, -0.05), (0.84, -0.05), (0.86, -0.03), (0.86, 0.03), (0.83, 0.06), (0.745, 0.075), (0.70, 0.06), (0.695, 0.04), (0.695, -0.05)], 64, kapat=False), T(ex, y0, ez, ON))
    p.ekle('grafit', torna([(0.665, -0.02), (0.70, -0.02), (0.70, 0.045), (0.665, 0.03), (0.665, -0.02)], 64, kapat=False), T(ex, y0, ez, ON))
    p.ekle('saydam', torna([(0.28, 0.030), (0.45, 0.024), (0.672, 0.006)], 64, kapat=False), T(ex, y0, ez, ON))
    p.ekle('dolu', torna([(0.69, 0.020), (0.665, 0.048), (0.63, 0.048), (0.585, 0.022), (0.41, 0.034), (0.37, 0.066), (0.27, 0.066)], 64, kapat=False), T(ex, y0, ez, ON))
    for k in range(12):  # soğutma nervürleri
        a = math.radians(15 + 30 * k)
        p.ekle('dolu', kutu(0.25, 0.030, 0.045, 0.011, 1), T(ex + 0.495 * math.cos(a), y0 - 0.034, ez + 0.495 * math.sin(a), ON, -math.degrees(a)))
    for k in range(6):
        a = math.radians(30 + 60 * k)
        p.ekle('pirinc', somun(0.06, 0.06), T(ex + 0.785 * math.cos(a), y0 - 0.085, ez + 0.785 * math.sin(a), ON))
    # karışım kanalı: fan çıkışından brülöre
    p.ekle('aluminyum', silindir(0.30, 0.14, 36, 0.03, 2), T(ex, y0 - 0.09, ez, ON))
    p.ekle('aluminyum', supur(yuvarla([(ex, y0 - 0.12, ez), (ex, -0.95, ez), (ex, -0.95, ez + 0.62)], 0.0, 6), 0.215, 28))
    p.ekle('aluminyum', silindir(0.265, 0.34, 32, 0.11, 4), T(ex, -0.99, ez, ON))
    p.ekle('aluminyum', kutu(0.62, 0.50, 0.07, 0.03, 2), T(ex, -0.95, ez + 0.64))
    # silindirik brülör
    p.ekle('brulor', torna([(0.40, 0), (0.40, 1.16)], 48, kapat=False, uv_u=20), T(ex, y0 + 0.05, ez, -ON))
    p.ekle('celik', torna([(0.30, -0.02), (0.415, -0.02), (0.415, 0.05), (0.40, 0.06)], 48, kapat=False), T(ex, y0 + 0.05, ez, -ON))
    p.ekle('celik', torna([(0.41, 0), (0.41, 0.05), (0.38, 0.07), (0.0, 0.07)], 48, kapat=False), T(ex, y0 + 1.18, ez, -ON))
    # ateşleme ve iyonizasyon elektrotları
    for dx, dz, uc in ((-0.50, -0.42, 0.10), (0.52, -0.36, -0.10)):
        p.ekle('aluminyum', silindir(0.095, 0.07, 20, 0.02, 2), T(ex + dx, y0 - 0.03, ez + dz, ON))
        p.ekle('seramik', silindir(0.052, 0.30, 16, 0.02, 2), T(ex + dx, y0 - 0.16, ez + dz, ON))
        p.ekle('kaucuk', silindir(0.075, 0.18, 16, 0.03, 2), T(ex + dx, y0 - 0.33, ez + dz, ON))
        p.ekle('celik', boru([(ex + dx, y0, ez + dz), (ex + dx, y0 + 0.62, ez + dz), (ex + dx * 0.86, y0 + 0.78, ez + dz * 0.86)], 0.017, 0.08, 6))
        s = -1 if dx < 0 else 1
        p.ekle('kaucuk', boru([(ex + dx, y0 - 0.40, ez + dz), (ex + dx, y0 - 0.46, ez + dz), (ex + dx + s * 0.06, y0 - 0.44, ez + dz - 0.30), (ex + dx + s * 0.16, y0 - 0.30, ez + dz - 0.62)], 0.026, 0.12, 6))
    return p


def alev_malzemesi(siddet=1.2):
    """Dibi mavi, ucu turuncu alev; kenarda ve uçta saydamlaşır (UV y: dipten uca)."""
    m = bpy.data.materials.new('alev'); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    uvn = nt.nodes.new('ShaderNodeUVMap'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(uvn.outputs[0], sp.inputs[0])
    rp = nt.nodes.new('ShaderNodeValToRGB'); r = rp.color_ramp
    r.elements[0].position = 0.0; r.elements[0].color = (0.03, 0.16, 1.0, 1)
    r.elements[1].position = 1.0; r.elements[1].color = (0.9, 0.09, 0.004, 1)
    for yer, c in ((0.12, (0.06, 0.20, 1.0, 1)), (0.26, (0.85, 0.22, 0.10, 1)), (0.46, (1.0, 0.40, 0.03, 1)), (0.74, (1.0, 0.20, 0.006, 1))):
        r.elements.new(yer).color = c
    nt.links.new(sp.outputs['Y'], rp.inputs[0])
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = siddet; nt.links.new(rp.outputs[0], em.inputs['Color'])
    say = nt.nodes.new('ShaderNodeBsdfTransparent')
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.30
    ters = nt.nodes.new('ShaderNodeMath'); ters.operation = 'SUBTRACT'; ters.inputs[0].default_value = 1.0; nt.links.new(lw.outputs['Facing'], ters.inputs[1])
    ar = nt.nodes.new('ShaderNodeValToRGB'); q = ar.color_ramp
    q.elements[0].position = 0.0; q.elements[0].color = (0.75, 0.75, 0.75, 1); q.elements[1].position = 1.0; q.elements[1].color = (0, 0, 0, 1)
    q.elements.new(0.55).color = (0.85, 0.85, 0.85, 1)
    nt.links.new(sp.outputs['Y'], ar.inputs[0])
    carp = nt.nodes.new('ShaderNodeMath'); carp.operation = 'MULTIPLY'; nt.links.new(ters.outputs[0], carp.inputs[0]); nt.links.new(ar.outputs[0], carp.inputs[1])
    mix = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(carp.outputs[0], mix.inputs[0]); nt.links.new(say.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2])
    out = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(mix.outputs[0], out.inputs[0])
    return m


def alevler(siddet=1.2, tohum=7):
    """Brülörün çevresindeki alev dilleri (yalnız Cycles posterleri; tarayıcıda alev gölgelendiricidir: src/js/3d/alev.mjs)."""
    import random
    rs = random.Random(tohum)
    p = Parca('alevler')
    for j in range(6):
        y = E.y - 0.84 + 0.14 + j * 0.18
        n = 19
        for i in range(n):
            a = math.tau * (i + 0.5 * (j % 2) + rs.uniform(-0.28, 0.28)) / n
            uz, ka = rs.uniform(0.18, 0.43), rs.uniform(0.050, 0.085)
            prof = [(0, 0), (ka * 0.72, uz * 0.05), (ka, uz * 0.20), (ka * 0.82, uz * 0.46), (ka * 0.42, uz * 0.76), (0, uz)]
            yon = Vector((math.cos(a), rs.uniform(-0.18, 0.05), math.sin(a) + 0.16)).normalized()
            M = Matrix.Translation((E.x + 0.395 * math.cos(a), y, E.z + 0.395 * math.sin(a))) @ yon.to_track_quat('Z', 'Y').to_matrix().to_4x4()
            p.ekle('alev', torna(prof, 9, kapat=False), M)
    return nesneye(p, {'alev': alev_malzemesi(siddet)}, aci=180)


def fan():
    p = Parca('fan')
    fx, fy, fz = F
    cok = []
    a0, a1 = 205, 540
    n = 40
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        r = 0.50 + 0.31 * (i / n)
        cok.append((r * math.cos(math.radians(a)), r * math.sin(math.radians(a))))
    cok += [(-0.81, -0.40), (-0.81, -0.74), (-0.41, -0.74), (-0.41, -0.36)]
    p.ekle('aluminyum', kalip(cok, 0.46, 0.07, 3), T(fx, fy, fz, ON))
    p.ekle('aluminyum', kutu(0.62, 0.50, 0.075, 0.03, 2), T(fx - 0.61, fy, fz - 0.77))
    # gövde birleşim dikişi ve cıvata kulakları
    for a in (250, 305, 0, 55, 110):
        r = 0.50 + 0.31 * ((a - 205) % 360 / 335) + 0.03
        x, z = r * math.cos(math.radians(a)), r * math.sin(math.radians(a))
        p.ekle('aluminyum', silindir(0.075, 0.34, 16, 0.02, 1), T(fx + x, fy + 0.02, fz + z, ON))
        civata(p, 'celik', fx + x, fy - 0.17, fz + z, 0.042, 0.05)
    # emiş ağzı (venturi) ve çark
    p.ekle('grafit', torna([(0.36, -0.02), (0.41, 0.0), (0.42, 0.10), (0.39, 0.17), (0.35, 0.17), (0.31, 0.10), (0.30, -0.02), (0.36, -0.02)], 48, kapat=False), T(fx, fy - 0.23, fz, ON))
    p.ekle('kaucuk', silindir(0.32, 0.01, 32, 0.002, 1), T(fx, fy - 0.236, fz, ON))
    for k in range(20):
        a = 18 * k
        ar = math.radians(a)
        b = kutu(0.125, 0.085, 0.014, 0.0)
        p.ekle('celik', b, T(fx + 0.232 * math.cos(ar), fy - 0.27, fz + 0.232 * math.sin(ar), 0, -a + 38, 0))
    p.ekle('celik', torna([(0.0, 0.085), (0.06, 0.08), (0.13, 0.03), (0.17, -0.01), (0.17, -0.03), (0, -0.03)], 32, kapat=False), T(fx, fy - 0.25, fz, ON))
    p.ekle('grafit', silindir(0.05, 0.06, 16, 0.015, 2), T(fx, fy - 0.33, fz, ON))
    # gaz girişi rakoru
    p.ekle('pirinc', silindir(0.085, 0.22, 16, 0.015, 1), T(fx + 0.46, fy - 0.31, fz, 0, 90))
    # motor ve fişi (arkada)
    p.ekle('grafit', torna([(0, 0), (0.36, 0), (0.38, 0.03), (0.38, 0.24), (0.33, 0.30), (0, 0.30)], 40, kapat=False), T(fx, fy + 0.23, fz, -ON))
    p.ekle('plastik', kutu(0.24, 0.16, 0.13, 0.02, 1), T(fx + 0.30, fy + 0.40, fz + 0.34))
    return p


def tank():
    p = Parca('tank')
    tx, ty, tz = TANK
    M = Matrix.Translation((tx, ty, tz)) @ EKSEN_X
    p.ekle('tank', kalip(yuvarlak_dortgen(2.06, 3.26, 0.98, 12), 0.82, 0.32, 6), M)
    dikis = [V(tx, ty + a, tz + b) for a, b in yuvarlak_dortgen(2.10, 3.30, 1.0, 12)]
    p.ekle('tank', supur(dikis, kesit=[(-0.03, -0.035), (0.03, -0.035), (0.03, 0.035), (-0.03, 0.035)], kapali=True, yukari=(1, 0, 0)))
    # hava supabı
    p.ekle('pirinc', silindir(0.075, 0.12, 6, 0.012, 1), T(tx, ty - 1.10, tz + 0.95, ON))
    p.ekle('pirinc', silindir(0.045, 0.16, 16, 0.01, 1), T(tx, ty - 1.18, tz + 0.95, ON))
    p.ekle('kaucuk', silindir(0.062, 0.10, 16, 0.02, 2), T(tx, ty - 1.27, tz + 0.95, ON))
    # su bağlantısı
    p.ekle('pirinc', somun(0.13, 0.15), T(tx, ty - 0.55, tz - 1.62))
    # etiket: sağ yüz (+x)
    e = levha(0.86, 1.147, (552, 512, 240, 320))
    p.ekle('atlas', e, T(tx + 0.414, ty - 0.12, tz + 0.18, 0, 0, 90))
    return p


def plaka():
    p = Parca('plaka')
    px, py, pz = PLAKA
    W, D, H = 1.86, 0.80, 0.56
    ic = H - 0.10
    # sert lehim (bakır) çekirdek ve araya dizilmiş ince paslanmaz plakalar
    p.ekle('bakir', kalip(yuvarlak_dortgen(W - 0.05, D - 0.05, 0.13, 6), ic, 0.0), T(px, py, pz))
    n = 10
    for i in range(n):
        z = -ic / 2 + ic * (i + 0.5) / n
        f = 0.012 if i % 2 else 0.0
        p.ekle('celik', kalip(yuvarlak_dortgen(W - f, D - f, 0.15, 6), 0.026, 0.006, 1), T(px, py, pz + z))
    for s in (-1, 1):
        p.ekle('celik', kalip(yuvarlak_dortgen(W + 0.03, D + 0.03, 0.16, 7), 0.05, 0.014, 2), T(px, py, pz + s * (H / 2 - 0.025)))
    ust = pz + H / 2
    # kapak plakasında preslenmiş balıksırtı desen
    for k in range(9):
        for t in (-1, 1):
            p.ekle('celik', kutu(0.034, 0.30, 0.022, 0.009, 1), T(px - 0.50 + k * 0.125, py + t * 0.125, ust + 0.002, 0, 0, t * 34))
    # dört ağız: solda üstte, sağda altta
    for x, z, yon in ((-0.70, ust, 1), (0.72, pz - H / 2, -1)):
        for y in (-0.20, 0.22):
            p.ekle('celik', silindir(0.135, 0.03, 28, 0.01, 1), T(px + x, py + y, z + yon * 0.012))
            p.ekle('pirinc', silindir(0.098, 0.13, 24, 0.014, 1), T(px + x, py + y, z + yon * 0.07))
    # bağlama saplamaları
    for x, y in ((0.74, -0.18), (0.74, 0.22)):
        p.ekle('celik', silindir(0.036, 0.16, 12, 0.008, 1), T(px + x, py + y, ust + 0.07))
        p.ekle('pirinc', somun(0.066, 0.05), T(px + x, py + y, ust + 0.035))
    return p


def gazvalfi():
    """Gaz armatürü: döküm gövde, iki emniyet bobini, modülasyon regülatörü, ölçüm ağızları, giriş ve çıkış flanşı."""
    p = Parca('gazvalfi')
    gx, gy, gz = GAZ
    # döküm gövde: ana blok, sağ yan blok, dikiş ve kaburgalar
    p.ekle('aluminyum', kutu(0.54, 0.54, 0.56, 0.05, 3), T(gx, gy, gz))
    p.ekle('aluminyum', kutu(0.26, 0.42, 0.42, 0.045, 3), T(gx + 0.34, gy + 0.02, gz - 0.02))
    p.ekle('aluminyum', kutu(0.58, 0.05, 0.60, 0.02, 1), T(gx, gy + 0.10, gz))
    for k in range(4):
        p.ekle('aluminyum', kutu(0.028, 0.36, 0.030, 0.008, 1), T(gx + 0.475, gy + 0.02, gz - 0.14 + k * 0.08))
    # giriş (alt) ve çıkış (üst) flanşı, cıvatalar, rakorlar
    for s in (-1, 1):
        p.ekle('aluminyum', kalip(yuvarlak_dortgen(0.50, 0.50, 0.10, 5), 0.075, 0.016, 2), T(gx, gy, gz + s * 0.305))
        for dx in (-0.185, 0.185):
            for dy in (-0.185, 0.185):
                p.ekle('celik', silindir(0.036, 0.05, 6, 0.006, 1), T(gx + dx, gy + dy, gz + s * 0.365))
        p.ekle('pirinc', somun(0.155, 0.10), T(gx, gy, gz + s * 0.395))
    # iki emniyet bobini (EV1, EV2): plastik gövde, çelik kelepçe, tepe somunu
    for dz in (-0.135, 0.135):
        y0 = gy - 0.27
        p.ekle('grafit', kutu(0.36, 0.27, 0.225, 0.045, 3), T(gx - 0.03, y0 - 0.145, gz + dz))
        for t in (-1, 1):
            p.ekle('celik', kutu(0.40, 0.21, 0.014, 0.004, 1), T(gx - 0.03, y0 - 0.115, gz + dz + t * 0.119))
        p.ekle('celik', kutu(0.40, 0.014, 0.25, 0.004, 1), T(gx - 0.03, y0 - 0.222, gz + dz))
        p.ekle('celik', silindir(0.074, 0.07, 24, 0.012, 2), T(gx - 0.03, y0 - 0.295, gz + dz, ON))
        p.ekle('pirinc', somun(0.046, 0.035), T(gx - 0.03, y0 - 0.345, gz + dz, ON))
    # modülasyon regülatörü: solda, yatay eksenli, tırtıllı kapaklı
    p.ekle('pirinc', silindir(0.135, 0.10, 6, 0.016, 1), T(gx - 0.31, gy, gz + 0.02, 0, 90))
    p.ekle('grafit', silindir(0.165, 0.17, 32, 0.03, 2), T(gx - 0.43, gy, gz + 0.02, 0, 90))
    p.ekle('turuncu', silindir(0.092, 0.06, 24, 0.018, 2), T(gx - 0.54, gy, gz + 0.02, 0, 90))
    # ölçüm ağızları ve ayar vidası
    for dz in (-0.12, 0.10):
        p.ekle('pirinc', silindir(0.046, 0.05, 6, 0.008, 1), T(gx + 0.36, gy - 0.215, gz + dz, ON))
        p.ekle('pirinc', silindir(0.026, 0.11, 14, 0.006, 1), T(gx + 0.36, gy - 0.27, gz + dz, ON))
    # uyarı etiketi: ana gövdenin sağ yüzü yerine öne bakan yan blokta
    p.ekle('atlas', levha(0.10, 0.10, (816, 512, 160, 160), gx + 0.36, gy - 0.193, gz - 0.01))
    # soket ve kablosu
    p.ekle('plastik', kutu(0.17, 0.13, 0.10, 0.016, 1), T(gx - 0.03, gy - 0.40, gz + 0.305))
    p.ekle('kaucuk', boru([(gx - 0.03, gy - 0.42, gz + 0.34), (gx - 0.03, gy - 0.46, gz + 0.40), (gx - 0.30, gy - 0.44, gz + 0.36), (gx - 0.42, gy - 0.36, gz - 0.20)], 0.026, 0.10, 8, 4))
    return p


def pompa():
    p = Parca('pompa')
    px, py, pz = POMPA
    # salyangoz gövde
    p.ekle('dokum', silindir(0.58, 0.40, 40, 0.07, 3), T(px, py + 0.34, pz, ON))
    p.ekle('dokum', silindir(0.17, 0.62, 24, 0.03, 2), T(px + 0.40, py + 0.34, pz + 0.38))
    p.ekle('dokum', silindir(0.19, 0.60, 24, 0.03, 2), T(px, py + 0.34, pz - 0.62))
    p.ekle('pirinc', somun(0.22, 0.13), T(px + 0.40, py + 0.34, pz + 0.68))
    p.ekle('pirinc', somun(0.24, 0.13), T(px, py + 0.34, pz - 0.88))
    # motor: soğutma kanallı gövde
    prof = [(0.0, 0.0), (0.49, 0.0), (0.50, 0.012)]
    z = 0.05
    for _ in range(5):
        prof += [(0.50, z), (0.455, z + 0.012), (0.455, z + 0.048), (0.50, z + 0.06)]
        z += 0.105
    prof += [(0.50, z), (0.47, z + 0.05), (0.42, z + 0.065), (0, z + 0.065)]
    p.ekle('aluminyum', torna(prof, 44, kapat=False), T(px, py + 0.14, pz, ON))
    p.ekle('grafit', torna([(0.0, 0.0), (0.405, 0.0), (0.405, 0.07), (0.385, 0.10), (0.0, 0.10)], 44, kapat=False), T(px, py - 0.50, pz, ON))
    p.ekle('atlas', disk(0.365, (336, 512, 200, 200), px, py - 0.603, pz))
    # bağlantı kutusu
    p.ekle('grafit', kutu(0.46, 0.34, 0.24, 0.04, 2), T(px - 0.06, py - 0.16, pz + 0.56))
    p.ekle('plastik', kutu(0.22, 0.12, 0.13, 0.02, 1), T(px - 0.06, py - 0.36, pz + 0.57))
    # otomatik hava purjörü
    p.ekle('pirinc', silindir(0.10, 0.14, 20, 0.015, 1), T(px - 0.42, py + 0.40, pz + 0.54))
    p.ekle('grafit', silindir(0.145, 0.34, 28, 0.03, 2), T(px - 0.42, py + 0.40, pz + 0.76))
    p.ekle('turuncu', silindir(0.065, 0.09, 16, 0.02, 2), T(px - 0.42, py + 0.40, pz + 0.97))
    for a in (45, 135, 225, 315):
        ar = math.radians(a)
        civata(p, 'celik', px + 0.525 * math.cos(ar), py + 0.12, pz + 0.525 * math.sin(ar), 0.05, 0.07)
    return p


def anakart():
    p = Parca('anakart')
    kx, ky, kz = KART
    W, H = 3.72, 0.95
    # kutu (tepsi)
    p.ekle('grafit', kutu(W + 0.22, 0.05, H + 0.22, 0.02, 1), T(kx, ky + 0.13, kz))
    for s in (-1, 1):
        p.ekle('grafit', kutu(0.05, 0.30, H + 0.22, 0.016, 1), T(kx + s * (W / 2 + 0.09), ky, kz))
        p.ekle('grafit', kutu(W + 0.22, 0.30, 0.05, 0.016, 1), T(kx, ky, kz + s * (H / 2 + 0.09)))
    p.ekle('kart', kutu(W, 0.04, H, 0.0), T(kx, ky + 0.03, kz))
    p.ekle('atlas', levha(W, H, (0, 240, 1024, 264), kx, ky + 0.008, kz))
    y = ky + 0.008

    def eleman(m, w, d, h, x, z, r=0.02, seg=1):
        p.ekle(m, kutu(w, d, h, r, seg), T(kx + x, y - d / 2, kz + z))

    # trafo
    eleman('dokum', 0.56, 0.20, 0.50, -1.48, 0.12, 0.012)
    eleman('grafit', 0.40, 0.34, 0.36, -1.48, 0.12, 0.03, 2)
    eleman('bakir', 0.42, 0.29, 0.20, -1.48, 0.12, 0.03, 1)
    # röleler
    for i in range(5):
        eleman('plastik' if i % 2 else 'grafit', 0.23, 0.24, 0.32, -0.92 + i * 0.29, 0.22, 0.018)
    # kondansatörler
    for x, z, r, h in ((-0.98, -0.18, 0.125, 0.36), (-0.70, -0.18, 0.125, 0.36), (-0.44, -0.20, 0.09, 0.28), (1.62, 0.26, 0.10, 0.30)):
        p.ekle('grafit', silindir(r, h, 24, 0.02, 2), T(kx + x, y - h / 2, kz + z, ON))
        p.ekle('aluminyum', silindir(r * 0.84, 0.012, 24, 0.003, 1), T(kx + x, y - h, kz + z, ON))
    # soğutucu
    eleman('aluminyum', 0.66, 0.05, 0.46, 1.02, 0.17, 0.008)
    for i in range(9):
        p.ekle('aluminyum', kutu(0.022, 0.27, 0.46, 0.005, 1), T(kx + 1.02 - 0.30 + i * 0.075, y - 0.17, kz + 0.17))
    # işlemci ve entegreler
    eleman('grafit', 0.30, 0.05, 0.30, 0.02, -0.17, 0.008)
    for x, z, w, h in ((0.40, -0.12, 0.20, 0.11), (0.40, -0.27, 0.20, 0.11), (0.70, -0.20, 0.15, 0.22), (1.62, -0.05, 0.17, 0.12)):
        eleman('grafit', w, 0.045, h, x, z, 0.006)
    # sigorta
    p.ekle('seramik', silindir(0.042, 0.24, 14, 0.01, 1), T(kx - 1.45, y - 0.07, kz - 0.25, 0, 90))
    for s in (-1, 1):
        p.ekle('celik', silindir(0.05, 0.07, 14, 0.01, 1), T(kx - 1.45 + s * 0.12, y - 0.07, kz - 0.25, 0, 90))
    # varistörler
    for x in (-0.20, -0.06):
        p.ekle('mavi', silindir(0.075, 0.05, 20, 0.02, 2), T(kx + x - 0.02, y - 0.09, kz + 0.02 - 0.0, 0, 90))
    # klemensler
    x = -1.70
    for w, m in ((0.34, 'plastik'), (0.46, 'plastik'), (0.24, 'turuncu'), (0.56, 'plastik'), (0.34, 'plastik'), (0.24, 'mavi'), (0.50, 'plastik'), (0.30, 'plastik')):
        eleman(m, w, 0.20, 0.13, x + w / 2, -0.395, 0.012)
        for i in range(int(w / 0.1)):
            p.ekle('kaucuk', kutu(0.045, 0.01, 0.05, 0.0), T(kx + x + 0.07 + i * 0.1, y - 0.203, kz - 0.395))
        x += w + 0.04
    # kablo demeti
    renk = ['kaucuk', 'plastik', 'mavi', 'turuncu', 'kaucuk', 'plastik']
    for i, m in enumerate(renk):
        x0 = -1.60 + i * 0.30
        p.ekle(m, boru([(kx + x0, y - 0.19, kz - 0.40), (kx + x0, y - 0.30, kz - 0.42), (kx + x0 - 0.10, y - 0.32, kz - 0.56), (kx - 1.70, y - 0.24 + i * 0.012, kz - 0.60), (kx - 1.90, y - 0.10, kz - 0.50 + i * 0.03)], 0.020, 0.10, 6, 4))
    for s in (-1, 1):
        for t in (-1, 1):
            p.ekle('celik', silindir(0.045, 0.03, 14, 0.01, 1), T(kx + s * (W / 2 - 0.07), y - 0.012, kz + t * (H / 2 - 0.07), ON))
    return p


# ------------------------------------------------------------------ borular, vanalar
def borular():
    p = Parca('borular')
    ex, ey, ez = E
    # alt bağlantılar
    for ad, x in BAG_X.items():
        r = 0.135 if ad in ('gidis', 'donus') else 0.105
        p.ekle('aluminyum' if ad == 'gaz' else 'bakir', boru([(x, BAG_Y, 0.55), (x, BAG_Y, -0.42)], r, 0, 20))
        p.ekle('pirinc', somun(r + 0.085, 0.17), T(x, BAG_Y, -0.13))
        p.ekle('pirinc', silindir(r + 0.045, 0.10, 20, 0.015, 1), T(x, BAG_Y, -0.25))
        p.ekle('kaucuk', silindir(r + 0.07, 0.05, 20, 0.015, 1), T(x, BAG_Y, 0.08))
    # ısıtma gidişi: eşanjör -> üç yollu vana -> gidiş bağlantısı
    vx, vy, vz = VANA
    p.ekle('bakir', boru([(ex - 1.32, ey - 0.42, ez + 0.25), (-1.0, ey - 0.42, ez + 0.25), (-1.0, ey - 0.42, 3.05), (vx, vy, 3.05), (vx, vy, vz + 0.42)], 0.115, 0.22, 18))
    p.ekle('pirinc', silindir(0.20, 0.78, 28, 0.03, 2), T(vx, vy, vz))
    p.ekle('pirinc', somun(0.22, 0.13), T(vx, vy, vz + 0.42))
    p.ekle('pirinc', silindir(0.15, 0.42, 24, 0.02, 1), T(vx + 0.26, vy, vz, 0, 90))
    p.ekle('plastik', kutu(0.44, 0.40, 0.44, 0.05, 3), T(vx, vy - 0.42, vz))
    p.ekle('grafit', silindir(0.15, 0.10, 28, 0.02, 2), T(vx, vy - 0.65, vz, ON))
    p.ekle('grafit', kutu(0.20, 0.12, 0.12, 0.02, 1), T(vx, vy - 0.50, vz - 0.27))
    p.ekle('bakir', boru([(vx, vy, vz - 0.36), (vx, vy, 1.62), (BAG_X['gidis'], BAG_Y, 1.35), (BAG_X['gidis'], BAG_Y, 0.5)], 0.115, 0.25, 18))
    # plakalı eşanjör ağızları: sol üst (birincil giriş, sıcak su çıkışı), sağ alt (birincil dönüş, soğuk su girişi)
    pl, pr, on, arka = PLAKA.x - 0.70, PLAKA.x + 0.72, PLAKA.y - 0.20, PLAKA.y + 0.22
    pu, pa = PLAKA.z + 0.36, PLAKA.z - 0.36
    p.ekle('bakir', boru([(vx + 0.46, vy, vz), (pl, vy, vz), (pl, on, vz - 0.12), (pl, on, pu)], 0.088, 0.16, 14))
    p.ekle('bakir', boru([(pr, on, pa), (pr, on, 1.26), (0.84, -0.42, 1.20), (POMPA.x, POMPA.y + 0.34, 1.24), (POMPA.x, POMPA.y + 0.34, 1.40)], 0.088, 0.16, 14))
    # ısıtma dönüşü: bağlantı -> pompa -> eşanjör
    p.ekle('bakir', boru([(BAG_X['donus'], BAG_Y, 0.5), (BAG_X['donus'], BAG_Y, 1.02), (POMPA.x, POMPA.y + 0.34, 1.18), (POMPA.x, POMPA.y + 0.34, 1.46)], 0.115, 0.22, 18))
    p.ekle('bakir', boru([(POMPA.x + 0.40, POMPA.y + 0.34, POMPA.z + 0.72), (POMPA.x + 0.40, POMPA.y + 0.34, 3.22), (1.86, ey + 0.05, 3.42), (1.86, ey + 0.05, ez - 0.45), (ex + 1.32, ey + 0.05, ez - 0.45)], 0.115, 0.2, 18))
    # gaz: bağlantı -> gaz valfi -> fan emişi
    gx, gy, gz = GAZ
    p.ekle('aluminyum', boru([(0, BAG_Y, 0.5), (0, BAG_Y, 1.75), (gx * 0.6, 0.24, 2.13), (gx, gy, 2.13), (gx, gy, gz - 0.40)], 0.082, 0.15, 14))
    p.ekle('aluminyum', boru([(gx, gy, gz + 0.40), (gx, gy, 3.13), (gx + 0.1, -0.98, 3.13), (1.70, -0.98, 3.13), (1.70, -0.98, F.z - 0.02), (1.70, F.y - 0.31, F.z), (F.x + 0.55, F.y - 0.31, F.z)], 0.062, 0.13, 12))
    # soğuk su: akış grubu -> plakalı eşanjör; sıcak su: plakalı eşanjör -> çıkış
    p.ekle('bakir', boru([(BAG_X['soguk'], BAG_Y, 0.5), (BAG_X['soguk'], BAG_Y, 1.22), (pr, arka, 1.20), (pr, arka, pa)], 0.082, 0.14, 14))
    p.ekle('grafit', silindir(0.15, 0.36, 24, 0.03, 2), T(BAG_X['soguk'], BAG_Y, 0.86))
    p.ekle('bakir', boru([(pl, arka, pu), (pl, arka, 2.26), (pl, 0.52, 2.26), (BAG_X['sicak'], 0.55, 1.45), (BAG_X['sicak'], BAG_Y, 1.0), (BAG_X['sicak'], BAG_Y, 0.5)], 0.082, 0.17, 14))
    # genleşme tankı esnek hortumu
    p.ekle('celik', boru([(TANK.x, TANK.y - 0.55, TANK.z - 1.68), (TANK.x, TANK.y - 0.55, 3.12), (-1.86, 0.62, 3.0), (-1.0, 0.95, 1.95), (0.9, 0.95, 1.75), (POMPA.x, 0.30, 1.9)], 0.062, 0.3, 12))
    # atık gaz kanalı (eşanjör -> baca)
    p.ekle('grafit', supur(yuvarla([(ex, ey + 0.55, ez + 1.46), (ex, ey + 0.55, 6.35), (0, 0.6, 6.72), (0, 0.6, 7.2)], 0.3, 8), 0.31, 32))
    # yoğuşma suyu: sifon ve hortum
    p.ekle('grafit', boru([(ex, ey + 0.45, ez - 1.40), (ex, ey + 0.45, 3.0)], 0.10, 0, 16))
    p.ekle('plastik', silindir(0.24, 0.62, 28, 0.06, 3), T(ex, ey + 0.55, 2.72))
    p.ekle('plastik', boru([(ex, ey + 0.55, 2.5), (ex, ey + 0.62, 0.6), (0.38, 0.92, 0.3), (0.38, 0.92, -0.34)], 0.07, 0.2, 12))
    # emniyet ventili
    p.ekle('pirinc', silindir(0.10, 0.34, 20, 0.02, 1), T(1.86, 0.2, 1.50))
    p.ekle('turuncu', silindir(0.12, 0.12, 20, 0.03, 2), T(1.86, 0.2, 1.72))
    # sensör kabloları
    p.ekle('kaucuk', boru([(-0.98, ey - 0.42, 4.2), (-0.86, -0.62, 4.0), (-0.86, -0.72, 3.4), (-0.92, -0.80, 2.0), (-1.0, -0.86, 1.34)], 0.022, 0.15, 6))
    p.ekle('grafit', kutu(0.16, 0.18, 0.14, 0.03, 1), T(-1.0, ey - 0.46, 4.2))
    return p


def tesisat():
    """Kombinin altındaki küresel vanalar ve inen borular: yalnız ana ekran sahnesinde görünür."""
    p = Parca('tesisat')
    for ad, x in BAG_X.items():
        r = 0.135 if ad in ('gidis', 'donus') else 0.105
        kol = {'gaz': 'sari', 'soguk': 'mavi'}.get(ad, 'turuncu')
        z = -0.92 if ad != 'gaz' else -1.02
        p.ekle('pirinc', somun(r + 0.095, 0.20), T(x, BAG_Y, z + 0.33))
        p.ekle('pirinc', torna([(r + 0.03, -0.28), (r + 0.05, -0.22), (r + 0.115, -0.13), (r + 0.13, 0), (r + 0.115, 0.13), (r + 0.05, 0.22), (r + 0.03, 0.28)], 28), T(x, BAG_Y, z))
        p.ekle('pirinc', somun(r + 0.085, 0.18), T(x, BAG_Y, z - 0.34))
        p.ekle('pirinc', silindir(0.065, 0.30, 16, 0.01, 1), T(x, BAG_Y - r - 0.20, z, ON))
        p.ekle('celik', somun(0.055, 0.05), T(x, BAG_Y - r - 0.42, z, ON))
        p.ekle(kol, kutu(0.50, 0.055, 0.15, 0.025, 2), T(x, BAG_Y - r - 0.37, z, 0, -90 if ad != 'gaz' else -78))
        p.ekle('sari' if ad == 'gaz' else 'bakir', boru([(x, BAG_Y, z - 0.38), (x, BAG_Y, -2.7)], r * 0.92, 0, 20))
        p.ekle('grafit', silindir(r + 0.06, 0.07, 20, 0.015, 1), T(x, BAG_Y, -1.92))
    return p


BILESENLER = {'esanjor': (esanjor, E), 'yanma': (yanma, V(E.x, E.y - 0.84, E.z)), 'fan': (fan, F), 'tank': (tank, TANK),
              'gazvalfi': (gazvalfi, GAZ), 'pompa': (pompa, POMPA), 'plaka': (plaka, PLAKA), 'anakart': (anakart, KART)}


# ------------------------------------------------------------------ malzemeler
def malzemeler(cikti, ayrinti=False):
    """ayrinti=True: yalnız Cycles posterleri için ek mikro pürüz/yön; GLB'ye çıkmaz."""
    sozluk = {}
    img = {}
    for ad in ('atlas', 'delik'):
        yol = os.path.join(cikti, ad + '.png')
        if os.path.exists(yol):
            img[ad] = bpy.data.images.load(yol)
    for ad, (renk, metal, puruz, vernik, vp) in MALZEME.items():
        m = bpy.data.materials.new(ad)
        m.use_nodes = True
        nt = m.node_tree
        b = nt.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*renk, 1)
        b.inputs['Metallic'].default_value = metal
        b.inputs['Roughness'].default_value = puruz
        if ayrinti:
            b.inputs['Coat Weight'].default_value = vernik
            b.inputs['Coat Roughness'].default_value = vp
        if ad in ('atlas', 'ekran', 'brulor'):
            t = nt.nodes.new('ShaderNodeTexImage')
            t.image = img.get('delik' if ad == 'brulor' else 'atlas')
            t.interpolation = 'Cubic'
            if ad == 'brulor':
                mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'
                mix.inputs['Factor'].default_value = 1
                mix.inputs['B'].default_value = (*renk, 1)
                uvn = nt.nodes.new('ShaderNodeUVMap'); vm = nt.nodes.new('ShaderNodeMapping')
                vm.inputs['Scale'].default_value = (1, 9, 1)
                nt.links.new(uvn.outputs[0], vm.inputs[0]); nt.links.new(vm.outputs[0], t.inputs[0])
                nt.links.new(t.outputs['Color'], mix.inputs['A']); nt.links.new(mix.outputs['Result'], b.inputs['Base Color'])
            elif ad == 'ekran':
                b.inputs['Base Color'].default_value = (0.004, 0.0045, 0.006, 1)
                nt.links.new(t.outputs['Color'], b.inputs['Emission Color'])
                b.inputs['Emission Strength'].default_value = 1.15
                b.inputs['Roughness'].default_value = 0.08
                b.inputs['Coat Weight'].default_value = 1.0; b.inputs['Coat Roughness'].default_value = 0.03
            else:
                nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
        if ad == 'saydam':  # ince cam: saydam + kenarda güçlenen yansıma
            tr = nt.nodes.new('ShaderNodeBsdfTransparent'); gl = nt.nodes.new('ShaderNodeBsdfGlossy'); fr = nt.nodes.new('ShaderNodeFresnel'); ms = nt.nodes.new('ShaderNodeMixShader')
            tr.inputs['Color'].default_value = (0.93, 0.97, 1.0, 1); gl.inputs['Roughness'].default_value = puruz; fr.inputs['IOR'].default_value = 1.32
            nt.links.new(fr.outputs[0], ms.inputs[0]); nt.links.new(tr.outputs[0], ms.inputs[1]); nt.links.new(gl.outputs[0], ms.inputs[2])
            nt.links.new(ms.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
        if ad == 'dolu':  # kapak yerindeyken görünmez
            nt.links.new(nt.nodes.new('ShaderNodeBsdfTransparent').outputs[0], nt.nodes['Material Output'].inputs['Surface'])
        if ad == 'isik':
            b.inputs['Emission Color'].default_value = (1.0, 0.15, 0.008, 1)
            b.inputs['Emission Strength'].default_value = 1.1
        if ayrinti and ad in ('aluminyum', 'dolu', 'dokum', 'sac', 'celik', 'bakir', 'tank'):
            tex = nt.nodes.new('ShaderNodeTexNoise')
            co = nt.nodes.new('ShaderNodeTexCoord')
            nt.links.new(co.outputs['Object'], tex.inputs['Vector'])
            tex.inputs['Scale'].default_value = {'aluminyum': 42, 'dolu': 42, 'dokum': 38, 'sac': 7, 'celik': 5, 'bakir': 4, 'tank': 60}[ad]
            tex.inputs['Detail'].default_value = 4
            if ad in ('aluminyum', 'dolu', 'dokum', 'tank'):
                bump = nt.nodes.new('ShaderNodeBump')
                bump.inputs['Strength'].default_value = {'aluminyum': 0.16, 'dolu': 0.16, 'dokum': 0.35, 'tank': 0.05}[ad]
                bump.inputs['Distance'].default_value = 0.012
                nt.links.new(tex.outputs[0], bump.inputs['Height']); nt.links.new(bump.outputs[0], b.inputs['Normal'])
            ramp = nt.nodes.new('ShaderNodeMapRange')
            ramp.inputs['From Min'].default_value = 0.3; ramp.inputs['From Max'].default_value = 0.7
            ramp.inputs['To Min'].default_value = max(0.05, puruz - 0.09); ramp.inputs['To Max'].default_value = puruz + 0.10
            nt.links.new(tex.outputs[0], ramp.inputs['Value']); nt.links.new(ramp.outputs[0], b.inputs['Roughness'])
        sozluk[ad] = m
    return sozluk


def kapak_dolu(mlz):
    """Brülör sökülmüş görünümler: yanma odası kapağının penceresi kapanır, döküm yüzü görünür."""
    for ad in ('dolu', 'saydam'):
        nt = mlz[ad].node_tree
        kaynak = nt.nodes['Principled BSDF'] if ad == 'dolu' else nt.nodes.new('ShaderNodeBsdfTransparent')
        nt.links.new(kaynak.outputs[0], nt.nodes['Material Output'].inputs['Surface'])


def kur(cikti, ayrinti=False, mlz=None):
    """Sahneyi sıfırlar, bütün düğümleri kurar; ad -> nesne sözlüğü döndürür. mlz verilirse malzemeler oraya yazılır."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sozluk = malzemeler(cikti, ayrinti)
    if mlz is not None:
        mlz.update(sozluk)
    mlz = sozluk
    n = {}
    n['govde'] = nesneye(govde(), mlz)
    n['baca'] = nesneye(baca(), mlz)
    n['borular'] = nesneye(borular(), mlz)
    n['kapak'] = nesneye(kapak(), mlz, pivot=(0, -1.3, 3.6))
    n['tesisat'] = nesneye(tesisat(), mlz); n['tesisat'].hide_render = True
    for ad, (f, pv) in BILESENLER.items():
        n[ad] = nesneye(f(), mlz, pivot=tuple(pv))
    return n
