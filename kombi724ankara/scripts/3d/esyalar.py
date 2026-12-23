# Bölüm görsellerindeki 3D eşyalar: telefon, takvim, saat, servis formu, ölçü aleti, manometre, çanta, araç, konuşma balonu, konum iğnesi.
#   python esyalar.py <doku-klasoru> <ad> [ornek] [olcek]     ad: SAHNE sözlüğündeki anahtarlar
# Dokular esya-doku.cjs ile hazırlanır. Işık ve malzemeler kombinin beyaz stüdyosuyla aynıdır. Birim: 1 = 10 cm (telefon ve eşyalar vitrin ölçüsünde büyütülür).
import math
import os
import sys
import time

import bpy  # bmesh ve mathutils bpy ile gelir: önce yüklenir
import bmesh
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kombi  # noqa: E402
import studyo  # noqa: E402
from geometri import Parca, T, boru, cerceve, civata, kalip, kutu, nesneye, silindir, supur, torna, yuvarlak_dortgen, yuvarla  # noqa: E402

ON = 90
ZEMIN = 1.2  # eşyaların durduğu düzlem: stüdyo ışıkları z = 3,6 çevresine bakar
D = {}       # doku klasörü

RENK = {  # ad: (renk, metal, pürüz, vernik, vernik pürüzü)
    'laci': ((0.0065, 0.028, 0.083), 0.0, 0.34, 0.6, 0.12), 'laci_metal': ((0.02, 0.06, 0.15), 0.85, 0.3, 0.4, 0.1), 'kor': ((0.76, 0.045, 0.002), 0.0, 0.36, 0.5, 0.12),
    'yesil': ((0.012, 0.25, 0.075), 0.0, 0.34, 0.5, 0.12), 'ak': ((0.87, 0.875, 0.87), 0.0, 0.36, 0.45, 0.12), 'mese': ((0.42, 0.20, 0.075), 0.0, 0.46, 0.35, 0.2),
    'lastik': ((0.016, 0.017, 0.019), 0.0, 0.7, 0.0, 0.1), 'koyu': ((0.03, 0.036, 0.045), 0.0, 0.42, 0.2, 0.2), 'gri': ((0.32, 0.35, 0.39), 0.0, 0.4, 0.2, 0.2),
    'ekran_kapali': ((0.003, 0.004, 0.006), 0.0, 0.2, 0.4, 0.05), 'su': ((0.012, 0.16, 0.52), 0.0, 0.12, 1.0, 0.04), 'lcdyuz': ((0.52, 0.60, 0.52), 0.0, 0.5, 0.3, 0.1), 'gumus': ((0.42, 0.45, 0.49), 0.55, 0.32, 0.5, 0.1),
    'turuncu': ((0.88, 0.16, 0.012), 0.0, 0.36, 0.5, 0.12), 'sari': ((0.93, 0.47, 0.03), 0.0, 0.36, 0.5, 0.12), 'filiz': ((0.22, 0.46, 0.05), 0.0, 0.36, 0.5, 0.12), 'sayfa': ((0.80, 0.80, 0.77), 0.0, 0.6, 0.0, 0.2),
    'kirmizi': ((0.62, 0.012, 0.008), 0.0, 0.38, 0.4, 0.15), 'krom': ((0.72, 0.73, 0.74), 1.0, 0.16, 0.0, 0.1), 'far': ((0.95, 0.96, 1.0), 0.0, 0.1, 1.0, 0.03),
}


def malzeme_ekle(mlz):
    for ad, (c, metal, puruz, vernik, vp) in RENK.items():
        m = bpy.data.materials.new(ad); m.use_nodes = True
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = puruz
        b.inputs['Coat Weight'].default_value = vernik; b.inputs['Coat Roughness'].default_value = vp
        mlz[ad] = m
    return mlz


def isikli(mlz, ad, renk, guc):
    m = bpy.data.materials.new(ad); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*renk, 1); b.inputs['Emission Color'].default_value = (*renk, 1); b.inputs['Emission Strength'].default_value = guc; mlz[ad] = m


def dokulu(mlz, ad, dosya, puruz=0.35, isima=0.0, vernik=0.0, saydam=False):
    """esya-<dosya>.png ile kaplı malzeme (UV 0–1)."""
    m = bpy.data.materials.new(ad); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(D['k'], f'esya-{dosya}.png'), check_existing=True)
    nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = puruz; b.inputs['Coat Weight'].default_value = vernik; b.inputs['Coat Roughness'].default_value = 0.05
    if isima:
        nt.links.new(t.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = isima
    if saydam:
        nt.links.new(t.outputs['Alpha'], b.inputs['Alpha'])
    mlz[ad] = m
    return m


def yuz(w, h, r=0.0, seg=6):
    """İzleyiciye bakan (−y) düz yüzey; UV bütün dokuyu kaplar. Merkezi orijinde."""
    bm = bmesh.new(); uv = bm.loops.layers.uv.new('UVMap')
    p = yuvarlak_dortgen(w, h, r, seg) if r else [(w / 2, h / 2), (-w / 2, h / 2), (-w / 2, -h / 2), (w / 2, -h / 2)]
    f = bm.faces.new([bm.verts.new((x, 0, z)) for x, z in p])
    f.normal_update()
    if f.normal.y > 0:
        f.normal_flip()
    for lp in f.loops:
        lp[uv].uv = (lp.vert.co.x / w + 0.5, lp.vert.co.z / h + 0.5)
    return bm


def levha(w, h, d, r, pah=0.05, seg=3):
    """İzleyiciye bakan pahlı yuvarlak köşeli levha."""
    bm = kalip(yuvarlak_dortgen(w, h, r, 8), d, pah, seg); bm.transform(T(rx=ON)); return bm


def yerlestir(o, x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1.0):
    o.matrix_world = T(x, y, z + ZEMIN, rx, ry, rz, s); return o


# ------------------------------------------------------------------ eşyalar (tabanı z = 0, önü −y)
def telefon(mlz, ekran='sohbet', ad='telefon'):
    dokulu(mlz, f'ekran_{ekran}', f'ekran-{ekran}', 0.12, 0.42, 0.6)
    p = Parca(ad); w, h, d = 1.62, 3.36, 0.17
    p.ekle('laci_metal', levha(w, h, d, 0.27, 0.055, 4), T(0, 0, h / 2))
    p.ekle('cam', levha(w - 0.09, h - 0.09, 0.02, 0.235, 0.008, 1), T(0, -d / 2 - 0.004, h / 2))
    p.ekle(f'ekran_{ekran}', yuz(w - 0.17, h - 0.17, 0.2, 8), T(0, -d / 2 - 0.0165, h / 2))
    p.ekle('cam', levha(0.4, 0.105, 0.012, 0.052, 0.003, 1), T(0, -d / 2 - 0.018, h - 0.235))
    for z in (2.42, 2.02):
        p.ekle('laci_metal', kutu(0.035, 0.075, 0.3, 0.012, 2), T(w / 2 + 0.008, 0, z))
    p.ekle('laci_metal', kutu(0.035, 0.075, 0.42, 0.012, 2), T(-w / 2 - 0.008, 0, 2.3))
    return nesneye(p, mlz)


def balon(mlz, w, h, renk='yesil', ic='nokta', kuyruk=-1, ad='balon', icrenk='ak'):
    """Kalın konuşma balonu. ic: nokta | onay | soru | telefon"""
    p = Parca(ad); r = min(w, h) * 0.3; k = yuvarlak_dortgen(w, h, r, 10)
    # kuyruk: alt kenara üçgen çıkıntı
    x0 = kuyruk * (w / 2 - r * 1.05); uc = (x0 + kuyruk * 0.34, -h / 2 - 0.42)
    alt = [i for i, q in enumerate(k) if q[1] < -h / 2 + 1e-4]
    i = max(alt) if kuyruk > 0 else min(alt)
    ek = [(x0 - 0.30, -h / 2), uc, (x0 + 0.10 * kuyruk + 0.12, -h / 2)] if kuyruk < 0 else [(x0 - 0.22, -h / 2), uc, (x0 + 0.14, -h / 2)]
    # çokgen saat yönünün tersine: alt kenar soldan sağa ilerler
    sol = [q for q in k if not (abs(q[1] + h / 2) < 1e-4)]
    yeni = []
    for q in k:
        yeni.append(q)
        if abs(q[1] + h / 2) < 1e-4 and abs(q[0] + (w / 2 - r)) < 1e-4:
            yeni += sorted(ek[:1] + ek[2:], key=lambda a: a[0])[:1] + [uc] + sorted(ek[:1] + ek[2:], key=lambda a: a[0])[1:]
    bm = kalip(yeni, 0.36, 0.1, 4); bm.transform(T(rx=ON)); p.ekle(renk, bm, T(0, 0, h / 2 + 0.42))
    c = h / 2 + 0.42
    if ic == 'nokta':
        for dx in (-1, 0, 1):
            p.ekle(icrenk, silindir(h * 0.105, 0.12, 28, 0.03, 3), T(dx * h * 0.33, -0.2, c, ON))
    elif ic == 'onay':
        p.ekle(icrenk, onay_bicimi(h * 0.62, 0.12), T(0, -0.2, c, ON))
    elif ic == 'telefon':
        p.ekle(icrenk, ahize(h * 0.6), T(0, -0.2, c))
    return nesneye(p, mlz)


def onay_bicimi(b, d, k=0.19):
    """Onay işareti (xy düzleminde), b: genişlik."""
    yol = [(-0.5 * b, 0.02 * b), (-0.14 * b, -0.32 * b), (0.5 * b, 0.36 * b)]; g = k * b / 2
    a = Vector((1, -0.945)).normalized(); c = Vector((0.64, 0.68)).normalized(); na = Vector((-a.y, a.x)); nc = Vector((-c.y, c.x))
    P = [Vector(q) for q in yol]
    ic = P[1] + (na + nc).normalized() * g / math.cos(na.angle(nc) / 2); dis = P[1] - (na + nc).normalized() * g / math.cos(na.angle(nc) / 2)
    return kalip([tuple(q) for q in (P[0] - na * g, dis, P[2] - nc * g, P[2] + nc * g, ic, P[0] + na * g)], d, min(0.03, g * 0.4), 2)


def ahize(b):
    """Telefon ahizesi simgesi: kalın yay ve iki baş."""
    n = 14; R = b * 0.62; m = []
    for i in range(n + 1):
        a = math.radians(205 + 80 * i / n); m.append((b * 0.28 + R * math.cos(a), 0, b * 0.28 + R * math.sin(a)))
    bm = supur(m, kesit=[(x * b * 0.11, y * 0.07) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))], yukari=(0, 1, 0))
    for q in (m[0], m[-1]):
        k = kutu(b * 0.27, 0.15, b * 0.27, 0.04, 2); k.transform(T(q[0], 0, q[2], 0, 45, 0)); me = bpy.data.meshes.new('g'); k.to_mesh(me); k.free(); bm.from_mesh(me); bpy.data.meshes.remove(me)
    return bm


