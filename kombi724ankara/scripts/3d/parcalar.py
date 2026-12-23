# Bilgi merkezinin parça portreleri: 3D kombi modelinde ayrı düğümü olmayan 22 parça (vana, sensör, elektrot, sifon, filtre…)
# ve "Kombi nasıl çalışır" yazılarının altı kesiti (pompa, genleşme tankı, vana, gaz-hava yolu, yoğuşma, iki kombi türü).
#   python parcalar.py <doku-klasoru> <ad> [ornek] [olcek]     ad: PARCALAR sözlüğündeki anahtarlar; adsız çağrı listeyi yazar
# Işık ve malzemeler kombininkiyle aynıdır; portreler posterler.py "parca-*" çıktılarıyla yan yana durur. Çıktı: poster-parca-<ad>.png
# İç düzeni göstermesi gereken parçalar kesit (önü açık) ya da saydam gövdeyle çizilir. Oklar: mavi su/hava, kırmızı sıcak, sarı gaz.
import math
import os
import random
import sys
import time

import bpy  # bmesh ve mathutils bpy ile gelir: önce yüklenir
import bmesh
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import esyalar  # noqa: E402
import kombi  # noqa: E402
import studyo  # noqa: E402
from esyalar import ON, damla, isikli, levha, malzeme_ekle, manometre as gosterge, yazi3d  # noqa: E402
from geometri import Parca, T, boru, cerceve, kalip, kutu, nesneye, silindir, somun, supur, torna, yuvarlak_dortgen, yuvarla  # noqa: E402
from yazilar import halka, kure, ok, on  # noqa: E402

SAG, SOL, ALT = T(0, 0, 0, 0, 90), T(0, 0, 0, 0, -90), T(0, 0, 0, 180)  # z ekseni → sağ, sol, aşağı


# ------------------------------------------------------------------ yardımcılar
def dis(r, h, hatve=0.075, derin=0.032, seg=56):
    """Dış diş."""
    n = max(2, round(h / hatve)); a = h / n; p = [(0, -h / 2), (r - derin, -h / 2)]
    for i in range(n):
        z = -h / 2 + a * i; p += [(r - derin, z + a * .12), (r, z + a * .45), (r, z + a * .55), (r - derin, z + a * .88)]
    return torna(p + [(r - derin, h / 2), (0, h / 2)], seg, kapat=False)


def tirtil(r, h, n=16, derin=0.05, pah=0.05):
    """Parmakla çevrilen dilimli kapak."""
    k = n * 10; return kalip([((r - derin * (0.5 - 0.5 * math.cos(n * a)) ** 0.8) * math.cos(a), (r - derin * (0.5 - 0.5 * math.cos(n * a)) ** 0.8) * math.sin(a)) for a in (math.tau * i / k for i in range(k))], h, pah, 3)


def yay(r, h, tur, tel=0.035):
    n = round(tur * 28); return supur([(r * math.cos(math.tau * tur * i / n), r * math.sin(math.tau * tur * i / n), h * i / n) for i in range(n + 1)], tel, 10)


def dilim(profil, a0, a1, seg=96):
    """Kapalı (r, z) kesitini a0–a1 derece arasında döndürür: önü açık gövde."""
    bm = bmesh.new(); bm.loops.layers.uv.new('UVMap'); n = max(2, round(seg * abs(a1 - a0) / 360)); H = []
    for i in range(n + 1):
        a = math.radians(a0 + (a1 - a0) * i / n); H.append([bm.verts.new((r * math.cos(a), r * math.sin(a), z)) for r, z in profil])
    m = len(profil)
    for A, B in zip(H, H[1:]):
        for k in range(m):
            bm.faces.new([A[k], B[k], B[(k + 1) % m], A[(k + 1) % m]])
    bm.faces.new(H[0][::-1]); bm.faces.new(H[-1]); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm


def kablo(p, m, yol, r=0.055, kose=0.45, M=None):
    p.ekle(m, boru(yol, r, kose, 14, 9), M)


def korugan(yol, r, adim=0.11, derin=0.045, kose=0.6, seg=28):
    """Körüklü hortum: çapı yol boyunca dalgalanır."""
    P = yuvarla(yol, kose, 14); Q = [P[0]]; d = adim / 6  # eşit aralıklı noktalar
    for a, b in zip(P, P[1:]):
        L = (b - a).length; n = max(1, round(L / d)); Q += [a + (b - a) * i / n for i in range(1, n + 1)]
    bm = supur(Q, r, seg, kapak=False); bm.verts.ensure_lookup_table(); u = 0.0
    for i, c in enumerate(Q):
        u += (c - Q[i - 1]).length if i else 0; k = 1 - derin / r * (0.5 - 0.5 * math.cos(math.tau * u / adim))
        for v in bm.verts[i * seg:(i + 1) * seg]:
            v.co = c + (v.co - c) * k
    bm.normal_update(); return bm


def orgulu(p, yol, r, kose=0.8, n=12, tel=0.021, hatve=1.15):
    """Çelik örgülü esnek hortum."""
    P = yuvarla(yol, kose, 16); Q = [P[0]]
    for a, b in zip(P, P[1:]):
        L = (b - a).length; m = max(1, round(L / 0.05)); Q += [a + (b - a) * i / m for i in range(1, m + 1)]
    p.ekle('koyu', supur(Q, r * 0.95, 24)); tan = [(Q[min(i + 1, len(Q) - 1)] - Q[max(i - 1, 0)]).normalized() for i in range(len(Q))]
    ref = Vector((0, 1, 0)); nor = (ref - tan[0] * ref.dot(tan[0])).normalized(); N = []
    for i, t in enumerate(tan):
        if i:
            e = tan[i - 1].cross(t)
            if e.length > 1e-8:
                nor = Matrix.Rotation(tan[i - 1].angle(t), 3, e.normalized()) @ nor
        N.append((nor.copy(), t.cross(nor)))
    uz = [0.0]
    for a, b in zip(Q, Q[1:]):
        uz.append(uz[-1] + (b - a).length)
    for s in (-1, 1):
        for k in range(n):
            f = [math.tau * (k / n + s * u / hatve) for u in uz]
            p.ekle('krom', supur([c + (a * math.cos(q) + b * math.sin(q)) * (r + (0.006 if s > 0 else -0.004)) for c, (a, b), q in zip(Q, N, f)], tel, 6, kapak=False))


def uc(p, M, r, m='pirinc', boy=0.40, somunlu=0.30):
    """Rakor ucu: altıgen, dış diş, karanlık ağız. M'nin z ekseni dışa bakar."""
    if somunlu:
        p.ekle(m, somun(r * 1.36, somunlu), M @ T(0, 0, somunlu / 2))
    p.ekle(m, dis(r, boy), M @ T(0, 0, somunlu + boy / 2)); p.ekle('koyu', silindir(r * 0.70, 0.012, 44, 0.003, 1), M @ T(0, 0, somunlu + boy + 0.003))


def seffaf(mlz, ad='seffaf', renk=(0.46, 0.62, 0.80), dip=0.13, kenar=0.82):
    """Saydam plastik ya da cam: karşıdan içi görünür, kenarda koyulaşır (beyaz sayfada sınırı belli olsun)."""
    m = bpy.data.materials.new(ad); m.use_nodes = True; nt = m.node_tree; pb = nt.nodes['Principled BSDF']
    pb.inputs['Base Color'].default_value = (*renk, 1); pb.inputs['Roughness'].default_value = 0.07; pb.inputs['Coat Weight'].default_value = 1.0; pb.inputs['Coat Roughness'].default_value = 0.03
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.5; us = nt.nodes.new('ShaderNodeMath'); us.operation = 'POWER'; us.inputs[1].default_value = 2.6
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = dip; mr.inputs['To Max'].default_value = kenar; mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lw.outputs['Facing'], us.inputs[0]); nt.links.new(us.outputs[0], mr.inputs['Value']); nt.links.new(mr.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(pb.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], nt.nodes['Material Output'].inputs['Surface']); mlz[ad] = m


def alevler(p, x0, x1, y, z, n, boy=0.62, en=0.105, tohum=5):
    """Brülör çubuğunun üstünde yan yana alev dilleri (malzeme: alev)."""
    rs = random.Random(tohum)
    for i in range(n):
        b, w = boy * rs.uniform(0.82, 1.15), en * rs.uniform(0.9, 1.12); x = x0 + (x1 - x0) * (i + 0.5) / n + rs.uniform(-0.02, 0.02)
        pr = [(0, 0), (w * 0.72, b * 0.05), (w, b * 0.20), (w * 0.84, b * 0.46), (w * 0.42, b * 0.76), (0, b)]
        p.ekle('alev', torna(pr, 14, kapat=False), T(x, y + rs.uniform(-0.05, 0.05), z, rs.uniform(-4, 4), rs.uniform(-5, 5)))


def bitir(p, mlz, donus=None):
    o = nesneye(p, mlz)
    if donus is not None:
        o.matrix_world = donus
    return [o]


# ------------------------------------------------------------------ su yolu
def vana(mlz):
    """Üç yollu vana: üç ağızlı pirinç gövde, üstünde motor."""
    p = Parca('vana')
    p.ekle('pirinc', silindir(0.44, 1.7, 56, 0.05, 3), SAG); p.ekle('pirinc', torna([(0, -0.60), (0.36, -0.56), (0.56, -0.34), (0.63, 0), (0.56, 0.34), (0.42, 0.56), (0.42, 0.80), (0, 0.80)], 72, kapat=False))
    uc(p, T(0.80, 0, 0) @ SAG, 0.42); uc(p, T(-0.80, 0, 0) @ SOL, 0.42); p.ekle('pirinc', silindir(0.40, 0.5, 48, 0.03, 2), T(0, 0, -0.62)); uc(p, T(0, 0, -0.80) @ ALT, 0.40)
    p.ekle('celik', halka(0.445, 0.035, 56, 12), T(0, 0, 0.72)); p.ekle('celik', boru([(-0.16, -0.43, 0.72), (-0.16, -0.66, 0.72), (0.16, -0.66, 0.72), (0.16, -0.43, 0.72)], 0.035, 0.1, 10))
    p.ekle('grafit', silindir(0.56, 0.24, 64, 0.05, 3), T(0, 0, 0.92)); p.ekle('grafit', kutu(1.52, 1.22, 1.02, 0.17, 6), T(0.10, 0, 1.53)); p.ekle('gri', kutu(1.26, 0.96, 0.10, 0.045, 4), T(0.10, 0, 2.06))
    for x in (-0.44, 0.64):
        for y in (-0.38, 0.38):
            p.ekle('celik', silindir(0.055, 0.04, 20, 0.012, 2), T(x, y, 2.115))
    k = [(-0.44, 0), (-0.22, 0.19), (-0.22, 0.07), (0.22, 0.07), (0.22, 0.19), (0.44, 0), (0.22, -0.19), (0.22, -0.07), (-0.22, -0.07), (-0.22, -0.19)]
    p.ekle('kor', on(kalip(k, 0.05, 0.015, 2)), T(0.10, -0.62, 1.55))
    p.ekle('plastik', kutu(0.30, 0.50, 0.36, 0.05, 3), T(0.98, 0, 1.46)); p.ekle('ak', kutu(0.26, 0.40, 0.27, 0.03, 2), T(1.20, 0, 1.46))
    for i, m in enumerate(('kor', 'mavi', 'koyu')):
        kablo(p, m, [(1.30, -0.11 + 0.11 * i, 1.46), (1.62, -0.11 + 0.11 * i, 1.46), (1.78, -0.10 + 0.08 * i, 0.98), (2.10, -0.12 + 0.05 * i, 0.70)], 0.042, 0.3)
    return bitir(p, mlz)


def turbin(mlz):
    """Akış türbini kesiti: yönlendirici kanatlar, mıknatıslı pervane."""
    p = Parca('turbin')
    p.ekle('gri', dilim([(0.86, -0.92), (0.92, -0.92), (0.92, 0.92), (0.86, 0.92)], -48, 188), SAG)
    for s in (-1, 1):
        p.ekle('gri', torna([(0.60, -0.15), (0.99, -0.15), (1.02, -0.12), (1.02, 0.12), (0.99, 0.15), (0.60, 0.15), (0.60, -0.15)], 96, kapat=False), T(s * 1.02, 0, 0) @ SAG); p.ekle('kaucuk', halka(0.955, 0.055, 96, 14), T(s * 0.82, 0, 0) @ SAG)
        p.ekle('pirinc', somun(0.96, 0.34, 0.60), T(s * 1.33, 0, 0) @ SAG); p.ekle('pirinc', silindir(0.70, 0.44, 64, 0.03, 2, delik=0.60), T(s * 1.70, 0, 0) @ SAG); p.ekle('pirinc', torna([(0.66, -0.2), (0.735, -0.15), (0.735, 0.15), (0.66, 0.2)], 64, kapat=False), T(s * 1.72, 0, 0) @ SAG)

    def kanat(r0, r1, h, bur, kal, n=9, m=12):
        """Merkez çevresinde burulan ince kanat (eksen z)."""
        bm = bmesh.new(); bm.loops.layers.uv.new('UVMap')
        v = [[bm.verts.new(((r0 + (r1 - r0) * j / n) * math.cos(math.radians(bur) * (i / m - .5)), (r0 + (r1 - r0) * j / n) * math.sin(math.radians(bur) * (i / m - .5)), h * (i / m - .5))) for j in range(n + 1)] for i in range(m + 1)]
        for i in range(m):
            for j in range(n):
                bm.faces.new([v[i][j], v[i][j + 1], v[i + 1][j + 1], v[i + 1][j]])
        bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=kal); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm
    for i in range(6):
        p.ekle('ak', kanat(0.16, 0.85, 0.34, 14, 0.045), T(-0.60, 0, 0) @ SAG @ T(rz=60 * i + 12))
    p.ekle('ak', torna([(0, -0.42), (0.10, -0.38), (0.18, -0.20), (0.18, 0.17), (0, 0.17)], 48, kapat=False), T(-0.60, 0, 0) @ SAG)
    for i in range(7):
        p.ekle('kor', kanat(0.22, 0.79, 0.62, 62, 0.055), T(0.12, 0, 0) @ SAG @ T(rz=360 / 7 * i))
    p.ekle('kor', silindir(0.25, 0.74, 56, 0.05, 3), T(0.12, 0, 0) @ SAG); p.ekle('celik', silindir(0.05, 2.0, 20, 0.01, 1), SAG)
    p.ekle('koyu', torna([(0.25, -0.09), (0.44, -0.09), (0.46, -0.07), (0.46, 0.07), (0.44, 0.09), (0.25, 0.09)], 64, kapat=False), T(0.60, 0, 0) @ SAG)
    for i in range(4):
        a = math.radians(45 + 90 * i); p.ekle('krom', kutu(0.15, 0.10, 0.16, 0.02, 2), T(0.60, 0.46 * math.cos(a), 0.46 * math.sin(a), 90 - math.degrees(a)))
    ok(p, 'su', [(-1.15, -0.55, -1.42), (0.95, -0.55, -1.42)], 0.075, 0.20)
    return bitir(p, mlz)


def debi(mlz):
    """Debi sensörü: akış grubunun dışına oturan üç telli Hall sensörü."""
    p = Parca('debi')
    p.ekle('grafit', silindir(0.62, 1.9, 72, 0.06, 4), SAG); p.ekle('grafit', silindir(0.70, 0.16, 72, 0.04, 3), T(-0.80, 0, 0) @ SAG); p.ekle('grafit', silindir(0.70, 0.16, 72, 0.04, 3), T(0.80, 0, 0) @ SAG)
    uc(p, T(0.92, 0, 0) @ SAG, 0.46); uc(p, T(-0.92, 0, 0) @ SOL, 0.46)
    p.ekle('ak', on(kalip([(-0.42, 0.055), (0.12, 0.055), (0.12, 0.15), (0.40, 0), (0.12, -0.15), (0.12, -0.055), (-0.42, -0.055)], 0.06, 0.015, 2)), T(0, -0.60, -0.24))
    p.ekle('koyu', kutu(1.02, 0.80, 0.18, 0.06, 4), T(0, 0, 0.62)); p.ekle('ak', kutu(0.86, 0.62, 0.42, 0.10, 5), T(0, 0, 0.86)); p.ekle('kor', kutu(0.44, 0.06, 0.12, 0.02, 2), T(0, -0.31, 0.88))
    for s in (-1, 1):
        p.ekle('celik', silindir(0.075, 0.06, 6, 0.012, 1), T(s * 0.42, -0.25, 0.73))
    p.ekle('koyu', kutu(0.20, 0.42, 0.26, 0.05, 3), T(0.50, 0, 0.88))
    for i, m in enumerate(('kor', 'koyu', 'sari')):
        y = -0.12 + 0.12 * i; kablo(p, m, [(0.56, y, 0.88), (0.98, y, 0.88), (1.36, y - 0.20, 1.24), (1.80, y - 0.30, 0.62), (1.86, y - 0.30, 0.18)], 0.046, 0.42)
    p.ekle('ak', kutu(0.30, 0.52, 0.42, 0.045, 3), T(1.87, -0.30, 0.0)); p.ekle('gri', kutu(0.22, 0.44, 0.14, 0.02, 2), T(1.87, -0.30, -0.26))
    return bitir(p, mlz)


def akisanahtari(mlz):
    """Su akış anahtarı kesiti: yaylı, mıknatıslı piston; dışında dil kontak."""
    p = Parca('akisanahtari')
    p.ekle('gri', dilim([(0.54, -1.10), (0.60, -1.10), (0.60, 1.10), (0.54, 1.10)], -52, 182), SAG)
    for s, M in ((-1, SOL), (1, SAG)):
        p.ekle('grafit', torna([(0.38, -0.12), (0.66, -0.12), (0.70, -0.08), (0.70, 0.08), (0.66, 0.12), (0.38, 0.12)], 80, kapat=False), T(s * 1.12, 0, 0) @ SAG); uc(p, T(s * 1.22, 0, 0) @ M, 0.44)
    p.ekle('kor', torna([(0, -0.36), (0.24, -0.34), (0.44, -0.16), (0.485, -0.02), (0.485, 0.30), (0.46, 0.34), (0, 0.34)], 72, kapat=False), T(-0.28, 0, 0) @ SAG)
    p.ekle('krom', silindir(0.492, 0.17, 72, 0.015, 2), T(-0.12, 0, 0) @ SAG); p.ekle('celik', yay(0.33, 0.92, 6.5, 0.042), T(0.08, 0, 0) @ SAG)
    for x in (-0.52, 0.32):  # kontağı tutan kelepçeler
        p.ekle('celik', dilim([(0.602, -0.08), (0.635, -0.08), (0.635, 0.08), (0.602, 0.08)], 60, 182), T(x, 0, 0) @ SAG)
    p.ekle('koyu', kutu(1.24, 0.46, 0.36, 0.07, 4), T(-0.10, 0, 0.80)); p.ekle('kor', kutu(0.12, 0.47, 0.37, 0.05, 3), T(-0.52, 0, 0.80))
    for i, m in enumerate(('kor', 'koyu')):
        y = -0.09 + 0.18 * i; kablo(p, m, [(0.50, y, 0.80), (0.92, y, 0.80), (1.30, y, 1.22), (1.90, y, 1.02)], 0.052, 0.45)
    ok(p, 'su', [(-1.35, -0.45, -1.02), (0.55, -0.45, -1.02)], 0.070, 0.19)
    return bitir(p, mlz)


def emniyet(mlz):
    """Emniyet ventili: pirinç gövde, kırmızı ayar kapağı, yan tahliye borusu."""
    p = Parca('emniyet')
    p.ekle('pirinc', torna([(0, -0.62), (0.40, -0.62), (0.44, -0.58), (0.58, -0.30), (0.62, 0), (0.58, 0.28), (0.46, 0.50), (0.44, 0.92), (0.40, 0.96), (0, 0.96)], 80, kapat=False)); uc(p, T(0, 0, -0.54) @ ALT, 0.42, boy=0.46)
    p.ekle('pirinc', silindir(0.40, 0.7, 56, 0.03, 2), T(0.56, 0, -0.02) @ SAG); p.ekle('pirinc', somun(0.52, 0.30), T(0.98, 0, -0.02) @ SAG)
    p.ekle('pirinc', torna([(0.47, -0.03), (0.50, 0), (0.47, 0.03)], 72, kapat=False), T(0, 0, 0.66))
    p.ekle('kor', tirtil(0.70, 0.66, 14, 0.075, 0.06), T(0, 0, 1.24)); p.ekle('kor', torna([(0.66, 0), (0.60, 0.10), (0.42, 0.18), (0, 0.21)], 80, kapat=False), T(0, 0, 1.53)); p.ekle('kor', silindir(0.52, 0.10, 64, 0.03, 2), T(0, 0, 0.90))
    p.ekle('ak', levha(0.74, 0.36, 0.10, 0.09, 0.03, 3), T(0, -0.665, 1.26))
    p.ekle('bakir', boru([(1.08, 0, -0.02), (1.72, 0, -0.02), (1.72, 0, -1.02)], 0.235, 0.42, 36, 12)); p.ekle('koyu', silindir(0.175, 0.012, 36, 0.003, 1), T(1.72, 0, -1.026)); p.ekle('bakir', silindir(0.262, 0.10, 40, 0.02, 2), T(1.72, 0, -0.98))
    o = bitir(p, mlz); y = yazi3d(mlz, '3 bar', 0.225, 0.012, 'laci', 0.002); y.matrix_world = T(0, -0.722, 1.182, 90); d = damla(mlz, 0.15); d.matrix_world = T(1.72, 0, -1.42); d2 = damla(mlz, 0.10, 'd2'); d2.matrix_world = T(1.72, 0, -1.76)
    return o + [y, d, d2]