def rozet(mlz, r=0.9, renk='yesil', ad='rozet', ayak=False):
    p = Parca(ad)
    p.ekle(renk, silindir(r, 0.3, 72, 0.09, 5), T(0, 0, r, ON)); p.ekle('ak', silindir(r * 0.86, 0.02, 72, 0.008, 1, delik=r * 0.80), T(0, -0.152, r, ON))
    p.ekle('ak', onay_bicimi(r * 1.02, 0.14), T(0, -0.2, r, ON))
    return nesneye(p, mlz)


def takvim(mlz):
    dokulu(mlz, 'takvim', 'takvim', 0.5)
    p = Parca('takvim'); w, h = 2.9, 2.55; e = 13  # yaprakların arkaya yatıklığı
    M = T(0, -0.62, 0.07, -e)
    p.ekle('laci', levha(w + 0.16, h + 0.14, 0.09, 0.1, 0.03, 2), M @ T(0, 0.07, h / 2 + 0.02))
    p.ekle('laci', levha(w + 0.16, h + 0.14, 0.09, 0.1, 0.03, 2), T(0, 0.62, 0.07, e) @ T(0, -0.07, h / 2 + 0.02))
    p.ekle('laci', kutu(w + 0.1, 1.24, 0.07, 0.025, 2), T(0, 0, 0.045))
    for i in range(4):  # yaprak destesi
        p.ekle('ak', levha(w - 0.02 * i, h - 0.02 * i, 0.016, 0.05, 0.004, 1), M @ T(0, 0.01 - 0.018 * i, h / 2 - 0.05 + 0.006 * i))
    p.ekle('takvim', yuz(w - 0.07, h - 0.07, 0.045, 4), M @ T(0, -0.0545, h / 2 - 0.032))
    ust = (M @ T(0, 0, h + 0.03)).to_translation()
    for i in range(11):  # spiral
        x = -w / 2 + 0.3 + (w - 0.6) * i / 10
        p.ekle('krom', supur([(x, ust.y + 0.02 + 0.17 * math.cos(math.tau * k / 24), ust.z - 0.01 + 0.17 * math.sin(math.tau * k / 24)) for k in range(24)], 0.022, 8, kapali=True))
    return nesneye(p, mlz)


def saat(mlz, r=1.25, sa=10, dk=9):
    dokulu(mlz, 'saat', 'saat', 0.45)
    p = Parca('saat')
    p.ekle('laci', torna([(0, -0.24), (r * 0.9, -0.24), (r * 0.99, -0.18), (r, -0.05), (r, 0.12), (r * 0.965, 0.19), (r * 0.915, 0.19), (r * 0.885, 0.14), (r * 0.885, 0.06), (0, 0.06)], 96, kapat=False), T(0, 0, r, ON))
    bm = yuz(r * 1.77, r * 1.77, r * 0.8849, 20); p.ekle('saat', bm, T(0, -0.066, r))
    for boy, en, aci, y, m in ((0.5, 0.085, (sa % 12 + dk / 60) * 30, -0.085, 'laci'), (0.74, 0.06, dk * 6, -0.11, 'laci'), (0.78, 0.022, 200, -0.13, 'kor')):
        k = kalip([(-en / 2 * r, -0.13 * r), (en / 2 * r, -0.13 * r), (en / 2.6 * r, boy * r), (-en / 2.6 * r, boy * r)], 0.02, 0.006, 1)
        p.ekle(m, k, T(0, y, r) @ Matrix.Rotation(math.radians(aci), 4, 'Y') @ T(rx=ON))
    p.ekle('kor', silindir(0.075 * r, 0.05, 24, 0.012, 2), T(0, -0.14, r, ON))
    for s in (-1, 1):
        p.ekle('laci', silindir(0.1, 0.5, 20, 0.03, 2), T(s * r * 0.62, 0.02, 0.1, 0, s * 26))
    return nesneye(p, mlz)


def pano(mlz):
    dokulu(mlz, 'kagit', 'kagit', 0.55)
    p = Parca('pano'); w, h = 2.3, 3.05
    p.ekle('mese', levha(w, h, 0.11, 0.14, 0.03, 3), T(0, 0, h / 2))
    for i in range(3):
        p.ekle('ak', levha(w - 0.28, h - 0.42, 0.012, 0.03, 0.003, 1), T(0.012 * i, -0.062 - 0.014 * i, h / 2 - 0.09, 0, 0.5 * i))
    p.ekle('kagit', yuz(w - 0.3, h - 0.44), T(0.024, -0.0975, h / 2 - 0.09, 0, 1.0))
    p.ekle('krom', kutu(0.98, 0.13, 0.26, 0.04, 3), T(0, -0.1, h - 0.17)); p.ekle('krom', kutu(0.56, 0.1, 0.24, 0.04, 3), T(0, -0.07, h + 0.03))
    p.ekle('koyu', silindir(0.07, 0.14, 24, 0.01, 1), T(0, -0.08, h + 0.04, ON))
    return nesneye(p, mlz)


def kalem(mlz):
    p = Parca('kalem')
    p.ekle('kor', silindir(0.075, 1.5, 24, 0.02, 2), T(0, 0, 0)); p.ekle('krom', torna([(0.0, -0.98), (0.018, -0.96), (0.07, -0.76), (0.075, -0.74), (0, -0.74)], 24, kapat=False)); p.ekle('krom', silindir(0.08, 0.1, 24, 0.01, 1), T(0, 0, 0.32))
    p.ekle('laci', silindir(0.078, 0.3, 24, 0.03, 3), T(0, 0, 0.85)); p.ekle('krom', kutu(0.035, 0.03, 0.62, 0.01, 1), T(0, -0.1, 0.66))
    return nesneye(p, mlz)