def doldurma(mlz):
    """Doldurma musluğu: mavi çevirmeli kol, örgülü bağlantı hortumu."""
    p = Parca('doldurma')
    p.ekle('pirinc', silindir(0.38, 1.5, 56, 0.05, 3), SAG); p.ekle('pirinc', torna([(0, -0.50), (0.30, -0.47), (0.50, -0.26), (0.55, 0), (0.50, 0.26), (0.36, 0.46), (0.36, 0.82), (0, 0.82)], 72, kapat=False)); uc(p, T(0.72, 0, 0) @ SAG, 0.38)
    p.ekle('pirinc', somun(0.46, 0.22), T(0, 0, 0.72)); p.ekle('celik', silindir(0.13, 0.4, 24, 0.02, 2), T(0, 0, 0.98))
    p.ekle('mavi', tirtil(0.80, 0.40, 8, 0.17, 0.09), T(0, 0, 1.28)); p.ekle('mavi', silindir(0.40, 0.14, 56, 0.05, 4), T(0, 0, 1.52)); p.ekle('ak', silindir(0.25, 0.04, 48, 0.012, 2), T(0, 0, 1.60))
    k = [(-0.05, -0.16), (0.05, -0.16), (0.05, 0.02), (0.13, 0.02), (0, 0.17), (-0.13, 0.02), (-0.05, 0.02)]; p.ekle('laci', kalip(k, 0.02, 0.004, 1), T(0, 0, 1.625, 0, 0, 40))
    p.ekle('pirinc', somun(0.50, 0.34), T(-0.92, 0, 0) @ SAG); p.ekle('krom', silindir(0.33, 0.34, 48, 0.04, 3), T(-1.22, 0, 0) @ SAG)
    orgulu(p, [(-1.32, 0, 0), (-2.05, 0, 0), (-2.25, -0.10, -1.05), (-1.30, -0.45, -1.40), (0.15, -0.62, -1.32)], 0.245, 0.75)
    M = T(0.15, -0.62, -1.32, 0, 90 - 3, -6); p.ekle('krom', silindir(0.33, 0.36, 48, 0.04, 3), M @ T(0, 0, 0.10)); p.ekle('pirinc', somun(0.48, 0.32), M @ T(0, 0, 0.42)); p.ekle('koyu', silindir(0.26, 0.012, 36, 0.003, 1), M @ T(0, 0, 0.585))
    return bitir(p, mlz)


def purjor(mlz):
    """Otomatik hava purjörü kesiti: şamandıra suyla yükselir, ağzı kapatır."""
    p = Parca('purjor'); a0, a1 = -62, 188
    govde = [(0.66, -0.95), (0.72, -0.90), (0.72, 0.62), (0.66, 0.78), (0.60, 0.78), (0.60, -0.83), (0.30, -0.83), (0.30, -0.95)]
    p.ekle('pirinc', dilim(govde, a0, a1)); uc(p, T(0, 0, -0.92) @ ALT, 0.36, boy=0.44, somunlu=0.28)
    p.ekle('pirinc', torna([(0, 0.74), (0.74, 0.74), (0.78, 0.78), (0.78, 0.98), (0.74, 1.03), (0.40, 1.16), (0.26, 1.20), (0, 1.20)], 88, kapat=False)); p.ekle('pirinc', silindir(0.20, 0.30, 36, 0.03, 2), T(0, 0, 1.30)); p.ekle('grafit', tirtil(0.30, 0.30, 12, 0.035, 0.04), T(0, 0, 1.52)); p.ekle('kor', silindir(0.12, 0.10, 32, 0.03, 3), T(0, 0, 1.70))
    p.ekle('su', torna([(0, -0.83), (0.594, -0.83), (0.594, -0.10), (0.58, -0.085), (0, -0.085)], 96, kapat=False))
    p.ekle('kor', torna([(0, -0.22), (0.34, -0.22), (0.40, -0.16), (0.40, 0.28), (0.34, 0.34), (0.10, 0.36), (0, 0.36)], 80, kapat=False)); p.ekle('celik', silindir(0.035, 0.30, 16, 0.008, 1), T(0, 0, 0.48)); p.ekle('celik', boru([(-0.36, 0, 0.58), (0.10, 0, 0.62)], 0.032, 0, 12)); p.ekle('celik', silindir(0.075, 0.16, 24, 0.02, 2, r2=0.02), T(0, 0, 0.68))
    for a, z, r in ((236, -0.34, 0.050), (250, -0.52, 0.036), (262, -0.24, 0.030), (228, -0.62, 0.028)):  # yükselen hava
        p.ekle('ak', kure(r, 10, 20), T(0.594 * math.cos(math.radians(a)), 0.594 * math.sin(math.radians(a)), z))
    return bitir(p, mlz)


def basinc(mlz):
    """Su basınç sensörü: paslanmaz gövde, pirinç diş, üç telli soket."""
    p = Parca('basinc')
    uc(p, T(0, 0, -0.62) @ ALT, 0.36, boy=0.50, somunlu=0); p.ekle('kaucuk', halka(0.36, 0.05, 56, 12), T(0, 0, -0.60)); p.ekle('celik', somun(0.66, 0.36), T(0, 0, -0.38))
    p.ekle('celik', torna([(0, -0.2), (0.52, -0.2), (0.54, -0.18), (0.54, 0.10), (0.50, 0.12), (0.50, 0.17), (0.54, 0.19), (0.54, 0.74), (0.52, 0.78), (0, 0.78)], 80, kapat=False)); p.ekle('kor', silindir(0.545, 0.13, 80, 0.02, 2), T(0, 0, 0.46))
    p.ekle('koyu', silindir(0.46, 0.20, 64, 0.04, 3), T(0, 0, 0.86)); p.ekle('koyu', kutu(0.74, 0.52, 0.56, 0.09, 5), T(0, 0, 1.18)); p.ekle('ak', kutu(0.62, 0.42, 0.36, 0.05, 3), T(0, 0, 1.56)); p.ekle('koyu', kutu(0.20, 0.10, 0.44, 0.03, 2), T(0, -0.28, 1.42))
    for i, m in enumerate(('kor', 'sari', 'koyu')):
        x = -0.17 + 0.17 * i; kablo(p, m, [(x, 0, 1.70), (x, 0, 2.10), (x + 0.55, -0.05, 2.45), (1.15 + x, -0.1, 1.95), (1.30 + x * 0.6, -0.1, 1.30)], 0.052, 0.42)
    return bitir(p, mlz, T(ry=-16))


# ------------------------------------------------------------------ sıcaklık
def ntc_dal(p, M=Matrix.Identity(4), kablo_yon=1):
    """Suya dalan NTC: pirinç diş, ince uç, soket."""
    p.ekle('pirinc', torna([(0, -1.42), (0.07, -1.40), (0.115, -1.32), (0.12, -1.24), (0.12, -0.60), (0, -0.60)], 40, kapat=False), M); p.ekle('pirinc', dis(0.28, 0.48), M @ T(0, 0, -0.44)); p.ekle('kaucuk', halka(0.31, 0.055, 56, 12), M @ T(0, 0, -0.17)); p.ekle('pirinc', somun(0.50, 0.32), M @ T(0, 0, 0.02)); p.ekle('pirinc', silindir(0.33, 0.16, 48, 0.03, 2), M @ T(0, 0, 0.24))
    p.ekle('koyu', kutu(0.66, 0.44, 0.50, 0.08, 4), M @ T(0, 0, 0.55)); p.ekle('ak', kutu(0.56, 0.36, 0.36, 0.05, 3), M @ T(0, 0, 0.92)); p.ekle('kor', kutu(0.18, 0.09, 0.40, 0.03, 2), M @ T(0, -0.23, 0.80))
    for i, m in enumerate(('kor', 'koyu')):
        x = -0.12 + 0.24 * i; s = kablo_yon; kablo(p, m, [(x, 0, 1.06), (x, 0, 1.44), (x + s * 0.50, 0, 1.86), (x + s * 1.02, 0, 1.46), (x + s * 1.16, 0, 0.84)], 0.052, 0.40, M)


def ntc_kelepce(p, M=Matrix.Identity(4), L=2.6):
    """Boruya yaylı kelepçeyle takılan NTC."""
    p.ekle('bakir', silindir(0.44, L, 64, 0.02, 2, delik=0.38), M)
    k = [(0.46 * math.cos(math.radians(a)), 0.46 * math.sin(math.radians(a)), 0) for a in range(-232, 53, 6)]; k = [(k[0][0] * 1.22, k[0][1] * 1.42, 0)] + k + [(k[-1][0] * 1.22, k[-1][1] * 1.42, 0)]
    p.ekle('celik', supur(k, kesit=[(-0.17, -0.02), (0.17, -0.02), (0.17, 0.02), (-0.17, 0.02)], yukari=(0, 0, 1)), M)
    p.ekle('koyu', kutu(0.60, 0.36, 0.56, 0.08, 4), M @ T(0, -0.64, 0)); p.ekle('celik', kutu(0.70, 0.05, 0.34, 0.015, 1), M @ T(0, -0.50, 0)); p.ekle('ak', kutu(0.46, 0.26, 0.40, 0.05, 3), M @ T(0, -0.90, 0))
    for s, m in ((-1, 'kor'), (1, 'koyu')):
        kablo(p, m, [(s * 0.11, -1.00, 0), (s * 0.11, -1.26, 0), (s * 0.13, -1.26, -0.62), (s * 0.13 - 0.30, -1.10, -1.15)], 0.052, 0.24, M)


def ntc(mlz):
    p = Parca('ntc'); ntc_dal(p); return bitir(p, mlz, T(ry=24))


def sicaklik(mlz):
    """Üç sensör yan yana: boru üstü, daldırma, dış hava."""
    p = Parca('sicaklik'); ntc_kelepce(p, T(-1.38, 0.25, 0.05), 2.9); ntc_dal(p, T(0, -0.1, 0.0, s=1.06), 1)
    M = T(1.62, -0.15, -0.72); p.ekle('ak', kutu(1.10, 0.62, 1.42, 0.17, 7), M); p.ekle('gri', kutu(1.12, 0.03, 1.44, 0.01, 1), M @ T(0, 0.10, 0))
    for i in range(4):
        p.ekle('koyu', kutu(0.58, 0.05, 0.045, 0.02, 2), M @ T(0, -0.30, -0.28 - 0.105 * i))
    p.ekle('mavi', on(kalip([(0.17 * math.cos(math.radians(a)), 0.17 * math.sin(math.radians(a))) for a in range(0, 360, 10)], 0.03, 0.008, 1)), M @ T(0, -0.315, 0.30)); p.ekle('koyu', silindir(0.15, 0.20, 36, 0.03, 2), M @ T(0, 0.02, -0.78)); kablo(p, 'koyu', [(1.62, -0.13, -1.55), (1.62, -0.13, -1.90), (2.05, -0.10, -2.05)], 0.07, 0.3)
    return bitir(p, mlz)


def limit(mlz):
    """Limit termostat: gidiş borusuna kelepçeyle oturan bimetal emniyet; ortada kurma düğmesi."""
    p = Parca('limit'); p.ekle('bakir', silindir(0.62, 3.1, 72, 0.02, 2, delik=0.54)); M = T(0, -0.62, 0, ON)
    for z in (-0.92, 0.92):
        p.ekle('celik', torna([(0.625, -0.10), (0.66, -0.10), (0.66, 0.10), (0.625, 0.10), (0.625, -0.10)], 80, kapat=False), T(0, 0, z))
    p.ekle('celik', kutu(0.62, 0.05, 2.30, 0.015, 2), T(0, -0.68, 0))
    for z in (-0.92, 0.92):
        p.ekle('celik', silindir(0.11, 0.09, 6, 0.02, 1), T(0, -0.73, z, ON))
    p.ekle('aluminyum', torna([(0, 0.06), (0.66, 0.06), (0.70, 0.10), (0.70, 0.26), (0.66, 0.30), (0, 0.30)], 80, kapat=False), M); p.ekle('koyu', torna([(0, 0.28), (0.62, 0.28), (0.64, 0.30), (0.64, 0.70), (0.58, 0.76), (0, 0.76)], 80, kapat=False), M)
    p.ekle('ak', silindir(0.24, 0.05, 48, 0.012, 2), M @ T(0, 0, 0.77)); p.ekle('kor', silindir(0.15, 0.16, 40, 0.04, 4), M @ T(0, 0, 0.84))
    for s, m in ((-1, 'kor'), (1, 'koyu')):
        p.ekle('pirinc', kutu(0.14, 0.24, 0.045, 0.01, 1), T(s * 0.42, -1.46, 0)); p.ekle('ak', kutu(0.27, 0.19, 0.46, 0.05, 3), T(s * 0.42, -1.58, -0.12))
        kablo(p, m, [(s * 0.42, -1.58, -0.30), (s * 0.42, -1.58, -0.86), (s * 0.66, -1.40, -1.36), (s * 0.70, -1.30, -1.92)], 0.065, 0.4)
    return bitir(p, mlz)


# ------------------------------------------------------------------ hava, gaz, yanma
def prosestat(mlz):
    """Hava prosestatı: iki yarım gövde arasında diyafram; basınç ve emiş hortumları, üç uçlu kontak."""
    p = Parca('prosestat'); M = T(rx=ON)
    p.ekle('ak', torna([(0, -0.02), (1.22, -0.02), (1.27, 0.03), (1.27, 0.09), (1.22, 0.14), (1.07, 0.16), (1.03, 0.34), (0.95, 0.43), (0.58, 0.47), (0.54, 0.62), (0.48, 0.68), (0, 0.68)], 112, kapat=False), M)
    p.ekle('koyu', torna([(0, -0.56), (0.86, -0.56), (0.98, -0.48), (1.05, -0.18), (1.22, -0.16), (1.26, -0.12), (1.26, -0.06), (1.22, -0.02), (0, -0.02)], 112, kapat=False), M)
    for i in range(16):
        a = math.tau * (i + .5) / 16
        p.ekle('ak', kutu(0.30, 0.07, 0.055, 0.02, 2), T(0.77 * math.cos(a), -0.445, 0.77 * math.sin(a), 0, -math.degrees(a)))
        if i % 2:
            p.ekle('celik', silindir(0.055, 0.04, 20, 0.012, 2), T(1.155 * math.cos(a), -0.155, 1.155 * math.sin(a), ON))
    p.ekle('koyu', kutu(0.80, 0.24, 0.42, 0.05, 3), T(0, -0.74, 0))
    for i in range(3):
        p.ekle('pirinc', kutu(0.055, 0.36, 0.22, 0.01, 1), T(-0.24 + 0.24 * i, -0.98, 0))
    for s, m, y in ((-1, 'kor', -0.24), (1, 'gri', 0.32)):
        p.ekle('ak' if s < 0 else 'koyu', silindir(0.10, 0.50, 28, 0.02, 2), T(s * 0.52, y, -1.18)); p.ekle(m, boru([(s * 0.52, y, -1.24), (s * 0.52, y, -1.86), (s * 1.05, y - 0.10, -2.22), (s * 1.62, y - 0.15, -2.10)], 0.155, 0.45, 26, 12))
    p.ekle('celik', kutu(3.05, 0.06, 0.62, 0.02, 2), T(0, 0.60, 0.30))
    for s in (-1, 1):
        p.ekle('koyu', silindir(0.10, 0.07, 28, 0.004, 1), T(s * 1.38, 0.60, 0.30, ON))
    return bitir(p, mlz)


def baca(mlz):
    """İç içe (koaksiyel) baca: içteki borudan atık gaz çıkar, dıştaki boşluktan taze hava girer."""
    p = Parca('baca'); R, r = 0.92, 0.55
    p.ekle('ak', supur(yuvarla([(-1.75, 0, -2.10), (-1.75, 0, 0), (-0.72, 0, 0)], 1.02, 26), R, 80, kapak=False)); p.ekle('ak', torna([(R - 0.07, -0.05), (R, -0.05)], 80, kapat=False), T(-1.75, 0, -2.05))
    p.ekle('ak', dilim([(R - 0.06, 0), (R, 0), (R, 1.90), (R - 0.06, 1.90)], 40, 262, 120), T(-0.74, 0, 0) @ SAG); p.ekle('ak', silindir(R + 0.05, 0.16, 96, 0.03, 2, delik=R - 0.06), T(-0.72, 0, 0) @ SAG); p.ekle('ak', silindir(R, 0.75, 96, 0.01, 1, delik=R - 0.06), T(1.52, 0, 0) @ SAG)
    p.ekle('ak', silindir(R + 0.05, 0.16, 96, 0.03, 2, delik=R - 0.06), T(-1.75, 0, -1.72)); p.ekle('aluminyum', silindir(r, 3.3, 80, 0.01, 1, delik=r - 0.05), T(0.95, 0, 0) @ SAG); p.ekle('aluminyum', silindir(r, 1.0, 80, 0.01, 1, delik=r - 0.05), T(-1.75, 0, -2.0))
    p.ekle('laci', torna([(R, -0.05), (1.36, -0.05), (1.42, 0), (1.36, 0.06), (R, 0.10)], 112, kapat=False), T(1.22, 0, 0) @ SAG)
    for i in range(3):
        p.ekle('celik', kutu(0.36, 0.035, 0.12, 0.01, 1), T(1.86, 0.735 * math.cos(math.radians(120 * i + 90)), 0.735 * math.sin(math.radians(120 * i + 90)), 120 * i))
    ok(p, 'kor', [(1.65, 0, 0), (3.55, 0, 0)], 0.105, 0.27)
    for z in (0.76, -0.76):
        ok(p, 'su', [(3.15, -0.15, z), (2.08, -0.15, z)], 0.080, 0.20)
    return bitir(p, mlz)


def gazdagitim(mlz):
    """Gaz dağıtım kolektörü: enjektör sırası ve ortadan besleme."""
    p = Parca('gazdagitim'); L = 4.3
    p.ekle('aluminyum', silindir(0.30, L, 56, 0.05, 3), SAG)
    for s in (-1, 1):
        p.ekle('pirinc', somun(0.33, 0.20), T(s * (L / 2 + 0.06), 0, 0) @ SAG); p.ekle('celik', kutu(0.34, 0.07, 0.95, 0.02, 2), T(s * 1.92, 0.33, 0.12)); p.ekle('celik', silindir(0.075, 0.06, 6, 0.012, 1), T(s * 1.92, 0.27, 0.48, ON)); p.ekle('celik', torna([(0.305, -0.10), (0.34, -0.10), (0.34, 0.10), (0.305, 0.10), (0.305, -0.10)], 56, kapat=False), T(s * 1.92, 0, 0) @ SAG)
    for i in range(11):
        M = T(-1.70 + 0.34 * i, 0, 0, 24); p.ekle('aluminyum', silindir(0.125, 0.12, 32, 0.02, 2), M @ T(0, 0, 0.33)); p.ekle('pirinc', somun(0.125, 0.13), M @ T(0, 0, 0.44)); p.ekle('pirinc', torna([(0.09, 0), (0.09, 0.10), (0.055, 0.20), (0.05, 0.23), (0.022, 0.23), (0.022, 0.12)], 32, kapat=False), M @ T(0, 0, 0.50))
    p.ekle('aluminyum', kutu(0.86, 0.66, 0.34, 0.09, 4), T(0, 0, -0.30)); p.ekle('aluminyum', kalip(yuvarlak_dortgen(1.02, 0.82, 0.14, 6), 0.10, 0.02, 2), T(0, 0, -0.50))
    for x in (-0.38, 0.38):
        for y in (-0.28, 0.28):
            p.ekle('celik', silindir(0.065, 0.08, 6, 0.01, 1), T(x, y, -0.42))
    p.ekle('pirinc', somun(0.42, 0.28), T(0, 0, -0.68)); p.ekle('sari', boru([(0, 0, -0.80), (0, 0, -1.40), (0.75, -0.10, -1.70), (2.05, -0.10, -1.70)], 0.22, 0.42, 36, 12)); p.ekle('pirinc', somun(0.33, 0.24), T(1.98, -0.10, -1.70) @ SAG); p.ekle('koyu', silindir(0.17, 0.012, 32, 0.003, 1), T(2.105, -0.10, -1.70) @ SAG)
    return bitir(p, mlz)