def multimetre(mlz):
    dokulu(mlz, 'lcd', 'lcd', 0.3, 0.12, 0.8); dokulu(mlz, 'secici', 'secici', 0.5, 0, 0, True)
    p = Parca('multimetre'); w, h, d = 1.9, 3.7, 0.62
    # turuncu lastik kılıf: belden incelen gövde
    def sek(e):
        q = yuvarlak_dortgen(w + e, h + e, 0.34, 10); return [(x * (1 - 0.075 * math.cos(math.pi * z / (h + e)) ** 2), z) for x, z in q]
    b = kalip(sek(0.0), d, 0.13, 5); b.transform(T(rx=ON)); p.ekle('kor', b, T(0, 0, h / 2))
    b = kalip(sek(-0.32), 0.08, 0.03, 3); b.transform(T(rx=ON)); p.ekle('koyu', b, T(0, -d / 2 - 0.012, h / 2))
    y = -d / 2 - 0.054
    p.ekle('cam', levha(1.36, 0.7, 0.03, 0.08, 0.01, 2), T(0, y, h - 0.72)); p.ekle('lcd', yuz(1.24, 0.52, 0.03, 3), T(0, y - 0.0165, h - 0.72))
    for i in range(4):
        p.ekle(('gri', 'gri', 'gri', 'sari')[i], silindir(0.095, 0.05, 28, 0.02, 3), T(-0.48 + 0.32 * i, y - 0.01, h - 1.29, ON))
    p.ekle('secici', yuz(1.46, 1.46), T(0, y - 0.004, h - 2.12))
    p.ekle('lastik', silindir(0.44, 0.13, 56, 0.045, 4), T(0, y - 0.05, h - 2.12, ON))
    k = kutu(0.2, 0.15, 0.82, 0.05, 3); p.ekle('gri', k, T(0, y - 0.16, h - 2.12) @ Matrix.Rotation(math.radians(-139.5), 4, 'Y')); p.ekle('ak', kutu(0.045, 0.02, 0.2, 0.008, 1), T(0, y - 0.24, h - 2.12) @ Matrix.Rotation(math.radians(-139.5), 4, 'Y') @ T(0, 0, 0.27))
    for i, m in enumerate(('kirmizi', 'gri', 'lastik', 'kirmizi')):
        x = -0.54 + 0.36 * i; p.ekle(m, silindir(0.125, 0.05, 28, 0.015, 2, delik=0.07), T(x, y - 0.01, 0.38, ON)); p.ekle('lastik', silindir(0.07, 0.02, 20, 0.004, 1), T(x, y + 0.004, 0.38, ON))
    for x, m, yol, uc, a in ((0.54, 'kirmizi', [(0.54, y - 0.1, 0.38), (0.54, y - 0.55, 0.38), (0.75, -1.15, 0.06), (1.25, -1.05, 0.06), (1.55, -0.55, 0.06), (1.95, -0.62, 0.1), (2.12, -0.66, 0.11)], (2.78, -0.82, 0.12), (0, 90, -14)),
                             (0.18, 'lastik', [(0.18, y - 0.1, 0.38), (0.18, y - 0.66, 0.38), (0.32, -1.72, 0.06), (0.95, -1.95, 0.06), (1.45, -1.5, 0.06), (1.7, -1.42, 0.1), (1.86, -1.4, 0.11)], (2.52, -1.33, 0.12), (0, 90, 7))):
        p.ekle(m, silindir(0.1, 0.26, 24, 0.02, 2), T(x, y - 0.12, 0.38, ON)); p.ekle(m, supur(yuvarla(yol, 0.5, 9), 0.052, 12))
        M = T(*uc, *a); p.ekle(m, torna([(0, -0.7), (0.075, -0.68), (0.095, -0.3), (0.1, 0.25), (0.17, 0.3), (0.17, 0.38), (0.085, 0.42), (0.075, 0.95), (0.05, 1.02), (0, 1.02)], 24, kapat=False), M); p.ekle('krom', torna([(0.03, 1.0), (0.03, 1.32), (0.006, 1.46), (0, 1.46)], 14, kapat=False), M)
    return nesneye(p, mlz)


def manometre(mlz, r=2.0, ibre=True):
    dokulu(mlz, 'kadran', 'kadran', 0.45)
    p = Parca('manometre')
    p.ekle('krom', torna([(0, -0.5), (r * 0.86, -0.5), (r * 0.95, -0.42), (r * 0.97, -0.28), (r * 0.97, 0.16), (r * 1.06, 0.2), (r * 1.08, 0.27), (r * 1.06, 0.36), (r * 1.0, 0.4), (r * 0.945, 0.38), (r * 0.92, 0.30), (r * 0.92, 0.14), (0, 0.14)], 128, kapat=False), T(0, 0, 0, ON))
    p.ekle('kadran', yuz(r * 1.838, r * 1.838, r * 0.9189, 28), T(0, -0.146, 0))
    p.ekle('pirinc', silindir(0.36, 0.42, 6, 0.04, 2), T(0, 0.12, -r * 1.12)); p.ekle('pirinc', silindir(0.25, 0.7, 40, 0.02, 2), T(0, 0.12, -r * 1.12 - 0.5))
    for i in range(7):
        p.ekle('pirinc', torna([(0.25, -0.035), (0.285, 0), (0.25, 0.035)], 40, kapat=False), T(0, 0.12, -r * 1.12 - 0.36 - 0.075 * i))
    o = [nesneye(p, mlz)]
    if ibre:
        o.append(ibre_kur(mlz, r))
    return o


def ibre_kur(mlz, r=2.0):
    """İbre dik (saat 12) durur; açı sayfada ya da burada verilir."""
    p = Parca('ibre')
    p.ekle('kor', kalip([(-0.075, 0), (-0.05, -0.62), (0.05, -0.62), (0.075, 0), (0.018, r * 0.735), (-0.018, r * 0.735)], 0.05, 0.012, 2), T(0, -0.24, 0, ON))
    p.ekle('laci', silindir(0.2, 0.1, 40, 0.035, 4), T(0, -0.27, 0, ON)); p.ekle('krom', silindir(0.08, 0.05, 28, 0.02, 3), T(0, -0.325, 0, ON))
    return nesneye(p, mlz)


def canta(mlz):
    p = Parca('canta'); w, d, h = 4.1, 1.75, 1.75
    p.ekle('laci', kutu(w, d, h * 0.66, 0.16, 5), T(0, 0, h * 0.33 + 0.06)); p.ekle('laci', kutu(w + 0.06, d + 0.06, h * 0.4, 0.17, 5), T(0, 0, h * 0.86 + 0.06))
    p.ekle('kor', kalip(yuvarlak_dortgen(w + 0.07, d + 0.07, 0.19, 8), 0.09, 0.03, 2), T(0, 0, h * 0.68 + 0.05))
    for x in (-1.25, 1.25):
        p.ekle('kor', kutu(0.46, 0.14, 0.62, 0.05, 3), T(x, -d / 2 - 0.05, h * 0.68 + 0.02)); p.ekle('krom', silindir(0.045, 0.4, 16, 0.01, 1), T(x, -d / 2 - 0.12, h * 0.86, 0, 90))
    for x in (-w / 2 + 0.15, w / 2 - 0.15):
        for z in (0.2, h - 0.02):
            p.ekle('koyu', kutu(0.4, d + 0.12, 0.34, 0.1, 3), T(x, 0, z))
    H = h * 1.06 + 0.08
    p.ekle('koyu', supur(yuvarla([(-0.95, 0, H), (-0.95, 0, H + 0.52), (0.95, 0, H + 0.52), (0.95, 0, H)], 0.28, 8), 0.095, 16)); p.ekle('kor', silindir(0.15, 1.2, 28, 0.04, 3), T(0, 0, H + 0.52, 0, 90))
    for x in (-0.95, 0.95):
        p.ekle('koyu', silindir(0.2, 0.12, 24, 0.03, 2), T(x, 0, H + 0.02))
    return nesneye(p, mlz)


def igne(mlz, b=1.0, ad='igne'):
    """Konum iğnesi: top ve sivrilen gövde."""
    p = Parca(ad); R = 0.72; pr = []
    t0 = math.radians(-32)
    for i in range(10):  # sivri uçtan topa
        u = i / 9; pr.append((R * math.cos(t0) * u ** 1.35, 1.72 * 1 * (R * math.sin(t0) + 1.95 - 0.0) / 1.72 * u))
    m = 1.95
    pr = [(0.0, 0.0), (0.045, 0.02)] + [(0.045 + (R * math.cos(t0) - 0.045) * (i / 10) ** 1.28, 0.02 + (m + R * math.sin(t0) - 0.02) * i / 10) for i in range(1, 11)] + [(R * math.cos(t0 + (math.pi / 2 - t0) * i / 22), m + R * math.sin(t0 + (math.pi / 2 - t0) * i / 22)) for i in range(1, 23)]
    p.ekle('kor', torna(pr, 64, kapat=False)); p.ekle('ak', silindir(0.33, 0.12, 48, 0.05, 4), T(0, -R + 0.03, m, ON))
    o = nesneye(p, mlz); o.scale = (b, b, b); return o


def arac(mlz):
    """Ayrıntılı servis aracı (arac.py), önü +x yönünde. 1 birim = 1 m; vitrin ölçüsü sahne içinde verilir."""
    import arac as model
    return model.kur(mlz, dokulu)