def atesleme(mlz):
    """Ateşleme elektrodu: iki seramik izolatör, uçlar arasında kıvılcım."""
    isikli(mlz, 'kivilcim', (0.004, 0.075, 0.95), 0.9); p = Parca('atesleme')
    p.ekle('celik', on(kalip(yuvarlak_dortgen(1.86, 0.60, 0.18, 8), 0.08, 0.02, 2)), T(0, 0, 0, 90)); p.ekle('kaucuk', on(kalip(yuvarlak_dortgen(1.66, 0.50, 0.15, 8), 0.06, 0.01, 1)), T(0, 0, 0.07, 90))
    for s in (-1, 1):
        x = s * 0.40; p.ekle('celik', silindir(0.085, 0.07, 6, 0.012, 1), T(s * 0.78, 0, 0.07))
        p.ekle('seramik', torna([(0, -0.55), (0.15, -0.55), (0.17, -0.52), (0.17, -0.08), (0.23, -0.06), (0.23, 0.10), (0.17, 0.12), (0.17, 0.62), (0.13, 0.72), (0.07, 0.75), (0, 0.75)], 48, kapat=False), T(x, 0, 0))
        p.ekle('celik', boru([(x, 0, 0.6), (x, 0, 1.36), (s * 0.10, 0, 1.78)], 0.043, 0.18, 14, 8)); p.ekle('grafit', torna([(0, -1.12), (0.10, -1.12), (0.13, -1.06), (0.13, -0.96), (0.21, -0.92), (0.22, -0.46), (0.20, -0.42), (0, -0.42)], 40, kapat=False), T(x, 0, 0)); kablo(p, 'koyu', [(x, 0, -1.05), (x, 0, -1.50), (x + 0.30 + 0.10 * s, -0.10, -1.95), (x + 0.85 + 0.1 * s, -0.12, -2.05)], 0.082, 0.4)
    k = [(-0.11, 1.78), (-0.055, 1.90), (-0.02, 1.74), (0.03, 1.88), (0.06, 1.72), (0.11, 1.78)]; p.ekle('kivilcim', supur([(x, -0.03, z) for x, z in k], 0.030, 8))
    for i in range(9):  # çevreye saçılan ışınlar
        a = math.radians(-20 + 27.5 * i); r0, r1 = 0.22, 0.40 + 0.10 * (i % 2); p.ekle('kivilcim', supur([(r0 * math.cos(a), -0.03, 1.81 + r0 * math.sin(a)), (r1 * math.cos(a), -0.03, 1.81 + r1 * math.sin(a))], 0.027, 8))
    g = bpy.data.lights.new('kivilcim', 'POINT'); g.energy = 9; g.color = (0.45, 0.68, 1.0); g.shadow_soft_size = 0.05; i = bpy.data.objects.new('kivilcim', g); i.location = (0, -0.12, 1.82); bpy.context.scene.collection.objects.link(i)
    o = bitir(p, mlz); i.parent = o[0]; return o


def brulor_cubugu(p, x, z, L, r=0.42):
    p.ekle('brulor', torna([(r, 0), (r, L)], 64, kapat=False, uv_u=20), T(x, 0, z) @ SAG)
    for s in (0, 1):
        p.ekle('celik', torna([(0, -0.05), (r + 0.02, -0.05), (r + 0.04, -0.02), (r + 0.04, 0.05), (r, 0.06), (0, 0.06)], 64, kapat=False), T(x + s * L, 0, z) @ SAG)


def iyon(mlz):
    """İyonizasyon elektrodu: ucu alevin içinde durur."""
    mlz['alev'] = kombi.alev_malzemesi(1.35); p = Parca('iyon'); brulor_cubugu(p, -0.95, -0.55, 2.7)
    alevler(p, -0.80, 1.62, 0, -0.17, 15, 0.86, 0.105, 11)
    M = T(-2.02, 0, 0.42); p.ekle('seramik', torna([(0, -0.75), (0.15, -0.75), (0.18, -0.70), (0.18, -0.12), (0.25, -0.09), (0.25, 0.10), (0.18, 0.13), (0.18, 0.68), (0.13, 0.78), (0.07, 0.80), (0, 0.80)], 48, kapat=False), M @ SAG); p.ekle('celik', kutu(0.08, 0.66, 1.15, 0.03, 2), M @ T(0.0, 0, -0.18))
    p.ekle('celik', silindir(0.075, 0.06, 6, 0.012, 1), M @ T(-0.06, 0, -0.58) @ SAG); p.ekle('celik', boru([(-1.35, 0, 0.42), (-0.55, 0, 0.42), (-0.10, 0, 0.30), (1.25, 0, 0.30)], 0.048, 0.2, 16, 8))
    p.ekle('grafit', torna([(0, -1.30), (0.10, -1.30), (0.13, -1.24), (0.13, -1.12), (0.22, -1.08), (0.23, -0.66), (0.21, -0.60), (0, -0.60)], 40, kapat=False), M @ SAG); kablo(p, 'koyu', [(-3.25, 0, 0.42), (-3.70, 0, 0.42), (-3.80, -0.10, -0.25), (-3.05, -0.25, -0.95), (-2.25, -0.30, -1.02)], 0.082, 0.42)
    return bitir(p, mlz)


def alev(mlz):
    """Alev algılama zinciri: alev, elektrot, denetim devresi."""
    mlz['alev'] = kombi.alev_malzemesi(1.35); isikli(mlz, 'isik_yesil', (0.05, 0.85, 0.25), 2.2); p = Parca('alev'); brulor_cubugu(p, -2.05, 0.0, 1.9, 0.38); alevler(p, -1.95, -0.25, 0, 0.35, 11, 0.86, 0.105, 4)
    p.ekle('celik', boru([(-1.60, 0, 0.92), (0.12, 0, 0.92)], 0.046, 0, 16)); p.ekle('seramik', torna([(0, -0.55), (0.14, -0.55), (0.17, -0.50), (0.17, 0.50), (0.14, 0.55), (0, 0.55)], 44, kapat=False), T(0.56, 0, 0.92) @ SAG); p.ekle('grafit', silindir(0.21, 0.46, 40, 0.06, 3), T(1.24, 0, 0.92) @ SAG)
    kablo(p, 'koyu', [(1.45, 0, 0.92), (2.30, 0, 0.92), (2.45, -0.10, 0.20), (2.20, -0.25, -0.34)], 0.075, 0.42)
    M = T(1.32, -0.35, -0.95, -14); p.ekle('grafit', kutu(2.70, 1.30, 0.12, 0.04, 2), M @ T(0, 0, -0.09)); p.ekle('kart', kutu(2.50, 1.12, 0.07, 0.01, 1), M)
    p.ekle('grafit', kutu(0.62, 0.62, 0.11, 0.02, 2), M @ T(-0.20, 0.05, 0.09)); p.ekle('ak', kutu(0.52, 0.40, 0.44, 0.03, 2), M @ T(-0.86, 0.22, 0.25)); p.ekle('ak', kutu(0.44, 0.34, 0.26, 0.03, 2), M @ T(0.86, 0.20, 0.16))
    for x, y in ((0.42, 0.34), (0.42, -0.02)):
        p.ekle('grafit', silindir(0.13, 0.34, 32, 0.03, 2), M @ T(x, y, 0.20)); p.ekle('aluminyum', silindir(0.108, 0.012, 32, 0.003, 1), M @ T(x, y, 0.374))
    for i in range(6):
        p.ekle('pirinc', kutu(0.05, 0.12, 0.03, 0.005, 1), M @ T(-0.42 + 0.088 * i, -0.30, 0.05))
    p.ekle('isik_yesil', kure(0.095, 14, 32), M @ T(0.92, -0.30, 0.09)); p.ekle('gri', silindir(0.13, 0.05, 32, 0.01, 1), M @ T(0.92, -0.30, 0.05)); p.ekle('mavi', silindir(0.10, 0.06, 28, 0.02, 2), M @ T(-0.86, -0.30, 0.12, 90)); p.ekle('mavi', silindir(0.10, 0.06, 28, 0.02, 2), M @ T(-1.08, -0.30, 0.12, 90))
    return bitir(p, mlz)


# ------------------------------------------------------------------ elektrik, yoğuşma, tesisat
def sigorta(mlz):
    """Cam sigorta: kart üzerinde sağlam, önünde atmış olan."""
    seffaf(mlz, 'cam_boru', (0.62, 0.74, 0.86), 0.10, 0.80); seffaf(mlz, 'is', (0.006, 0.005, 0.006), 0.97, 0.99); p = Parca('sigorta')

    def govde(M, atmis):
        for s in (-1, 1):
            p.ekle('krom', torna([(0, -0.30), (0.36, -0.30), (0.40, -0.26), (0.40, 0.26), (0.385, 0.30), (0.35, 0.30)], 64, kapat=False), M @ T(s * 1.02, 0, 0, 0, 90 if s < 0 else -90))
        p.ekle('cam_boru', torna([(0.35, -0.80), (0.372, -0.80), (0.372, 0.80), (0.35, 0.80), (0.35, -0.80)], 72, kapat=False), M @ SAG)
        if atmis:
            p.ekle('is', torna([(0.345, -0.46), (0.348, 0), (0.345, 0.46)], 72, kapat=False), M @ SAG); p.ekle('celik', boru([(-0.80, 0, 0), (-0.42, 0, 0.02), (-0.30, 0, -0.06)], 0.030, 0.05, 10), M); p.ekle('celik', boru([(0.80, 0, 0), (0.46, 0, -0.02), (0.34, 0, 0.07)], 0.030, 0.05, 10), M)
        else:
            p.ekle('celik', boru([(-0.80, 0, 0), (-0.22, 0, 0)], 0.030, 0, 10), M); p.ekle('celik', boru([(0.22, 0, 0), (0.80, 0, 0)], 0.030, 0, 10), M); p.ekle('celik', yay(0.085, 0.44, 6, 0.024), M @ T(-0.22, 0, 0) @ SAG)
    p.ekle('kart', kutu(3.5, 1.75, 0.11, 0.02, 1), T(0, 0.10, -0.62)); govde(T(0, 0.25, 0.10), False)
    for s in (-1, 1):
        x = s * 1.02; p.ekle('celik', kutu(0.36, 0.66, 0.05, 0.012, 1), T(x, 0.25, -0.535))
        for t in (-1, 1):
            k = [(t * 0.24, -0.54), (t * 0.40, -0.20), (t * 0.415, 0.10), (t * 0.33, 0.36), (t * 0.46, 0.52)]; p.ekle('celik', supur(yuvarla([(x, 0.25 + a, z) for a, z in k], 0.12, 6), kesit=[(-0.16, -0.022), (0.16, -0.022), (0.16, 0.022), (-0.16, 0.022)], yukari=(1, 0, 0)))
        for y in (-0.55, 0.78):
            p.ekle('pirinc', silindir(0.09, 0.02, 28, 0.005, 1), T(s * 1.45, y, -0.56))
    govde(T(0.10, -1.35, -0.30, 0, 0, -9), True)
    return bitir(p, mlz)


def sifon(mlz):
    """Kondens sifonu: saydam haznede su kilidi; fazla su yandan gidere akar."""
    seffaf(mlz); p = Parca('sifon')
    p.ekle('seffaf', torna([(0.66, -1.30), (0.72, -1.25), (0.74, 0.62), (0.68, 0.62), (0.66, -1.24)], 96, kapat=False)); p.ekle('su', torna([(0, -1.24), (0.655, -1.24), (0.672, 0.02), (0.66, 0.04), (0.33, 0.04), (0.33, 0.04), (0, 0.04)], 96, kapat=False))
    p.ekle('ak', tirtil(0.88, 0.36, 18, 0.05, 0.05), T(0, 0, 0.76)); p.ekle('ak', silindir(0.62, 0.14, 64, 0.04, 3), T(0, 0, 0.99)); p.ekle('ak', silindir(0.29, 0.62, 48, 0.03, 2, delik=0.23), T(0, 0, 0.36)); p.ekle('gri', tirtil(0.80, 0.34, 16, 0.05, 0.05), T(0, 0, -1.40)); p.ekle('gri', silindir(0.34, 0.16, 6, 0.03, 2), T(0, 0, -1.62))
    p.ekle('grafit', boru([(0, 0, 1.02), (0, 0, 1.72)], 0.27, 0, 40)); p.ekle('celik', torna([(0.275, -0.07), (0.31, -0.07), (0.31, 0.07), (0.275, 0.07), (0.275, -0.07)], 56, kapat=False), T(0, 0, 1.24)); p.ekle('celik', kutu(0.13, 0.12, 0.16, 0.02, 2), T(0.05, -0.34, 1.24))
    p.ekle('ak', silindir(0.24, 0.62, 48, 0.03, 2), T(0.92, 0, 0.16) @ SAG); p.ekle('ak', silindir(0.30, 0.14, 48, 0.03, 2), T(0.80, 0, 0.16) @ SAG); p.ekle('gri', korugan([(1.12, 0, 0.16), (1.82, 0, 0.16), (2.02, -0.05, -0.70), (2.02, -0.05, -1.55)], 0.27, 0.13, 0.05, 0.62))
    o = bitir(p, mlz); d = damla(mlz, 0.13); d.matrix_world = T(2.02, -0.05, -1.92); return o + [d]


def filtre(mlz):
    """Manyetik tesisat filtresi: saydam haznede mıknatıs çubuğu tutulan siyah çamurla."""
    seffaf(mlz, dip=0.06, kenar=0.78); p = Parca('filtre'); rs = random.Random(3)
    p.ekle('seffaf', torna([(0.76, -1.55), (0.82, -1.50), (0.82, 0.02), (0.76, 0.02), (0.76, -1.50)], 104, kapat=False)); p.ekle('grafit', tirtil(0.94, 0.30, 20, 0.05, 0.05), T(0, 0, -0.02)); p.ekle('grafit', torna([(0, 0.10), (0.84, 0.10), (0.88, 0.16), (0.88, 0.80), (0.80, 0.92), (0.50, 1.00), (0, 1.00)], 104, kapat=False)); p.ekle('kor', silindir(0.89, 0.12, 104, 0.03, 3), T(0, 0, 0.62))
    p.ekle('grafit', silindir(0.34, 0.22, 48, 0.05, 3), T(0, 0, 1.08)); p.ekle('pirinc', somun(0.20, 0.14), T(0, 0, 1.24))
    for s, M in ((-1, SOL), (1, SAG)):  # küresel vanalar
        p.ekle('grafit', silindir(0.42, 0.5, 56, 0.03, 2), T(s * 0.98, 0, 0.42) @ SAG); p.ekle('pirinc', somun(0.50, 0.26), T(s * 1.32, 0, 0.42) @ SAG); p.ekle('pirinc', torna([(0.34, -0.30), (0.42, -0.20), (0.48, 0), (0.42, 0.20), (0.34, 0.30)], 56), T(s * 1.72, 0, 0.42) @ SAG); uc(p, T(s * 1.96, 0, 0.42) @ M, 0.38, boy=0.34, somunlu=0.24)
        p.ekle('pirinc', silindir(0.13, 0.30, 24, 0.02, 2), T(s * 1.72, 0, 0.92)); p.ekle('mavi' if s > 0 else 'kor', kutu(0.86, 0.22, 0.09, 0.04, 3), T(s * 1.72 - s * 0.24, 0, 1.10)); p.ekle('celik', silindir(0.10, 0.08, 6, 0.012, 1), T(s * 1.72, 0, 1.17))
    p.ekle('krom', silindir(0.20, 1.34, 56, 0.05, 3), T(0, 0, -0.74))
    for i in range(620):  # çubuğa tutunan demir oksit
        z = rs.uniform(-1.34, -0.24); a = rs.uniform(0, math.tau); r = 0.19 + abs(rs.gauss(0, 0.052)) * (0.5 + 1.1 * abs(math.sin(z * 5.2))); b = rs.uniform(0.035, 0.075)
        p.ekle('koyu', kutu(b, b * rs.uniform(0.6, 1.2), b * rs.uniform(0.6, 1.3), b * 0.22, 1), T(r * math.cos(a), r * math.sin(a), z, rs.uniform(0, 180), rs.uniform(0, 180), rs.uniform(0, 180)))
    for i in range(150):  # dibe çöken tortu
        r = 0.68 * math.sqrt(rs.random()); a = rs.uniform(0, math.tau); b = rs.uniform(0.05, 0.11); p.ekle('koyu', kutu(b, b, b * 0.6, b * 0.2, 1), T(r * math.cos(a), r * math.sin(a), -1.50 + rs.uniform(0, 0.10) * (1 - r), rs.uniform(0, 40), rs.uniform(0, 40), rs.uniform(0, 180)))
    p.ekle('grafit', torna([(0, -1.86), (0.40, -1.86), (0.60, -1.78), (0.84, -1.58), (0.84, -1.46), (0, -1.46)], 96, kapat=False)); p.ekle('pirinc', silindir(0.18, 0.26, 36, 0.02, 2), T(0, 0, -1.96)); p.ekle('pirinc', tirtil(0.25, 0.20, 12, 0.03, 0.03), T(0, 0, -2.14))
    return bitir(p, mlz)


def gider(mlz):
    """Yoğuşma gideri: eğimli hortumdan ağzı açık atık su borusuna damlayan yoğuşma suyu."""
    p = Parca('gider')
    p.ekle('ak', korugan([(-2.55, 0, 1.62), (-2.05, 0, 1.52), (0.15, 0, 1.05), (0.66, 0, 0.72), (0.66, 0, 0.34)], 0.235, 0.125, 0.045, 0.60)); p.ekle('ak', silindir(0.27, 0.26, 48, 0.03, 2), T(0.66, 0, 0.26)); p.ekle('koyu', silindir(0.19, 0.012, 40, 0.003, 1), T(0.66, 0, 0.126))
    p.ekle('gri', silindir(0.31, 0.34, 48, 0.04, 3), T(-2.52, 0, 1.612, 0, 102)); p.ekle('gri', silindir(0.24, 0.30, 48, 0.03, 2), T(-2.80, 0, 1.672, 0, 102))
    p.ekle('gri', silindir(0.52, 1.75, 72, 0.02, 2, delik=0.45), T(0.66, 0, -1.62)); p.ekle('gri', torna([(0.45, -0.18), (0.58, -0.18), (0.60, -0.15), (0.60, 0.14), (0.57, 0.18), (0.50, 0.18), (0.45, 0.10), (0.45, -0.18)], 80, kapat=False), T(0.66, 0, -0.66)); p.ekle('gri', silindir(0.60, 0.30, 72, 0.04, 3, delik=0.45), T(0.66, 0, -1.84)); p.ekle('koyu', silindir(0.45, 0.01, 64, 0.002, 1), T(0.66, 0, -0.80))
    p.ekle('gri', boru([(0.66, 0, -2.42), (0.66, 0, -2.80), (1.72, 0, -2.80)], 0.52, 0.42, 72, 16)); p.ekle('gri', silindir(0.60, 0.26, 72, 0.04, 3), T(1.72, 0, -2.80) @ SAG); p.ekle('koyu', silindir(0.45, 0.012, 64, 0.003, 1), T(1.856, 0, -2.80) @ SAG)
    for x, z in ((-1.55, 1.413), (-0.35, 1.157)):  # duvar kelepçeleri
        M = T(x, 0, z, 0, 90 + 12); p.ekle('celik', torna([(0.245, -0.09), (0.285, -0.09), (0.285, 0.09), (0.245, 0.09), (0.245, -0.09)], 56, kapat=False), M); p.ekle('celik', silindir(0.055, 0.42, 20, 0.01, 1), T(x, 0.44, z, ON)); p.ekle('celik', silindir(0.17, 0.05, 36, 0.015, 2), T(x, 0.64, z, ON))
    o = bitir(p, mlz)
    for i, (z, r) in enumerate(((-0.08, 0.115), (-0.40, 0.085))):
        d = damla(mlz, r, f'd{i}'); d.matrix_world = T(0.66, -0.02, z); o.append(d)
    return o


def manometre(mlz):
    o = gosterge(mlz, 2.0)
    o[1].matrix_world = Matrix.Rotation(math.radians(-50), 4, 'Y')  # soğuk tesisatta olağan değer: 1–1,5 bar
    return o


# ------------------------------------------------------------------ çalışma prensibi kesitleri
def ok3(p, m, a, b, r=0.075, bas=0.20, M=Matrix.Identity(4)):
    """a'dan b'ye düz ok; ucu b'dedir."""
    a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = b - d * bas * 1.9
    p.ekle(m, supur([a, u], r, 18), M); p.ekle(m, silindir(bas, bas * 1.9, 40, 0.03, 3, r2=0.035), M @ Matrix.Translation(u + d * bas * 0.95) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4())