def arac_sade(mlz, yazi=True, ad='arac'):
    """Uzaktan görünen küçük araç (ilçe maketleri)."""
    if yazi:
        dokulu(mlz, 'arac_yan', 'arac-sade', 0.4, 0, 0, True)
    p = Parca(ad); g = 1.92
    yan = [(-2.5, 0.36), (2.42, 0.36), (2.56, 0.48), (2.58, 0.86), (2.46, 1.06), (1.86, 1.27), (1.30, 2.02), (1.02, 2.22), (0.5, 2.30), (-2.28, 2.30), (-2.46, 2.18), (-2.54, 1.9)]
    # teker boşlukları
    def boslukla(P):
        q = [P[0]]
        for cx in (-1.55, 1.62):
            q += [(cx + 0.44 * math.cos(math.radians(a)), 0.36 + 0.44 * math.sin(math.radians(a))) for a in range(180, -1, -15)]
        return q + P[1:]
    b = kalip(boslukla(yan), g, 0.09, 4); b.transform(T(rx=ON)); p.ekle('ak', b)
    for s in (-1, 1):
        y = s * (g / 2 + 0.004)
        cam = [(0.56, 1.32), (1.60, 1.32), (1.20, 1.93), (0.98, 2.04), (0.56, 2.06)]
        c = kalip(cam, 0.03, 0.01, 1); c.transform(T(rx=ON)); p.ekle('cam', c, T(0, y, 0))
        for x0 in (0.46, -0.62):
            p.ekle('gri', kutu(0.014, 0.012, 1.62, 0.003, 1), T(x0, y, 1.2))
        p.ekle('koyu', kutu(0.2, 0.04, 0.045, 0.012, 2), T(0.62, y + s * 0.012, 1.14)); p.ekle('koyu', kutu(2.72, 0.05, 0.13, 0.03, 2), T(0.03, y, 0.42))
        p.ekle('ak', kutu(0.13, 0.2, 0.26, 0.05, 3), T(1.36, y + s * 0.12, 1.42))
        for cx in (-1.55, 1.62):
            p.ekle('lastik', silindir(0.37, 0.24, 48, 0.06, 4, delik=0.2), T(cx, s * (g / 2 - 0.12), 0.36, ON)); p.ekle('krom', silindir(0.215, 0.16, 40, 0.03, 2), T(cx, s * (g / 2 - 0.12), 0.36, ON))
            for i in range(5):
                a = math.tau * i / 5 + 0.3; p.ekle('koyu', silindir(0.045, 0.02, 12, 0.004, 1), T(cx + 0.125 * math.cos(a), s * (g / 2 - 0.035), 0.36 + 0.125 * math.sin(a), ON))
        p.ekle('far', kutu(0.16, 0.5, 0.17, 0.05, 3), T(2.49, s * 0.62, 0.92, 0, -18)); p.ekle('kirmizi', kutu(0.05, 0.16, 0.6, 0.02, 2), T(-2.535, s * 0.84, 1.18))
        if yazi:
            p.ekle('arac_yan', yuz(2.86, 0.985), T(-1.035, y + s * 0.007, 1.41, 0, 0, 0 if s < 0 else 180))
    # ön cam: burun ile tavan arasındaki eğik yüzey
    a = Vector((1.86, 0, 1.27)); b2 = Vector((1.30, 0, 2.02)); u = (b2 - a); boy = u.length; egim = math.degrees(math.atan2(u.z, u.x))
    c = kalip(yuvarlak_dortgen(boy * 0.9, g * 0.86, 0.08, 4), 0.03, 0.01, 1); p.ekle('cam', c, T(*((a + b2) / 2 + Vector((u.z, 0, -u.x)).normalized() * 0.004)) @ Matrix.Rotation(-math.radians(egim), 4, 'Y'))
    p.ekle('koyu', kutu(0.1, 1.5, 0.2, 0.04, 3), T(2.555, 0, 0.62)); p.ekle('koyu', kutu(0.1, 1.86, 0.16, 0.04, 3), T(2.52, 0, 0.42)); p.ekle('koyu', kutu(0.08, 1.8, 0.16, 0.03, 2), T(-2.52, 0, 0.44))
    p.ekle('kor', kutu(0.02, 0.32, 0.12, 0.01, 1), T(2.61, 0, 0.86))
    return nesneye(p, mlz)