def pompakesit(mlz):
    """Sirkülasyon pompası kesiti: su çarkın ortasından girer, kanatlarla dışa savrulur, üst ağızdan çıkar."""
    p = Parca('pompakesit')

    def salyangoz(pay, a0, n=70):  # saat yönünde genişler; ağzı sol üsttedir
        u0 = (155 - a0) / 335; P = []
        for i in range(n + 1):
            u = u0 + (1 - u0) * i / n; a = math.radians(155 - 335 * u); r = 0.88 + 0.44 * u + pay; P.append((r * math.cos(a), r * math.sin(a)))
        return P
    ic = salyangoz(0, 155) + [(-1.32, 1.42), (-0.72, 1.42), (-0.72, 0.64)]; dis_ = salyangoz(0.15, 116) + [(-1.47, 1.42), (-0.57, 1.42)]
    duvar = [(-0.57, 1.42)] + salyangoz(0.15, 116) + [(-1.47, 1.42), (-1.32, 1.42)] + salyangoz(0, 155)[::-1] + [(-0.72, 0.64), (-0.72, 1.42)]
    p.ekle('dokum', on(kalip(dis_, 0.14, 0.03, 2)), T(0, 0.40, 0)); p.ekle('dokum', on(kalip(duvar, 0.66, 0.012, 1))); p.ekle('gri', on(kalip(duvar, 0.02, 0.006, 1)), T(0, -0.335, 0)); p.ekle('su', on(kalip(ic, 0.30, 0.0)), T(0, 0.20, 0))
    # çark
    p.ekle('kor', silindir(0.78, 0.08, 96, 0.02, 2), T(0, 0.02, 0, ON)); p.ekle('kor', silindir(0.24, 0.30, 56, 0.05, 3), T(0, -0.12, 0, ON)); p.ekle('celik', somun(0.13, 0.12), T(0, -0.32, 0, ON)); p.ekle('celik', silindir(0.07, 0.20, 24, 0.02, 2), T(0, -0.36, 0, ON))
    for k in range(7):
        orta = [(0.20 + 0.57 * j / 12, math.radians(360 / 7 * k + 62 * (j / 12) ** 0.85)) for j in range(13)]; q = [Vector((r * math.cos(a), r * math.sin(a))) for r, a in orta]; sol, sag = [], []
        for j, v in enumerate(q):
            t = (q[min(j + 1, 12)] - q[max(j - 1, 0)]).normalized(); nn = Vector((-t.y, t.x)) * (0.034 - 0.012 * j / 12); sol.append(tuple(v + nn)); sag.append(tuple(v - nn))
        p.ekle('kor', on(kalip(sol + sag[::-1], 0.27, 0.010, 1)), T(0, -0.13, 0))
    # çıkış ağzı
    p.ekle('dokum', silindir(0.52, 0.18, 64, 0.04, 3), T(-1.02, 0.03, 1.50)); uc(p, T(-1.02, 0.03, 1.58), 0.37, boy=0.42)
    ok3(p, 'su', (-1.02, 0.03, 2.40), (-1.02, 0.03, 3.05), 0.10, 0.23)
    yol = [((0.86 + 0.40 * u) * math.cos(math.radians(155 - 335 * u)), -0.05, (0.86 + 0.40 * u) * math.sin(math.radians(155 - 335 * u))) for u in (0.50 + 0.025 * i for i in range(20))]
    ok(p, 'ak', yol + [(-1.05, -0.05, 0.30), (-1.03, -0.05, 0.86)], 0.050, 0.135)
    # motor (arkada) ve ayakları
    prof, z = [(0, 0), (0.86, 0), (0.88, 0.02)], 0.10
    for _ in range(7):
        prof += [(0.88, z), (0.79, z + 0.02), (0.79, z + 0.10), (0.88, z + 0.12)]; z += 0.21
    prof += [(0.88, z), (0.82, z + 0.09), (0.74, z + 0.12), (0, z + 0.12)]; p.ekle('aluminyum', torna(prof, 88, kapat=False), T(0, 0.47, 0, -ON)); p.ekle('grafit', torna([(0, 0), (0.70, 0), (0.70, 0.12), (0.64, 0.19), (0, 0.19)], 72, kapat=False), T(0, 0.47 + z + 0.11, 0, -ON))
    p.ekle('grafit', kutu(0.72, 0.74, 0.40, 0.07, 4), T(0.10, 1.20, 0.98)); p.ekle('ak', kutu(0.30, 0.22, 0.22, 0.03, 2), T(0.52, 1.10, 1.00)); kablo(p, 'koyu', [(0.66, 1.10, 1.00), (1.15, 1.10, 1.00), (1.42, 1.10, 0.35), (1.52, 1.12, -0.35)], 0.065, 0.4)
    for u in (0.10, 0.34, 0.58, 0.82):
        a = math.radians(155 - 335 * u); r = 0.88 + 0.44 * u + 0.17; p.ekle('dokum', silindir(0.13, 0.62, 28, 0.03, 2), T(r * math.cos(a), 0.10, r * math.sin(a), ON)); p.ekle('celik', silindir(0.075, 0.07, 6, 0.01, 1), T(r * math.cos(a), -0.23, r * math.sin(a), ON))
    ok3(p, 'su', (-0.75, -2.15, -0.85), (-0.10, -0.62, -0.10), 0.10, 0.23)
    return bitir(p, mlz)


def tankkesit(mlz):
    """Genleşme tankı kesiti: kauçuk zarın üstünde su, altında basınçlı hava."""
    p = Parca('tankkesit'); a0, a1 = -56, 186; R, H = 1.30, 1.12; K = 28

    def elips(k):
        return [((R - k) * math.cos(math.radians(a)), (H - k) * math.sin(math.radians(a))) for a in (-90 + 180 * i / K for i in range(K + 1))]
    p.ekle('kor', dilim(elips(0) + elips(0.075)[::-1], a0, a1, 128)); p.ekle('celik', dilim([(R - 0.03, -0.10), (R + 0.09, -0.10), (R + 0.09, 0.10), (R - 0.03, 0.10)], a0, a1, 128))
    zar = [(r, -0.46 * (1 - (r / 1.21) ** 2) ** 1.35) for r in (1.21 * i / 24 for i in range(25))]
    p.ekle('su', torna([(r * 0.998, z + 0.012) for r, z in zar] + [((R - 0.085) * math.cos(math.radians(a)), (H - 0.085) * math.sin(math.radians(a))) for a in range(4, 91, 4)] + [(0, H - 0.085)], 128, kapat=False))
    p.ekle('koyu', torna([(r, z) for r, z in zar] + [(1.215, -0.07)] + [(r, z - 0.065) for r, z in zar[::-1]], 128, kapat=False))
    p.ekle('pirinc', silindir(0.34, 0.12, 48, 0.03, 2), T(0, 0, H + 0.02)); uc(p, T(0, 0, H + 0.04), 0.27, boy=0.40, somunlu=0.24)
    p.ekle('pirinc', somun(0.20, 0.16), T(0, 0, -H - 0.06)); p.ekle('pirinc', silindir(0.10, 0.22, 24, 0.02, 2), T(0, 0, -H - 0.22)); p.ekle('koyu', silindir(0.14, 0.20, 28, 0.03, 3), T(0, 0, -H - 0.36))
    ok3(p, 'su', (0, 0, 2.60), (0, 0, 1.96), 0.10, 0.23); M = T(rz=-28)
    for x, z in ((-0.52, -0.42), (0.0, -0.60), (0.52, -0.42)):
        ok3(p, 'ak', (x, -0.46, z - 0.36), (x, -0.46, z), 0.040, 0.105, M)
    return bitir(p, mlz)


def alev_halkasi(p, x0, x1, r, n=19, satir=6, tohum=7, k=1.0):
    """Yatay brülörün çevresinde alev dilleri."""
    rs = random.Random(tohum)
    for j in range(satir):
        x = x0 + (x1 - x0) * (j + 0.5) / satir
        for i in range(n):
            a = math.tau * (i + 0.5 * (j % 2) + rs.uniform(-0.25, 0.25)) / n; uz, ka = rs.uniform(0.24, 0.42) * k, rs.uniform(0.06, 0.09) * k
            yon = Vector((rs.uniform(-0.12, 0.12), math.cos(a), math.sin(a) + 0.16)).normalized(); pr = [(0, 0), (ka * .72, uz * .05), (ka, uz * .20), (ka * .82, uz * .46), (ka * .42, uz * .76), (0, uz)]
            p.ekle('alev', torna(pr, 10, kapat=False), Matrix.Translation((x, r * math.cos(a), r * math.sin(a))) @ yon.to_track_quat('Z', 'Y').to_matrix().to_4x4())


def nokta_isik(yer, guc, renk=(1.0, 0.30, 0.05), r=0.3):
    d = bpy.data.lights.new('nokta', 'POINT'); d.energy = guc; d.color = renk; d.shadow_soft_size = r; o = bpy.data.objects.new('nokta', d); o.location = yer; bpy.context.scene.collection.objects.link(o); return o


def gazhava(mlz):
    """Gaz ve hava yolu: gaz valfi, fan ve brülör; hava ile gaz fanda karışır."""
    mlz['alev'] = kombi.alev_malzemesi(1.3); O = [nesneye(kombi.fan(), mlz), nesneye(kombi.yanma(), mlz)]; v = nesneye(kombi.gazvalfi(), mlz, pivot=tuple(kombi.GAZ)); v.location = (2.25, -0.55, 4.55); O.append(v)
    p = Parca('gazhava'); F, E = kombi.F, kombi.E
    p.ekle('sari', boru([(2.25, -0.55, 4.94), (2.25, -0.55, 5.72), (2.25, F.y - 0.31, 6.22), (F.x + 0.52, F.y - 0.31, F.z)], 0.085, 0.30, 24, 10)); p.ekle('pirinc', somun(0.13, 0.12), T(F.x + 0.62, F.y - 0.31, F.z, 0, 90))
    p.ekle('sari', boru([(2.25, -0.55, 4.16), (2.25, -0.55, 3.55)], 0.085, 0, 24)); p.ekle('pirinc', somun(0.13, 0.12), T(2.25, -0.55, 3.98)); ok3(p, 'sari', (2.25, -0.55, 2.72), (2.25, -0.55, 3.34), 0.085, 0.20)
    ok3(p, 'su', (-1.25, -1.95, 7.25), (F.x - 0.36, F.y - 0.55, F.z + 0.22), 0.085, 0.20); O.append(nesneye(p, mlz)); O.append(kombi.alevler(1.25)); L = nokta_isik((E.x, E.y - 0.10, E.z), 26); L.parent = O[0]; return O


def yogusma(mlz):
    """Yoğuşmalı eşanjör kesiti: sıcak gaz sarmaldan geçerken soğur; içindeki su buharı soğuk sıralarda damlaya dönüşür."""
    mlz['alev'] = kombi.alev_malzemesi(1.3)
    m = bpy.data.materials.new('sarmal'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = 0.30; b.inputs['Metallic'].default_value = 0.35
    tc, sx, mr, cr = (nt.nodes.new(f'ShaderNode{k}') for k in ('TexCoord', 'SeparateXYZ', 'MapRange', 'ValToRGB')); mr.inputs['From Min'].default_value = -1.55; mr.inputs['From Max'].default_value = 1.25
    e = cr.color_ramp.elements; e[0].position, e[0].color = 0.0, (0.030, 0.150, 0.47, 1); e[1].position, e[1].color = 1.0, (0.80, 0.050, 0.004, 1); o_ = cr.color_ramp.elements.new(0.46); o_.color = (0.62, 0.55, 0.52, 1)
    nt.links.new(tc.outputs['Object'], sx.inputs[0]); nt.links.new(sx.outputs[0], mr.inputs['Value']); nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], b.inputs['Base Color']); mlz['sarmal'] = m
    p = Parca('yogusma'); R, r, N, ad = 1.12, 0.135, 10, 0.30
    for i in range(N):
        x = -1.55 + ad * i; A = [236 + 242 * k / 60 for k in range(61)]; P = [(x + ad * k / 60, R * math.cos(math.radians(a)), R * math.sin(math.radians(a))) for k, a in enumerate(A)]; p.ekle('sarmal', supur(P, r, 28))
        for s, k in ((0, 1), (-1, -2)):  # kesilen uçlarda borunun içi
            c = Vector(P[s]); d = (c - Vector(P[k])).normalized(); q = Matrix.Translation(c + d * 0.004) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4(); p.ekle('celik', silindir(r, 0.012, 28, 0.004, 1), q); p.ekle('su' if i < 4 else 'kor' if i > 6 else 'ak', silindir(r * 0.72, 0.020, 28, 0.004, 1), q)
    brulor_cubugu(p, -0.42, 0, 1.92, 0.40); alev_halkasi(p, -0.34, 1.42, 0.40, 17, 6)
    p.ekle('seramik', silindir(0.95, 0.12, 80, 0.03, 2), T(-0.56, 0, 0) @ SAG); p.ekle('aluminyum', torna([(0.42, -0.06), (1.38, -0.06), (1.42, -0.02), (1.42, 0.05), (1.38, 0.09), (0.42, 0.09), (0.42, -0.06)], 112, kapat=False), T(1.62, 0, 0) @ SAG); p.ekle('aluminyum', silindir(0.44, 0.5, 64, 0.05, 3), T(1.86, 0, 0) @ SAG)
    for k in range(6):
        a = math.radians(30 + 60 * k); p.ekle('pirinc', somun(0.10, 0.09), T(1.75, 1.25 * math.cos(a), 1.25 * math.sin(a)) @ SAG)
    for x in (0.35, 1.05):
        ok3(p, 'kor', (x, -0.15, 1.42), (x, -0.15, 2.02), 0.070, 0.18)
    ok3(p, 'su', (-1.42, -0.15, 1.42), (-1.42, -0.15, 1.98), 0.060, 0.16); ok3(p, 'su', (-2.55, 0.35, -0.95), (-1.92, 0.35, -0.95), 0.085, 0.20)
    o = bitir(p, mlz)
    for i, (x, y, z, s) in enumerate(((-1.52, -0.30, -1.52, 0.115), (-1.12, -0.42, -1.72, 0.13), (-0.78, -0.25, -1.48, 0.095), (-1.34, -0.35, -2.04, 0.12), (-0.92, -0.30, -2.12, 0.10))):
        d = damla(mlz, s, f'yd{i}'); d.matrix_world = T(x, y, z); o.append(d)
    L = nokta_isik((0.45, -0.75, 0), 22, r=0.4); L.parent = o[0]; return o


def vanakesit(mlz):
    """Üç yollu vana kesiti: motorun çevirdiği klape bir ağzı kapatır, su açık kalan yöne gider."""
    p = Parca('vanakesit'); p.ekle('pirinc', dilim([(0.52, -1.10), (0.64, -1.10), (0.64, 1.10), (0.52, 1.10)], -44, 190), SAG)
    for s_, M in ((-1, SOL), (1, SAG)):
        p.ekle('pirinc', torna([(0.34, -0.06), (0.64, -0.06), (0.64, 0.06), (0.34, 0.06), (0.34, -0.06)], 80, kapat=False), T(s_ * 1.10, 0, 0) @ SAG); p.ekle('pirinc', torna([(0.36, -0.05), (0.53, -0.05), (0.53, 0.05), (0.36, 0.05), (0.30, 0.0), (0.36, -0.05)], 80, kapat=False), T(s_ * 0.66, 0, 0) @ SAG)
        p.ekle('pirinc', somun(0.66, 0.30), T(s_ * 1.28, 0, 0) @ SAG); p.ekle('pirinc', dis(0.46, 0.42), T(s_ * 1.62, 0, 0) @ SAG); p.ekle('koyu', silindir(0.33, 0.012, 44, 0.003, 1), T(s_ * 1.833, 0, 0) @ SAG); p.ekle('koyu', silindir(0.35, 0.012, 44, 0.003, 1), T(s_ * 1.02, 0, 0) @ SAG)
    p.ekle('pirinc', silindir(0.46, 0.55, 64, 0.03, 2), T(0, 0, -0.80)); p.ekle('pirinc', silindir(0.37, 0.16, 64, 0.02, 2, delik=0.29), T(0, 0, -0.44)); p.ekle('koyu', silindir(0.30, 0.10, 48, 0.003, 1), T(0, 0, -0.44)); uc(p, T(0, 0, -1.02) @ ALT, 0.42)
    # klape: sağ ağzı kapatır
    p.ekle('kor', silindir(0.44, 0.10, 72, 0.03, 3), T(0.52, 0, -0.02, 0, 84)); p.ekle('koyu', halka(0.41, 0.045, 72, 12), T(0.585, 0, -0.02, 0, 84)); p.ekle('celik', silindir(0.10, 0.10, 36, 0.02, 2), T(0.44, 0, 0.0, 0, 84)); p.ekle('celik', boru([(0.03, 0, 0.62), (0.16, 0, 0.30), (0.42, 0, 0.02)], 0.055, 0.2, 18)); p.ekle('celik', silindir(0.10, 0.30, 32, 0.02, 2), T(0.02, 0, 0.62, ON))
    # motor
    p.ekle('pirinc', silindir(0.40, 0.34, 56, 0.03, 2), T(0, 0, 0.74)); p.ekle('grafit', silindir(0.56, 0.24, 64, 0.05, 3), T(0, 0, 0.98)); p.ekle('grafit', kutu(1.52, 1.22, 0.96, 0.17, 6), T(0.0, 0, 1.56)); p.ekle('gri', kutu(1.26, 0.96, 0.10, 0.045, 4), T(0.0, 0, 2.06)); p.ekle('ak', kutu(0.26, 0.40, 0.27, 0.03, 2), T(0.86, 0, 1.50))
    k = [(-0.44, 0), (-0.22, 0.19), (-0.22, 0.07), (0.22, 0.07), (0.22, 0.19), (0.44, 0), (0.22, -0.19), (0.22, -0.07), (-0.22, -0.07), (-0.22, -0.19)]; p.ekle('kor', on(kalip(k, 0.05, 0.015, 2)), T(0.0, -0.62, 1.58))
    for i, m in enumerate(('kor', 'mavi', 'koyu')):
        kablo(p, m, [(0.96, -0.11 + 0.11 * i, 1.50), (1.28, -0.11 + 0.11 * i, 1.50), (1.46, -0.10 + 0.08 * i, 1.02), (1.80, -0.12 + 0.05 * i, 0.80)], 0.042, 0.3)
    # suyun yolu: alttan girer, sola gider
    ok3(p, 'kor', (0, 0, -2.55), (0, 0, -1.86), 0.105, 0.24); ok(p, 'kor', [(-0.02, -0.12, -0.42), (-0.02, -0.12, -0.02), (-0.56, -0.12, -0.02)], 0.085, 0.19); ok3(p, 'kor', (-1.98, 0, 0), (-2.70, 0, 0), 0.105, 0.24)
    return bitir(p, mlz)


def fark(mlz):
    """Konvansiyonel ve yoğuşmalı kombi: solda sıcak atık gaz, sağda soğuyan gaz ve yoğuşma suyu."""
    n = kombi.kur(esyalar.D['k'], True, mlz); malzeme_ekle(mlz); bpy.context.view_layer.update()
    for x in n.values():
        x.hide_render = True
    p, O = Parca('fark'), []
    for dx, renk in ((-2.75, 'gumus'), (2.75, None)):
        for c, M in esyalar.kombi_kopya(n, renk, mlz):
            c.matrix_world = T(dx, 0, 0) @ M; O.append(c)
    ok3(p, 'kor', (-2.75, 0.6, 8.75), (-2.75, 0.6, 11.0), 0.30, 0.68); ok3(p, 'su', (2.75, 0.6, 8.75), (2.75, 0.6, 10.2), 0.20, 0.46); O.append(nesneye(p, mlz))
    for i, (z, s) in enumerate(((-1.25, 0.30), (-2.15, 0.22))):
        d = damla(mlz, s, f'fd{i}'); d.matrix_world = T(3.13, 0.6, z); O.append(d)
    for x in n.values():
        bpy.data.objects.remove(x)
    return O


# ad: (kurucu, yatay, dikey) — kamera açıları, kombinin parça portreleriyle aynı düzende
PARCALAR = {
    'vana': (vana, -26, 15), 'turbin': (turbin, -30, 15), 'debi': (debi, -28, 20), 'akisanahtari': (akisanahtari, -24, 16), 'emniyet': (emniyet, -20, 14), 'doldurma': (doldurma, -14, 22), 'purjor': (purjor, -28, 12), 'basinc': (basinc, -26, 14),
    'ntc': (ntc, -26, 12), 'sicaklik': (sicaklik, -14, 12), 'limit': (limit, -34, 14), 'prosestat': (prosestat, -28, 12), 'baca': (baca, 26, 12), 'gazdagitim': (gazdagitim, -22, 22), 'atesleme': (atesleme, -20, 14), 'iyon': (iyon, -12, 12),
    'alev': (alev, -12, 20), 'sigorta': (sigorta, -20, 26), 'sifon': (sifon, -18, 10), 'filtre': (filtre, -16, 10), 'gider': (gider, -16, 12), 'manometre': (manometre, -20, 8),
    # “Kombi nasıl çalışır” yazıları
    'pompakesit': (pompakesit, 28, 14), 'tankkesit': (tankkesit, -28, 12), 'vanakesit': (vanakesit, -22, 18), 'gazhava': (gazhava, -38, 10), 'yogusma': (yogusma, -24, 14), 'fark': (fark, -16, 6),
}


def main():
    if len(sys.argv) < 3:
        print(' '.join(PARCALAR)); return
    esyalar.D['k'], ad = sys.argv[1], sys.argv[2]; ornek = int(sys.argv[3]) if len(sys.argv) > 3 else 144; olcek = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    t = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); mlz = kombi.malzemeler(esyalar.D['k'], True); malzeme_ekle(mlz)
    kur, yatay, dikey = PARCALAR[ad]; O = kur(mlz); bpy.context.view_layer.update()
    ks = [o.matrix_world @ Vector(k) for o in O for k in ([v.co for v in o.data.vertices] if o.type == 'MESH' else o.bound_box)]
    mn, mx = (Vector([f(k[i] for k in ks) for i in range(3)]) for f in (min, max)); orta = (mn + mx) / 2; r = max((k - orta).length for k in ks)
    kok = bpy.data.objects.new('kok', None); bpy.context.scene.collection.objects.link(kok)
    for o in O:
        o.parent = kok
    kok.matrix_world = Matrix.Translation((0, 0, 3.6)) @ Matrix.Scale(1.5 / r, 4) @ Matrix.Translation(-orta)  # stüdyo ışığı tek ölçüye göre kurulu
    fov = 22; studyo.studyo(); kam = studyo.kamera((0, 0, 3.6), 1.5 / math.sin(math.radians(fov / 2)) * 1.06, yatay, dikey, fov, *[int(round(760 * olcek))] * 2)
    bpy.context.view_layer.update(); q = [world_to_camera_view(bpy.context.scene, kam, kok.matrix_world @ k) for k in ks]  # kadraj: parça karenin %94'ünü doldurur
    (x0, y0), (x1, y1) = ([f(k[i] for k in q) for i in (0, 1)] for f in (min, max)); k = max(x1 - x0, y1 - y0) / 0.94
    kam.data.angle_y = 2 * math.atan(math.tan(math.radians(fov / 2)) * k); kam.data.shift_x, kam.data.shift_y = ((x0 + x1) / 2 - 0.5) / k, ((y0 + y1) / 2 - 0.5) / k
    studyo.ciz(os.path.join(esyalar.D['k'], f'poster-parca-{ad}.png'), ornek, esik=0.012); print(f'{ad}: {time.time() - t:.0f} sn')


if __name__ == '__main__':
    main()