def ekran(mlz):
    """Kombinin ekran bölümü: beyaz gövde, içeri çökük siyah cam, iki ayar düğmesi. Camın üstü boştur; kod sayfada yazılır (ana.css .ekran)."""
    m = bpy.data.materials.new('ekran_cam'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (0.0022, 0.0032, 0.0055, 1); b.inputs['Roughness'].default_value = 0.30; b.inputs['Specular IOR Level'].default_value = 0.10; mlz['ekran_cam'] = m
    m = bpy.data.materials.new('led'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (0.02, 0.55, 0.15, 1); b.inputs['Emission Color'].default_value = (0.05, 0.95, 0.30, 1); b.inputs['Emission Strength'].default_value = 2.2; mlz['led'] = m
    p = Parca('ekran'); W, H = 7.2, 5.0; e = (0, 0.62); ew, eh = 6.2, 2.86
    delik = [(x + e[0], y + e[1]) for x, y in yuvarlak_dortgen(ew, eh, 0.26, 12)]
    # gövde: ortası camı içine alan çerçeve ve arka kabuk
    dis = yuvarlak_dortgen(W, H, 0.62, 12)
    arka = kalip(dis, 0.70, 0.14, 5); arka.transform(T(rx=ON)); p.ekle('ak', arka, T(0, 0.42, 0))
    on = cerceve(dis, delik, 0.30, 0.09, 4); on.transform(T(rx=ON)); p.ekle('ak', on, T(0, 0.0, 0))
    p.ekle('ekran_cam', levha(ew + 0.1, eh + 0.1, 0.08, 0.26, 0.01, 1), T(e[0], 0.05, e[1]))
    for x, a in ((1.05, -35), (2.35, 40)):  # ayar düğmeleri
        p.ekle('ak', torna([(0, 0.34), (0.30, 0.34), (0.345, 0.30), (0.375, 0.04), (0.42, 0.0), (0, 0.0)], 56, kapat=False), T(x, -0.12, -1.72, ON)); p.ekle('kor', kutu(0.05, 0.02, 0.22, 0.008, 1), T(x + 0.17 * math.sin(math.radians(a)), -0.465, -1.72 + 0.17 * math.cos(math.radians(a)), 0, a))
    p.ekle('ak', levha(0.86, 0.34, 0.16, 0.165, 0.05, 3), T(-0.55, -0.16, -1.72)); p.ekle('led', silindir(0.085, 0.06, 28, 0.02, 2), T(-1.75, -0.16, -1.72, ON)); p.ekle('gri', silindir(0.13, 0.03, 28, 0.01, 1), T(-1.75, -0.145, -1.72, ON))
    return nesneye(p, mlz)


def yazi3d(mlz, metin, boy, d=0.3, malzeme='kor', pah=0.04, yazitipi='archivo-latin'):
    c = bpy.data.curves.new('yazi', 'FONT'); c.font = bpy.data.fonts.load(os.path.join(D['k'], f'{yazitipi}.ttf'), check_existing=True)
    c.body = metin; c.size = boy; c.extrude = d / 2; c.bevel_depth = pah; c.bevel_resolution = 3; c.align_x = 'CENTER'; c.materials.append(mlz[malzeme])
    o = bpy.data.objects.new('yazi', c); bpy.context.scene.collection.objects.link(o); return o


def uyari(mlz, R=1.35):
    """Köşeleri yuvarlak uyarı üçgeni ve ünlem; tabanı z = 0."""
    p = Parca('uyari')

    def ucgen(R, r):
        k = []
        for i in range(3):
            a0 = 90 + 120 * i; cx, cy = (R - 2 * r) * math.cos(math.radians(a0)), (R - 2 * r) * math.sin(math.radians(a0))
            k += [(cx + r * math.cos(math.radians(a0 - 60 + 12 * j)), cy + r * math.sin(math.radians(a0 - 60 + 12 * j))) for j in range(11)]
        return k
    z = (R - 2 * 0.27) / 2 + 0.27
    b = kalip(ucgen(R, 0.27), 0.34, 0.11, 5); b.transform(T(rx=ON)); p.ekle('kor', b, T(0, 0, z))
    b = cerceve(ucgen(R * 0.88, 0.2), ucgen(R * 0.80, 0.16), 0.03, 0.01, 1); b.transform(T(rx=ON)); p.ekle('ak', b, T(0, -0.172, z))
    b = kalip([(-0.075, -0.30), (0.075, -0.30), (0.135, 0.34), (0.09, 0.40), (-0.09, 0.40), (-0.135, 0.34)], 0.16, 0.035, 3); b.transform(T(rx=ON)); p.ekle('ak', b, T(0, -0.2, z + 0.10))
    p.ekle('ak', silindir(0.115, 0.16, 32, 0.035, 3), T(0, -0.2, z - 0.42, ON))
    return nesneye(p, mlz)


def anahtar(mlz, L=3.0):
    """Krom çatal-yıldız anahtar; xz düzleminde, sapı z boyunca, ortası orijinde."""
    p = Parca('anahtar')
    p.ekle('krom', kalip(yuvarlak_dortgen(L, 0.36, 0.17, 6), 0.17, 0.06, 3)); p.ekle('krom', kalip(yuvarlak_dortgen(L * 0.62, 0.17, 0.08, 5), 0.2, 0.02, 2))
    p.ekle('krom', silindir(0.44, 0.27, 48, 0.07, 4, delik=0.23), T(-L / 2 - 0.18, 0, 0))
    c = [(0.56 * math.cos(math.radians(a)), 0.56 * math.sin(math.radians(a))) for a in range(30, 331, 10)] + [(-0.05, -0.25), (-0.17, 0.0), (-0.05, 0.25)]
    p.ekle('krom', kalip(c, 0.25, 0.06, 3), T(L / 2 + 0.24, 0, 0, 0, 0, 16))
    o = nesneye(p, mlz); return o


def termometre(mlz, doluluk=0.2):
    """Oda termometresi: beyaz gövde, cam tüp, mavi sıvı. Tabanı z = 0."""
    p = Parca('termometre'); w, h = 1.05, 3.3
    p.ekle('ak', levha(w, h, 0.26, 0.5, 0.09, 4), T(0, 0, h / 2)); y = -0.16
    p.ekle('laci', levha(0.40, h - 0.62, 0.03, 0.2, 0.01, 1), T(0, y + 0.01, h / 2 + 0.03))
    for i in range(13):
        u = 0.26 if i % 3 == 0 else 0.15; p.ekle('laci', kutu(u, 0.02, 0.028, 0.006, 1), T(0.24 + u / 2, y + 0.02, 0.92 + 0.155 * i))
    p.ekle('su', silindir(0.075, 0.4 + 1.9 * doluluk, 24, 0.03, 3), T(0, y - 0.06, 0.62 + (0.4 + 1.9 * doluluk) / 2)); p.ekle('ak', silindir(0.075, 1.9 * (1 - doluluk), 24, 0.03, 3), T(0, y - 0.05, 0.62 + 0.4 + 1.9 * doluluk + 1.9 * (1 - doluluk) / 2))
    p.ekle('su', torna([(0, -0.25)] + [(0.25 * math.cos(math.radians(a)), 0.25 * math.sin(math.radians(a))) for a in range(-80, 81, 10)] + [(0, 0.25)], 40, kapat=False), T(0, y - 0.05, 0.55))
    return nesneye(p, mlz)


def kar(mlz, r=0.8):
    """Kar tanesi rozeti: mavi disk üstünde beyaz altı kollu yıldız."""
    p = Parca('kar'); p.ekle('su', silindir(r, 0.28, 72, 0.09, 5), T(0, 0, r, ON))
    for i in range(3):
        M = T(0, -0.18, r) @ Matrix.Rotation(math.radians(60 * i), 4, 'Y'); p.ekle('ak', kutu(0.085 * r * 1.2, 0.1, 1.44 * r, 0.03, 2), M)
        for s in (-1, 1):
            for t in (-1, 1):
                p.ekle('ak', kutu(0.075 * r * 1.2, 0.1, 0.38 * r, 0.025, 2), M @ T(t * 0.125 * r, 0, s * 0.50 * r, 0, t * s * 45))
    return nesneye(p, mlz)


def damla(mlz, r=0.3, ad='damla'):
    p = Parca(ad); n = 26
    pr = [(r * math.sin(math.pi * i / n) * math.sin(math.pi * i / n / 2) ** 1.35 * 1.12, r * 1.32 * math.cos(math.pi * i / n)) for i in range(n, -1, -1)]
    pr[0] = (0.0, -r * 1.32); pr[-1] = (0.0, r * 1.32)
    p.ekle('su', torna(pr, 48, kapat=False)); return nesneye(p, mlz)


def birikinti(mlz):
    """Yerdeki su birikintisi."""
    p = Parca('birikinti'); k = []
    for i in range(48):
        a = math.tau * i / 48; q = 1 + 0.16 * math.sin(2 * a + 0.6) + 0.11 * math.sin(3 * a + 2) + 0.05 * math.sin(5 * a); k.append((1.5 * q * math.cos(a), 0.86 * q * math.sin(a)))
    p.ekle('su', kalip(k, 0.09, 0.042, 5), T(0, 0, 0.045)); return nesneye(p, mlz)


def hesap(mlz):
    """Hesap makinesi; ekranında 7/24 yazar. Tabanı z = 0."""
    p = Parca('hesap'); w, h, d = 2.5, 3.6, 0.36
    p.ekle('laci', levha(w, h, d, 0.34, 0.12, 5), T(0, 0, h / 2)); y = -d / 2
    p.ekle('koyu', levha(w - 0.44, 0.86, 0.05, 0.13, 0.015, 2), T(0, y - 0.005, h - 0.72)); p.ekle('lcdyuz', yuz(w - 0.58, 0.70, 0.09, 5), T(0, y - 0.033, h - 0.72))
    for i in range(4):
        for j in range(4):
            x, z = -0.78 + 0.52 * i, 0.46 + 0.52 * j
            if i == 3 and j == 0:
                continue
            if i == 3 and j == 1:
                p.ekle('kor', levha(0.42, 0.92, 0.17, 0.12, 0.05, 4), T(x, y - 0.06, z - 0.26)); continue
            p.ekle('gri' if (i == 3 or j == 3) else 'ak', levha(0.42, 0.40, 0.17, 0.12, 0.05, 4), T(x, y - 0.06, z))
    g = nesneye(p, mlz); r = yazi3d(mlz, '7/24', 0.62, 0.02, 'laci', 0.004); r.data.align_x = 'RIGHT'
    r.matrix_world = T(w / 2 - 0.42, y - 0.045, h - 0.94, 90); r.parent = g; return g


def etiket(mlz):
    """Fiyat etiketi: delikli, ipli; yüzünde ₺."""
    p = Parca('etiket'); w, h = 2.5, 1.5; r = 0.16
    dis = yuvarla([(-w / 2, 0), (-w / 2 + 0.62, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2 + 0.62, h / 2)], r, 6) if False else [(-w / 2, 0.0), (-w / 2 + 0.05, -0.14), (-w / 2 + 0.55, -h / 2 + 0.05), (-w / 2 + 0.72, -h / 2), (w / 2 - 0.16, -h / 2), (w / 2 - 0.05, -h / 2 + 0.05), (w / 2, -h / 2 + 0.16), (w / 2, h / 2 - 0.16), (w / 2 - 0.05, h / 2 - 0.05), (w / 2 - 0.16, h / 2), (-w / 2 + 0.72, h / 2), (-w / 2 + 0.55, h / 2 - 0.05), (-w / 2 + 0.05, 0.14)]
    b = kalip(dis, 0.2, 0.06, 4); b.transform(T(rx=ON)); p.ekle('kor', b)
    p.ekle('ak', silindir(0.17, 0.05, 36, 0.012, 1, delik=0.10), T(-w / 2 + 0.40, -0.10, 0, ON)); p.ekle('koyu', silindir(0.1, 0.02, 28, 0.004, 1), T(-w / 2 + 0.40, -0.096, 0, ON))
    p.ekle('ak', supur(yuvarla([(-w / 2 + 0.40, -0.12, 0.0), (-w / 2 + 0.12, -0.36, 0.42), (-w / 2 - 0.42, -0.1, 0.95), (-w / 2 - 0.55, 0.2, 0.55), (-w / 2 + 0.1, 0.24, 0.1), (-w / 2 + 0.40, 0.1, 0.0)], 0.3, 7), 0.035, 10))
    g = nesneye(p, mlz); t = yazi3d(mlz, '₺', 1.15, 0.05, 'ak', 0.012, 'archivo-ext'); t.matrix_world = T(0.36, -0.12, -0.41, 90); t.parent = g; return g


def termostat(mlz, r=1.12):
    """Yuvarlak oda termostatı; tabanı z = 0, küçük bir ayağın üstünde durur."""
    dokulu(mlz, 'termostat', 'termostat', 0.12, 0.55, 0.8); p = Parca('termostat'); y = 0.02
    p.ekle('ak', torna([(0, -0.26), (r * 0.86, -0.26), (r * 0.97, -0.20), (r, -0.08), (r, 0.10), (r * 0.975, 0.20), (r * 0.93, 0.235), (r * 0.90, 0.215), (r * 0.895, 0.17), (0, 0.17)], 112, kapat=False), T(0, y, r + 0.05, ON))
    p.ekle('cam', silindir(r * 0.892, 0.03, 112, 0.008, 2), T(0, y - 0.18, r + 0.05, ON)); p.ekle('termostat', yuz(r * 1.74, r * 1.74, r * 0.8699, 24), T(0, y - 0.1965, r + 0.05))
    p.ekle('ak', levha(r * 1.15, 0.24, 0.66, 0.10, 0.04, 4), T(0, y + 0.04, 0.12))
    return nesneye(p, mlz)


def sutunlar(mlz, boylar=(2.55, 2.08, 1.62, 1.22, 0.86), w=0.56, ara=0.70):
    """Soldan sağa alçalan beş sütun ve üstlerinden inen ok: azalan tüketim. Rakam taşımaz."""
    p = Parca('sutunlar'); x0 = -ara * 2
    for i, (h, renk) in enumerate(zip(boylar, ('kor', 'turuncu', 'sari', 'filiz', 'yesil'))):
        p.ekle(renk, kutu(w, w, h, 0.09, 5), T(x0 + ara * i, 0, h / 2))
    yol = [(x0 - 0.05, 0, boylar[0] + 0.62), (x0 + ara * 1.1, 0, boylar[1] + 0.86), (x0 + ara * 2.4, 0, boylar[2] + 0.70), (x0 + ara * 3.4, 0, boylar[3] + 0.62), (x0 + ara * 4.02, 0, boylar[4] + 0.62)]
    p.ekle('laci', supur(yuvarla(yol, 0.6, 9), 0.085, 18)); a, b = Vector(yol[-2]), Vector(yol[-1]); aci = math.degrees(math.atan2(b.x - a.x, b.z - a.z))
    p.ekle('laci', silindir(0.24, 0.46, 40, 0.03, 3, r2=0.035), T(b.x, 0, b.z, 0, aci) @ T(0, 0, 0.12))
    return nesneye(p, mlz)


def para(mlz, r=0.78):
    """Pirinç renkli para; yüzünde ₺. Tabanı z = 0."""
    p = Parca('para'); p.ekle('pirinc', silindir(r, 0.2, 96, 0.05, 4), T(0, 0, r, ON)); p.ekle('pirinc', silindir(r * 0.9, 0.05, 96, 0.018, 2, delik=r * 0.80), T(0, -0.11, r, ON))
    g = nesneye(p, mlz); t = yazi3d(mlz, '₺', r * 1.55, 0.06, 'laci', 0.012, 'archivo-ext'); t.matrix_world = T(-r * 0.02, -0.13, r - r * 0.545, 90); t.parent = g; return g


def kitap(mlz, w=1.72, h=2.5):
    """Açık duran teknik sözlük: lacivert kapak, kıvrımlı sayfalar, turuncu ayraç. Tabanı z = 0, sırtı x = 0."""
    p = Parca('kitap')
    for yon, ad in ((-1, 'kitap-sol'), (1, 'kitap-sag')):
        dokulu(mlz, ad, ad, 0.55); M = T(0, 0, 0, 0, 0, -yon * 13)
        p.ekle('laci', levha(w + 0.12, h + 0.16, 0.07, 0.06, 0.02, 2), M @ T(yon * (w + 0.12) / 2, 0.05, h / 2 + 0.08))
        egri = [(w * t, -(0.21 * (1 - math.exp(-9 * t)) + 0.045 * math.sin(math.pi * t))) for t in [i / 26 for i in range(27)]]
        p.ekle('sayfa', kalip([(yon * x, y) for x, y in egri] + [(yon * (w + 0.015), 0.0), (0, 0.0)], h, 0), M @ T(0, 0, h / 2 + 0.08))
        bm = bmesh.new(); uv = bm.loops.layers.uv.new('UVMap')
        for (x0, y0), (x1, y1) in zip(egri, egri[1:]):
            k = [(x0, y0, 0), (x1, y1, 0), (x1, y1, h), (x0, y0, h)]; f = bm.faces.new([bm.verts.new((yon * x, y - 0.004, z)) for x, y, z in k]); f.normal_update()
            for lp in f.loops:
                u = abs(lp.vert.co.x) / w; lp[uv].uv = (u if yon > 0 else 1 - u, lp.vert.co.z / h)
            if f.normal.y > 0:
                f.normal_flip()
        p.ekle(ad, bm, M @ T(0, 0, 0.08))
    p.ekle('laci', silindir(0.10, h + 0.16, 24, 0.02, 2), T(0, 0.07, h / 2 + 0.08))
    p.ekle('kor', kutu(0.13, 0.022, h * 0.2, 0.008, 1), T(0.30, -0.275, h * 0.9 + 0.08, 0, 0, -12)); p.ekle('kor', kutu(0.13, 0.30, 0.022, 0.008, 1), T(0.27, -0.14, h + 0.085, 0, 0, -12))
    return nesneye(p, mlz)


def musluk(mlz, k=1.42):
    """Krom batarya ve altında beyaz çanak; akan su mavidir (soğuk). Tabanı z = 0."""
    p = Parca('musluk')
    p.ekle('krom', torna([(0, 0), (0.42, 0), (0.42, 0.05), (0.37, 0.10), (0.30, 0.13), (0.285, 0.20), (0.285, 1.12), (0.25, 1.20), (0.19, 1.24), (0, 1.24)], 72, kapat=False))
    p.ekle('krom', boru([(0, 0, 1.0), (0, 0, 3.35), (-k, 0, 3.35), (-k, 0, 2.30)], 0.165, 0.70, 36, 16))
    p.ekle('krom', silindir(0.205, 0.32, 48, 0.04, 3), T(-k, 0, 2.28)); p.ekle('koyu', silindir(0.15, 0.02, 32, 0.004, 1), T(-k, 0, 2.115))
    p.ekle('krom', silindir(0.20, 0.44, 48, 0.05, 3), T(0.42, 0, 0.78, 0, 90)); p.ekle('krom', boru([(0.50, 0, 0.78), (0.66, 0, 0.98), (1.02, 0, 1.78)], 0.066, 0.2, 24, 8))
    p.ekle('su', silindir(0.105, 0.05, 40, 0.012, 2), T(0, -0.285, 0.80, ON))
    p.ekle('su', torna([(0, 0), (0.16, 0.0), (0.105, 0.10), (0.095, 0.70), (0.115, 1.35), (0.125, 1.46), (0, 1.46)], 36, kapat=False), T(-k, 0, 0.655))
    p.ekle('su', silindir(1.055, 0.03, 96, 0.01, 1), T(-k, 0, 0.64))
    p.ekle('ak', torna([(0, 0), (0.60, 0), (0.70, 0.03), (0.98, 0.28), (1.16, 0.60), (1.205, 0.80), (1.175, 0.835), (1.125, 0.81), (1.06, 0.60), (0.88, 0.34), (0.55, 0.16), (0, 0.13)], 112, kapat=False), T(-k, 0, 0))
    return nesneye(p, mlz)


def kombi_kopya(n, renk=None, mlz=None, ad='k'):
    """Kapağı kapalı kombinin aynı ağları paylaşan kopyası. renk: dış emaye için başka malzeme."""
    out = []
    for k in ('govde', 'kapak', 'baca', 'borular'):
        o = n[k]; c = o.copy(); c.hide_render = False
        if renk:
            c.data = o.data.copy()
            for i, m in enumerate(c.data.materials):
                if m and m.name.split('.')[0] in ('emaye', 'emaye_yan'):
                    c.data.materials[i] = mlz[renk]
        bpy.context.scene.collection.objects.link(c); out.append((c, o.matrix_world.copy()))
    return out


# ------------------------------------------------------------------ sahneler
def zemin(z=ZEMIN, b=40):
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.object
    o.name = 'duvar_golge'; o.scale = (b, b, 1); o.location = (0, 0, z); o.is_shadow_catcher = True; o.visible_glossy = False; o.visible_diffuse = False
    return o


def talep(mlz):
    yerlestir(telefon(mlz, 'sohbet'), 0.05, 0, 0.02, -7, 0, 15, 1.42)
    yerlestir(balon(mlz, 2.0, 1.35, 'yesil', 'telefon', -1, 'b1'), 2.35, 0.2, 2.45, -4, 0, 10, 1.18)
    yerlestir(balon(mlz, 1.75, 1.15, 'ak', 'nokta', 1, 'b2', 'kor'), -2.35, 0.1, 0.8, -4, 0, 20, 1.18)
    return (0, 0, ZEMIN + 2.38), 18.5, -14, 9, 17.2


def randevu(mlz):
    yerlestir(takvim(mlz), -0.75, 0.2, 0, 0, 0, 14, 1.42); yerlestir(saat(mlz), 2.35, -0.55, 0, -8, 0, -12, 1.06)
    return (0.25, 0, ZEMIN + 1.82), 18.5, -8, 12, 16.5


def teshis(mlz):
    yerlestir(multimetre(mlz), -0.95, -0.4, 0.0, -9, 0, 12, 1.1); yerlestir(pano(mlz), 1.55, 1.15, 0, -13, 0, -14, 1.32)
    return (0.55, 0, ZEMIN + 1.85), 18.5, -8, 13, 17.4


# "Ne yapmak istiyorsunuz?" kartları: hepsi aynı bakış açısı ve aynı zemin çizgisiyle
IS_KAMERA = ((0, 0, ZEMIN + 1.92), 18.5, -12, 9, 14.6)


def _kombiler(n, mlz, liste):
    bpy.context.view_layer.update()
    for renk, M in liste:
        for c, m in kombi_kopya(n, renk, mlz):
            c.matrix_world = M @ m


def is_ariza(mlz, n):
    M = T(-0.72, 0.7, ZEMIN + 0.02, 0, 0, 12, 0.445); _kombiler(n, mlz, [(None, M)]); yerlestir(uyari(mlz), 1.42, -0.95, 0.0, -7, 0, -12, 1.10)
    isikli(mlz, 'ekran_kod', (1.0, 0.16, 0.02), 1.6)  # ekranda sıcaklık yerine örnek hata kodu
    p = Parca('kod'); p.ekle('ekran_kapali', kombi.levha(3.3, 0.747, (0, 0, 1024, 232), 0, -1.606, 0.86, bombeli=True, bol=12)); nesneye(p, mlz).matrix_world = M
    t = yazi3d(mlz, 'F.28', 0.66, 0.01, 'ekran_kod', 0.002); t.matrix_world = M @ T(0, -1.63 - kombi.bombe(0), 0.62, 90)
    return IS_KAMERA


def is_bakim(mlz, n):
    yerlestir(canta(mlz), 0.05, 0.35, 0, 0, 0, 14, 1.02)
    anahtar(mlz).matrix_world = T(-1.05, -1.18, ZEMIN + 0.24, 0, 0, -9, 0.86); yerlestir(rozet(mlz, 0.92), 1.72, -1.15, 0, -8, 0, -12, 1.0)
    return IS_KAMERA


def is_petek(mlz, n):
    import sistem
    sistem.malzeme_ekle(mlz)
    r = nesneye(sistem.radyator(), mlz); r.matrix_world = T(-0.35, 0.6, ZEMIN + 0.12, 0, 0, 7, 0.74)
    yerlestir(termometre(mlz), 1.80, -0.95, 0, -7, 0, -10, 0.94); yerlestir(kar(mlz), -1.80, -1.05, 0, -8, 0, 14, 0.92)
    return IS_KAMERA


def is_model(mlz, n):
    _kombiler(n, mlz, [('gumus', T(-1.62, 1.1, ZEMIN + 0.02, 0, 0, 16, 0.355)), ('laci', T(1.62, 1.1, ZEMIN + 0.02, 0, 0, -12, 0.355)), (None, T(0.0, -0.1, ZEMIN + 0.02, 0, 0, 2, 0.435))])
    return IS_KAMERA


def etiketli(mlz, n):
    """Kombinin üzerindeki bilgi etiketi ve onu çeken telefon."""
    M = T(-1.12, 0.85, ZEMIN + 0.02, 0, 0, 14, 0.452); _kombiler(n, mlz, [(None, M)])
    dokulu(mlz, 'bilgi', 'bilgi-etiketi', 0.3, 0, 0.3); x, z, w, h = -0.78, 2.72, 1.72, 1.07; y = -1.60 - kombi.bombe(x)
    p = Parca('bilgi_etiketi'); p.ekle('gumus', levha(w + 0.05, h + 0.05, 0.03, 0.06, 0.008, 1), T(x, y, z)); p.ekle('bilgi', yuz(w, h, 0.05, 4), T(x, y - 0.017, z))
    b = cerceve(yuvarlak_dortgen(w + 0.66, h + 0.66, 0.26, 8), yuvarlak_dortgen(w + 0.42, h + 0.42, 0.18, 8), 0.10, 0.03, 2); b.transform(T(rx=ON)); p.ekle('kor', b, T(x, y - 0.02, z))
    nesneye(p, mlz).matrix_world = M
    yerlestir(telefon(mlz, 'kamera'), 1.26, -1.05, 0.02, -7, 0, -11, 1.12)
    return (-0.02, 0, ZEMIN + 1.96), 18.5, -10, 8, 14.0


def is_basinc(mlz, n):
    for o in manometre(mlz, 1.42):
        o.matrix_world = T(0.25, 0.1, ZEMIN + 2.62, 0, 0, 0, 0.86) @ (Matrix.Rotation(math.radians(-118), 4, 'Y') if o.name.startswith('ibre') else Matrix.Identity(4))
    p = Parca('boru'); z = 0.92
    p.ekle('bakir', boru([(-2.75, 0.1, z), (2.75, 0.1, z)], 0.24, 0.3, 28)); p.ekle('pirinc', silindir(0.36, 0.72, 6, 0.05, 2), T(0.25, 0.1, z, 0, 90)); p.ekle('pirinc', silindir(0.33, 0.42, 32, 0.04, 3), T(0.25, 0.1, z + 0.36))
    for x in (-1.75, 1.85):
        p.ekle('pirinc', silindir(0.33, 0.34, 6, 0.04, 2), T(x, 0.1, z, 0, 90)); p.ekle('pirinc', silindir(0.29, 0.62, 32, 0.03, 2), T(x, 0.1, z, 0, 90))
    nesneye(p, mlz).matrix_world = T(0, 0, ZEMIN + 0.02)
    yerlestir(birikinti(mlz), -1.6, -0.25, 0.01, 0, 0, 6, 0.86); yerlestir(damla(mlz, 0.27), -1.75, -0.12, 0.42, 0, 0, 0, 0.86); yerlestir(damla(mlz, 0.17, 'd2'), -1.42, -0.22, 0.60)
    yerlestir(damla(mlz, 0.40, 'd3'), 1.9, -0.95, 0.56, 0, 0, 0, 1.0)
    return IS_KAMERA


def is_teklif(mlz, n):
    bpy.context.view_layer.update()
    h = hesap(mlz); h.matrix_world = T(-0.95, 0.25, ZEMIN + 0.02, -9, 0, 16, 1.0)
    e = etiket(mlz); e.matrix_world = T(1.30, -0.75, ZEMIN + 1.06, -4, -14, -12, 1.0)
    return IS_KAMERA


def is_kullanim(mlz, n):
    _kombiler(n, mlz, [(None, T(-0.86, 0.7, ZEMIN + 0.02, 0, 0, 12, 0.445))]); yerlestir(termostat(mlz), 1.36, -1.0, 0.0, -7, 0, -13, 1.02)
    return IS_KAMERA


def is_verim(mlz, n):
    yerlestir(sutunlar(mlz), -0.30, 0.35, 0.0, 0, 0, 14, 1.10); yerlestir(para(mlz), 1.72, -1.15, 0.0, -9, 0, -14, 1.0)
    return IS_KAMERA


def is_sozluk(mlz, n):
    yerlestir(kitap(mlz), 0.0, 0.1, 0.03, -15, 0, 6, 1.18)
    return IS_KAMERA


def is_su(mlz, n):
    yerlestir(musluk(mlz), 0.66, 0.30, 0.0, 0, 0, -7, 1.06); yerlestir(kar(mlz), 1.78, -1.05, 0, -8, 0, -13, 0.98)
    return IS_KAMERA


def teslim(mlz, n):
    import sistem
    sistem.malzeme_ekle(mlz); sistem.petek_isisi(mlz)
    for ad, x in n.items():
        x.hide_render = ad in ('tesisat',)
    r = nesneye(sistem.radyator(), mlz); r.name = 'radyator'
    return r


def kayit(mlz):
    yerlestir(telefon(mlz, 'form'), -1.85, -0.35, 0.02, -7, 0, 22, 1.28); yerlestir(takvim(mlz), 0.62, 0.95, 0, 0, 0, 4, 1.18); yerlestir(pano(mlz), 3.0, -0.35, 0, -11, 0, -20, 1.12)
    return (0.5, 0, ZEMIN + 1.95), 19.5, -6, 10, 18.5


def soru(mlz):
    o = yerlestir(balon(mlz, 3.3, 2.5, 'laci', None, -1, 'buyuk'), -0.55, 0.2, 0.25, -4, 0, 12, 1.12)
    s = yazi3d(mlz, '?', 2.35, 0.24, 'kor'); s.matrix_world = T(-0.60, -0.28, ZEMIN + 1.28, 86, 0, 12)
    yerlestir(balon(mlz, 2.0, 1.4, 'yesil', 'onay', 1, 'kucuk'), 2.25, -0.75, 0.05, -4, 0, -12, 1.02)
    return (0.45, 0, ZEMIN + 1.75), 18.5, -8, 9, 16.5


def yansima(yer, hedef, w, h, guc, yan=0, renk=(0.86, 0.93, 1.0)):
    """Yalnız parlak yüzeylerde (cam, boya) görünen ışıklı yüzey: üstten alta sönen yumuşak yansıma."""
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.object; o.name = 'yansima'; o.scale = (w, h, 1); o.location = yer
    o.rotation_euler = ((Vector(hedef) - Vector(yer)).to_track_quat('Z', 'Y') @ Matrix.Rotation(math.radians(yan), 4, 'Z').to_quaternion()).to_euler()
    m = bpy.data.materials.new('yansima'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); c = nt.nodes.new('ShaderNodeOutputMaterial'); k = nt.nodes.new('ShaderNodeTexCoord'); a = nt.nodes.new('ShaderNodeSeparateXYZ'); r = nt.nodes.new('ShaderNodeMapRange')
    r.interpolation_type = 'SMOOTHSTEP'; r.inputs['From Min'].default_value = 0.0; r.inputs['From Max'].default_value = 0.9; r.inputs['To Min'].default_value = 0.0; r.inputs['To Max'].default_value = guc; e.inputs['Color'].default_value = (*renk, 1)
    nt.links.new(k.outputs['UV'], a.inputs[0]); nt.links.new(a.outputs['Y'], r.inputs['Value']); nt.links.new(r.outputs[0], e.inputs['Strength']); nt.links.new(e.outputs[0], c.inputs[0]); o.data.materials.append(m)
    o.visible_camera = o.visible_diffuse = o.visible_shadow = o.visible_transmission = False
    return o


def aracta(mlz):
    a = yerlestir(arac(mlz), -0.62, 0, 0, 0, 0, -14, 1.5); i = yerlestir(igne(mlz), 4.3, 2.6, 0.0, 0, 0, 25, 1.32); i.visible_glossy = False
    cam = a.matrix_world @ Vector((1.55, 0, 1.9)); yansima(cam + Vector((0.44, 0.655, 0.61)).normalized() * 14, cam, 11, 7, 2.4, 24)
    yan = a.matrix_world @ Vector((0.95, -1.0, 1.75)); yansima(yan + Vector((-0.82, -0.56, 0.02)).normalized() * 14, yan, 14, 5, 1.5)
    return (0.9, 0, ZEMIN + 1.78), 24, 27, 10, 14.2


def gece_arac(mlz):
    """Lacivert kapanış panelindeki araç: gece ışığı, farlar açık."""
    a = yerlestir(arac(mlz), 0, 0, 0, 0, 0, -16, 1.5); mlz['arac_led'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 16; mlz['arac_far'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 3.2
    cam = a.matrix_world @ Vector((1.55, 0, 1.9)); yansima(cam + Vector((0.42, 0.675, 0.61)).normalized() * 14, cam, 11, 6, 5.0, 24, (0.40, 0.62, 1.0))
    yan = a.matrix_world @ Vector((0.95, -1.0, 1.75)); yansima(yan + Vector((-0.855, -0.52, 0.02)).normalized() * 14, yan, 14, 5, 2.6, 0, (0.42, 0.64, 1.0))
    yon = (a.matrix_world.to_3x3() @ Vector((1, 0, -0.16))).normalized()
    for s in (-1, 1):  # farların yere düşen ışığı
        i = bpy.data.lights.new('far', 'SPOT'); i.energy = 900; i.color = (1.0, 0.93, 0.82); i.spot_size = math.radians(52); i.spot_blend = 0.9; i.shadow_soft_size = 0.1
        o = bpy.data.objects.new('far', i); o.location = a.matrix_world @ Vector((2.86, s * 0.74, 1.02)); o.rotation_euler = yon.to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o)
    return (0.12, 0, ZEMIN + 1.72), 24, 27, 9, 13.6


ISLER = {'is-ariza': is_ariza, 'is-bakim': is_bakim, 'is-petek': is_petek, 'is-model': is_model, 'is-basinc': is_basinc, 'is-teklif': is_teklif,
         'is-kullanim': is_kullanim, 'is-verim': is_verim, 'is-sozluk': is_sozluk, 'is-su': is_su}
SAHNE = {  # ad: (kurucu, en, boy)
    **{a: (None, 800, 600) for a in ISLER},
    'adim-talep': (talep, 960, 680), 'adim-randevu': (randevu, 960, 680), 'adim-teshis': (teshis, 960, 680), 'adim-teslim': (None, 960, 680), 'uc-kayit': (kayit, 1100, 720), 'uc-soru': (soru, 960, 640),
    'uc-arac': (aracta, 1200, 640), 'gece-arac': (gece_arac, 1400, 766), 'uc-multimetre': (None, 1000, 960), 'uc-manometre': (None, 1000, 1180), 'uc-ibre': (None, 1000, 1000), 'uc-canta': (None, 1000, 760),
    'uc-ekran': (None, 1200, 880), 'uc-igne': (None, 600, 900), 'uc-etiket': (None, 1100, 820),
}


def main():
    D['k'], ad = sys.argv[1], sys.argv[2]
    ornek = int(sys.argv[3]) if len(sys.argv) > 3 else 128; olcek = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    t = time.time(); mlz = {}
    n = kombi.kur(D['k'], True, mlz); malzeme_ekle(mlz)
    if ad != 'adim-teslim':
        for x in n.values():
            x.hide_render = True
    kur, en, boy = SAHNE[ad]; o = lambda v: int(round(v * olcek))  # noqa: E731
    golge = True
    if kur:
        g = kur(mlz)
    elif ad in ISLER or ad == 'uc-etiket':
        g = etiketli(mlz, n) if ad == 'uc-etiket' else ISLER[ad](mlz, n)
    elif ad == 'adim-teslim':
        r = teslim(mlz, n)
        bpy.context.view_layer.update()  # düğüm yerleri dünya matrisine işlensin
        for x in list(n.values()):
            x.matrix_world = T(-1.75, 0.6, ZEMIN + 0.02, 0, 0, 10, 0.60) @ x.matrix_world
        r.matrix_world = T(0.75, 1.0, ZEMIN + 0.12, 0, 0, 4, 0.62)
        yerlestir(rozet(mlz, 1.0), 1.35, -1.35, 0.02, -8, 0, -10, 1.08)
        g = (0.35, 0, ZEMIN + 2.35), 18.5, -14, 9, 19.5
    elif ad == 'uc-multimetre':
        yerlestir(multimetre(mlz), -0.6, 0, 0, -8, 0, 14, 1.3); g = (1.42, 0, ZEMIN + 2.12), 23.5, -8, 11, 17.4
    elif ad in ('uc-manometre', 'uc-ibre'):
        golge = False
        ob = manometre(mlz, 2.0, False) if ad == 'uc-manometre' else [ibre_kur(mlz, 2.0)]
        for x in ob:
            x.location.z = 3.6
        # ibre kare karede, kadran 1,18 kat uzun karede: ikisinin ölçeği ve üst hizası aynıdır (sayfada ibre üst üste konur)
        g = ((0, 0, 3.6), 30, 0, 0, 10.2) if ad == 'uc-ibre' else ((0, 0, 3.118), 30, 0, 0, 12.024)
    elif ad == 'uc-canta':
        yerlestir(canta(mlz), 0, 0, 0, 0, 0, 24, 1.18); g = (0, 0, ZEMIN + 1.5), 19, 0, 13, 15
    elif ad == 'uc-ekran':  # sayfadaki yazı aynı açıyla yatırılır: yatay -16, dikey 7 derece (ana.css .ekran__yuz)
        golge = False; o2 = ekran(mlz); o2.location.z = 3.6; g = (0, 0.1, 3.6), 60, -16, 7, 5.35
    elif ad == 'uc-igne':
        golge = False; yerlestir(igne(mlz), 0, 0, 0, 0, 0, -8, 1.4); g = (0, 0, ZEMIN + 1.88), 30, 0, 10, 7.8
    if golge:
        zemin()
    studyo.gece_dis() if ad.startswith('gece-') else studyo.studyo()
    studyo.kamera(*g, o(en), o(boy))
    yol = os.path.join(D['k'], f'poster-{ad}.png')
    studyo.ciz(yol, ornek, esik=0.012)
    if golge:
        studyo.maske(os.path.join(D['k'], f'maske-{ad}.png'))
    print(f'{ad}: {time.time() - t:.0f} sn')


if __name__ == '__main__':
    main()
