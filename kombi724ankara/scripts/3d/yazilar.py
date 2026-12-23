# Blog yazılarının 3D kapak nesneleri: ev, dedektör, dükkân, dış ünite, apartman, güneş, kalkan, belgeler, rulo, oyuncak halkalar, gözlük, sayaç, havlupan.
#   python yazilar.py <doku-klasoru> <ad> [ornek] [olcek]     ad: SAHNELER sözlüğündeki anahtarlar
# Araçlar, ışık, zemin ve kamera esyalar.py ile ortaktır; hepsi aynı beyaz stüdyoda durur. Yazı konusu → görsel eşlemesi: src/templates/yazi-gorseli.mjs
import math
import os
import sys

import bpy  # bmesh ve mathutils bpy ile gelir: önce yüklenir
import bmesh
from mathutils import Matrix

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import esyalar  # noqa: E402
from esyalar import IS_KAMERA, ON, ZEMIN, _kombiler, anahtar, dokulu, isikli, kar, levha, onay_bicimi, rozet, saat, termometre, termostat, yazi3d, yerlestir, yuz  # noqa: E402
from geometri import Parca, T, boru, cerceve, kalip, kutu, nesneye, silindir, supur, torna, yuvarlak_dortgen, yuvarla  # noqa: E402


# ------------------------------------------------------------------ yardımcılar
def on(bm):
    """xy düzleminde çekilmiş kalıbı izleyiciye çevirir (y yukarı olur)."""
    bm.transform(T(rx=ON)); return bm


def ok(p, m, yol, r=0.085, bas=0.24):
    """xz düzleminde kıvrımlı ok: gövde ve koni uç."""
    p.ekle(m, supur(yuvarla(yol, 0.5, 9), r, 18)); (ax, _, az), (bx, by, bz) = yol[-2], yol[-1]
    p.ekle(m, silindir(bas, bas * 1.9, 40, 0.03, 3, r2=0.035), T(bx, by, bz, 0, math.degrees(math.atan2(bx - ax, bz - az))) @ T(0, 0, bas * 0.5))


def halka(R, r, seg=72, n=20):
    """z ekseni çevresinde simit."""
    return torna([(R + r * math.cos(math.tau * i / n), r * math.sin(math.tau * i / n)) for i in range(n + 1)], seg, kapat=False)


def kure(r, n=20, seg=56):
    return torna([(0, -r)] + [(r * math.cos(math.radians(a)), r * math.sin(math.radians(a))) for a in [-90 + 180 * i / n for i in range(1, n)]] + [(0, r)], seg, kapat=False)


def pencere_malzemesi(mlz):
    if 'pencere' not in mlz:
        isikli(mlz, 'pencere', (1.0, 0.56, 0.20), 1.25)


def pencere(p, x, y, z, w, h, bolme=True):
    p.ekle('laci', kutu(w + 0.12, 0.07, h + 0.12, 0.02, 2), T(x, y, z)); p.ekle('pencere', kutu(w, 0.05, h, 0.01, 1), T(x, y - 0.03, z))
    if bolme:
        p.ekle('laci', kutu(0.032, 0.03, h, 0.005, 1), T(x, y - 0.06, z)); p.ekle('laci', kutu(w, 0.03, 0.032, 0.005, 1), T(x, y - 0.06, z))


# ------------------------------------------------------------------ nesneler (tabanı z = 0, önü −y)
def ev(mlz, karli=True, w=2.2, d=1.8, h=1.55):
    """Beşik çatılı ev: ak duvar, lacivert çatı, ışıklı pencereler, turuncu kapı."""
    pencere_malzemesi(mlz); p = Parca('ev'); t = w / 2; tepe = h + t * 0.92; y = -d / 2
    p.ekle('ak', on(kalip([(-t, 0), (t, 0), (t, h), (0, tepe), (-t, h)], d, 0.02, 2)))
    aci = math.degrees(math.atan2(tepe - h, t)); L = math.hypot(t, tepe - h)
    for s in (-1, 1):
        M = T(0, 0, tepe, 0, s * aci)
        p.ekle('laci', kutu(L + 0.36, d + 0.44, 0.14, 0.04, 3), M @ T(s * ((L + 0.36) / 2 - 0.05), 0, 0.07))
        if karli:
            p.ekle('ak', kutu(L + 0.10, d + 0.30, 0.18, 0.085, 5), M @ T(s * ((L + 0.10) / 2 - 0.05), 0, 0.21))
    for x in (-0.66, 0.66):
        pencere(p, x, y, 0.94, 0.42, 0.54)
    p.ekle('laci', kutu(0.56, 0.08, 1.06, 0.02, 2), T(0, y, 0.53)); p.ekle('kor', kutu(0.44, 0.09, 0.98, 0.02, 2), T(0, y - 0.02, 0.50)); p.ekle('pirinc', silindir(0.035, 0.06, 20, 0.01, 2), T(0.14, y - 0.08, 0.48, ON))
    p.ekle('laci', silindir(0.23, 0.07, 48, 0.015, 2), T(0, y, h + 0.38, ON)); p.ekle('pencere', silindir(0.165, 0.05, 48, 0.01, 1), T(0, y - 0.03, h + 0.38, ON))
    p.ekle('ak', kutu(0.32, 0.32, 1.0, 0.02, 2), T(0.60, 0.25, tepe - 0.12)); p.ekle('laci', kutu(0.42, 0.42, 0.10, 0.03, 2), T(0.60, 0.25, tepe + 0.40))
    if karli:
        p.ekle('ak', kutu(0.40, 0.40, 0.12, 0.05, 4), T(0.60, 0.25, tepe + 0.50))
    p.ekle('gri', kutu(w + 0.24, d + 0.24, 0.07, 0.025, 2), T(0, 0, 0.035))
    return nesneye(p, mlz)


def dedektor(mlz, r=1.12):
    """Karbonmonoksit dedektörü: beyaz kubbe gövde, ses deliği halkası, ekran, üç ışık ve deneme düğmesi."""
    isikli(mlz, 'co_yazi', (1.0, 0.20, 0.03), 1.7); isikli(mlz, 'isik_yesil', (0.05, 0.85, 0.25), 1.2)
    p = Parca('dedektor'); z = r + 0.03; M = T(0, 0, z, ON)
    p.ekle('ak', torna([(0, -0.24), (r * 0.90, -0.24), (r * 0.985, -0.17), (r, -0.05), (r * 0.985, 0.08), (r * 0.93, 0.17), (r * 0.80, 0.235), (r * 0.60, 0.27), (0, 0.28)], 112, kapat=False), M)
    p.ekle('laci', halka(r * 0.985, 0.022, 112, 12), M @ T(0, 0, -0.10))
    for i in range(44):
        a = math.tau * i / 44; p.ekle('koyu', silindir(0.026, 0.03, 14, 0.006, 1), T(0.80 * r * math.cos(a), -0.232, z + 0.80 * r * math.sin(a), ON))
    p.ekle('koyu', levha(1.06, 0.58, 0.06, 0.13, 0.02, 2), T(0, -0.285, z + 0.20))
    for i, m in enumerate(('isik_yesil', 'sari', 'gri')):
        p.ekle(m, silindir(0.045, 0.04, 24, 0.012, 2), T(-0.24 + 0.24 * i, -0.285, z - 0.24, ON))
    p.ekle('gri', silindir(0.15, 0.06, 40, 0.02, 3), T(0, -0.28, z - 0.52, ON))
    p.ekle('ak', levha(r * 1.1, 0.22, 0.60, 0.09, 0.04, 4), T(0, 0.05, 0.11))
    g = nesneye(p, mlz); t = yazi3d(mlz, 'CO', 0.46, 0.012, 'co_yazi', 0.002, 'archivo-latin'); t.matrix_world = T(0, -0.322, z + 0.04, 90); t.parent = g; return g


def ev_anahtari(mlz):
    """Pirinç ev anahtarı ve turuncu ev biçimli anahtarlık. Tabanı z = 0."""
    p = Parca('ev_anahtari'); z = 2.05
    p.ekle('pirinc', silindir(0.50, 0.15, 72, 0.045, 3, delik=0.24), T(0, 0, z, ON)); p.ekle('pirinc', kutu(0.17, 0.13, 1.72, 0.05, 3), T(0, 0, 0.88)); p.ekle('pirinc', kutu(0.30, 0.17, 0.14, 0.04, 2), T(0, 0, 1.50))
    for zz, b in ((0.12, 0.34), (0.38, 0.24), (0.62, 0.32)):
        p.ekle('pirinc', kutu(b, 0.11, 0.17, 0.025, 2), T(b / 2 + 0.04, 0, zz))
    p.ekle('krom', halka(0.27, 0.035, 48, 12), T(-0.42, 0, z - 0.02, 60, 0, 0))
    k = [(-0.40, 0), (0.40, 0), (0.40, 0.50), (0, 0.90), (-0.40, 0.50)]; p.ekle('kor', on(kalip(k, 0.13, 0.045, 3)), T(-0.70, -0.02, 0.86, 0, 8)); p.ekle('ak', on(kalip([(x * 0.34, q * 0.34 + 0.20) for x, q in k], 0.03, 0.006, 1)), T(-0.70, -0.095, 0.86, 0, 8))
    return nesneye(p, mlz)


def dukkan(mlz):
    """Çizgili tenteli küçük dükkân."""
    pencere_malzemesi(mlz); p = Parca('dukkan'); w, d, h = 2.8, 1.5, 2.35; y = -d / 2
    p.ekle('ak', kutu(w, d, h, 0.03, 2), T(0, 0, h / 2)); p.ekle('laci', kutu(w + 0.05, d + 0.05, 0.36, 0.02, 2), T(0, 0, 0.18)); p.ekle('laci', kutu(w + 0.16, d + 0.16, 0.12, 0.03, 2), T(0, 0, h + 0.02))
    pencere(p, -0.55, y - 0.02, 1.0, 1.20, 0.92, False)
    p.ekle('laci', kutu(0.80, 0.10, 1.56, 0.02, 2), T(0.82, y - 0.01, 0.78)); p.ekle('pencere', kutu(0.60, 0.06, 1.18, 0.01, 1), T(0.82, y - 0.05, 0.88)); p.ekle('krom', silindir(0.025, 0.42, 16, 0.01, 2), T(0.58, y - 0.12, 0.86))
    n = 9; s = (w + 0.10) / n; M = T(0, y, 2.02, 26)
    for i in range(n):
        m = 'kor' if i % 2 == 0 else 'ak'; x = -(w + 0.10) / 2 + s * (i + 0.5)
        p.ekle(m, kutu(s, 0.86, 0.06, 0.012, 1), M @ T(x, -0.43, 0)); u = (M @ T(x, -0.86, 0)).to_translation(); p.ekle(m, silindir(s / 2, 0.055, 28, 0.012, 1), T(x, u.y, u.z - 0.01, ON))
    p.ekle('laci', kutu(1.75, 0.12, 0.46, 0.03, 2), T(0, y - 0.02, h + 0.30))
    p.ekle('ak', levha(0.52, 0.26, 0.03, 0.05, 0.006, 1), T(0.82, y - 0.10, 1.10))
    g = nesneye(p, mlz)
    for metin, boy, x, yy, z, renk in (('DÜKKÂN', 0.27, 0, y - 0.085, h + 0.205, 'ak'), ('AÇIK', 0.15, 0.82, y - 0.12, 1.048, 'kor')):
        t = yazi3d(mlz, metin, boy, 0.012, renk, 0.002); t.matrix_world = T(x, yy, z, 90); t.parent = g
    return g


def dis_unite(mlz):
    """Isı pompası dış ünitesi: fan, tel kafes, yan panjur, bakır hat."""
    p = Parca('dis_unite'); w, d, h = 2.7, 0.95, 1.95; y = -d / 2; c = (-0.42, 0.16 + h / 2)
    p.ekle('ak', kutu(w, d, h, 0.08, 5), T(0, 0, 0.16 + h / 2))
    for x in (-0.95, 0.95):
        p.ekle('koyu', kutu(0.26, d + 0.12, 0.16, 0.03, 2), T(x, 0, 0.08))
    p.ekle('ekran_kapali', silindir(0.80, 0.03, 96, 0.008, 1), T(c[0], y - 0.002, c[1], ON)); p.ekle('laci', halka(0.80, 0.045, 96, 14), T(c[0], y - 0.01, c[1], ON))
    for i in range(5):
        k = [(0.10, -0.10), (0.34, -0.24), (0.66, -0.16), (0.71, 0.08), (0.50, 0.17), (0.20, 0.10)]
        p.ekle('gri', on(kalip(k, 0.03, 0.01, 2)), T(c[0], y - 0.045, c[1], 0, 72 * i))
    p.ekle('gri', silindir(0.18, 0.09, 40, 0.03, 3), T(c[0], y - 0.06, c[1], ON))
    for r in (0.30, 0.44, 0.58, 0.70):
        p.ekle('ak', halka(r, 0.012, 80, 8), T(c[0], y - 0.115, c[1], ON))
    for i in range(12):
        a = 30 * i; p.ekle('ak', silindir(0.011, 0.56, 8, 0.002, 1), T(c[0], y - 0.112, c[1], 0, a) @ T(0, 0, 0.48))
    for i in range(9):
        p.ekle('koyu', kutu(0.66, 0.03, 0.05, 0.015, 2), T(0.90, y - 0.002, 0.62 + 0.135 * i))
    p.ekle('kor', kutu(0.40, 0.03, 0.05, 0.015, 2), T(0.90, y - 0.004, 0.40))
    for i, z in enumerate((0.50, 0.72)):
        p.ekle('bakir', boru([(w / 2 - 0.05, 0.12, z), (w / 2 + 0.34 + 0.12 * i, 0.12, z), (w / 2 + 0.34 + 0.12 * i, 0.12, 0.05)], 0.055, 0.14, 20, 6))
    return nesneye(p, mlz)


def apartman(mlz):
    """Beş katlı apartman ve dışından yükselen turuncu ortak ısıtma hattı."""
    pencere_malzemesi(mlz); p = Parca('apartman'); w, d, kat, n = 1.95, 1.5, 0.62, 5; h = 0.42 + kat * n; y = -d / 2
    p.ekle('ak', kutu(w, d, h, 0.03, 2), T(0, 0, h / 2)); p.ekle('laci', kutu(w + 0.05, d + 0.05, 0.42, 0.02, 2), T(0, 0, 0.21)); p.ekle('laci', kutu(w + 0.16, d + 0.16, 0.14, 0.03, 2), T(0, 0, h + 0.03))
    sonuk = {(0, 1), (2, 0), (1, 3), (2, 4), (0, 4)}
    for j in range(n):
        z = 0.42 + kat * (j + 0.52)
        if j:
            p.ekle('gri', kutu(w + 0.03, d + 0.03, 0.03, 0.008, 1), T(0, 0, 0.42 + kat * j))
        for i in range(3):
            x = -0.60 + 0.60 * i; p.ekle('laci', kutu(0.42, 0.05, 0.42, 0.015, 2), T(x, y, z)); p.ekle('laci_metal' if (i, j) in sonuk else 'pencere', kutu(0.33, 0.04, 0.33, 0.01, 1), T(x, y - 0.025, z))
        for yy in (-0.34, 0.34):
            for s in (-1, 1):
                p.ekle('laci', kutu(0.05, 0.40, 0.42, 0.015, 2), T(s * w / 2, yy, z)); p.ekle('pencere' if (j + (yy > 0)) % 2 else 'laci_metal', kutu(0.04, 0.31, 0.33, 0.01, 1), T(s * (w / 2 + 0.02), yy, z))
        p.ekle('kor', silindir(0.035, 0.20, 16, 0.006, 1), T(-w / 2 - 0.10, y + 0.10, z - 0.25, 0, 90))
    p.ekle('kor', silindir(0.05, h - 0.35, 24, 0.015, 2), T(-w / 2 - 0.19, y + 0.10, (h - 0.35) / 2 + 0.02))
    p.ekle('kor', kutu(0.44, 0.09, 0.40, 0.02, 2), T(0, y - 0.03, 0.20))
    for x, hh in ((-0.5, 0.42), (-0.2, 0.30), (0.5, 0.36)):
        p.ekle('gri', kutu(0.17, 0.17, hh, 0.02, 2), T(x, 0.2, h + 0.08 + hh / 2)); p.ekle('laci', kutu(0.23, 0.23, 0.05, 0.015, 2), T(x, 0.2, h + 0.08 + hh))
    return nesneye(p, mlz)


def gunes(mlz, r=0.60):
    """Güneş: sarı küre ve on iki ışın. Tabanı z = 0."""
    p = Parca('gunes'); z = r * 2.02; p.ekle('sari', kure(r), T(0, 0, z))
    for i in range(12):
        uz = r * (0.62 if i % 2 == 0 else 0.42); p.ekle('sari' if i % 2 == 0 else 'turuncu', silindir(r * 0.115, uz, 28, r * 0.11, 6), T(0, 0, z, 0, 30 * i) @ T(0, 0, r * 1.26 + uz / 2))
    return nesneye(p, mlz)


def kalkan(mlz, w=0.98, h=2.35):
    """Lacivert kalkan ve onay işareti. Tabanı z = 0."""
    def yol(k):
        a = [(0, h * 0.5 + (h * 0.5) * k)]; q = [(0.55, 0.965), (1.0, 0.90), (1.0, 0.62), (0.965, 0.42), (0.80, 0.235), (0.52, 0.10), (0.24, 0.025), (0, 0)]
        sag = [(x * w * k, h * 0.5 + (t - 0.5) * h * k) for x, t in q]; sol = [(-x, t) for x, t in sag[-2::-1]]
        return (a + sag + sol)[::-1]
    p = Parca('kalkan'); p.ekle('laci', on(kalip(yol(1), 0.36, 0.10, 4))); p.ekle('ak', on(cerceve(yol(0.90), yol(0.83), 0.03, 0.008, 1)), T(0, -0.18, 0)); p.ekle('ak', on(onay_bicimi(1.12, 0.15, 0.21)), T(0, -0.21, h * 0.55))
    return nesneye(p, mlz)


def belge(mlz, doku, w=1.80, h=2.50, ad=None):
    """Ayakta duran kalın kâğıt; önü dokulu."""
    dokulu(mlz, doku, doku, 0.5); p = Parca(ad or doku); p.ekle('ak', levha(w, h, 0.055, 0.07, 0.014, 2), T(0, 0, h / 2)); p.ekle(doku, yuz(w - 0.05, h - 0.05, 0.05, 4), T(0, -0.0295, h / 2)); return nesneye(p, mlz)


def rulo(mlz):
    """Boya rulosu: turuncu rulo, krom tel, lacivert sap. Tabanı z = 0."""
    p = Parca('rulo'); p.ekle('kor', silindir(0.30, 1.42, 56, 0.07, 4), T(-0.16, 0, 2.42, 0, 90)); p.ekle('koyu', silindir(0.21, 1.46, 40, 0.02, 2), T(-0.16, 0, 2.42, 0, 90))
    p.ekle('krom', boru([(0.50, 0, 2.42), (0.82, 0, 2.42), (0.82, 0, 1.72), (0, 0, 1.58), (0, 0, 1.0)], 0.05, 0.16, 18, 7))
    p.ekle('laci', torna([(0, 0), (0.13, 0.0), (0.20, 0.06), (0.21, 0.30), (0.165, 0.62), (0.175, 0.98), (0.13, 1.12), (0, 1.14)], 48, kapat=False)); p.ekle('kor', halka(0.178, 0.03, 48, 12), T(0, 0, 0.92))
    return nesneye(p, mlz)


def halkalar(mlz):
    """Bebek oyuncağı: çubuğa dizili renkli halkalar. Tabanı z = 0."""
    p = Parca('halkalar'); p.ekle('ak', silindir(0.80, 0.20, 72, 0.08, 4), T(0, 0, 0.10)); p.ekle('ak', silindir(0.13, 1.95, 32, 0.05, 3), T(0, 0, 1.10)); z = 0.20
    for R, m in ((0.56, 'su'), (0.50, 'yesil'), (0.44, 'sari'), (0.38, 'turuncu')):
        r = 0.205; p.ekle(m, halka(R, r, 72, 24), T(0, 0, z + r)); z += 2 * r - 0.03
    p.ekle('kor', kure(0.30), T(0, 0, z + 0.24)); return nesneye(p, mlz)


def gozluk(mlz):
    """Yakın gözlüğü: lacivert çerçeve, saydam cam. Tabanı z = 0."""
    m = bpy.data.materials.new('mercek'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; mlz['mercek'] = m
    for k, v in (('Base Color', (0.55, 0.74, 0.95, 1)), ('Roughness', 0.03), ('Alpha', 0.16), ('Coat Weight', 1.0), ('Coat Roughness', 0.02)):
        b.inputs[k].default_value = v
    p = Parca('gozluk'); r = 0.50; z = r + 0.07
    for s in (-1, 1):
        p.ekle('laci', halka(r, 0.065, 72, 16), T(s * 0.66, 0, z, ON)); p.ekle('mercek', silindir(r - 0.03, 0.03, 72, 0.008, 1), T(s * 0.66, 0, z, ON))
        p.ekle('laci', boru([(s * 1.14, 0, z + 0.16), (s * 1.26, 0.05, z + 0.17), (s * 1.24, 1.35, z + 0.12), (s * 1.18, 1.78, 0.08)], 0.05, 0.16, 18, 7)); p.ekle('pirinc', kutu(0.10, 0.10, 0.09, 0.02, 2), T(s * 1.17, 0.0, z + 0.16))
    p.ekle('laci', boru([(-0.20, 0, z + 0.12), (-0.09, -0.02, z + 0.24), (0.09, -0.02, z + 0.24), (0.20, 0, z + 0.12)], 0.052, 0.12, 18, 7))
    return nesneye(p, mlz)


def sayac(mlz):
    """Doğal gaz sayacı: gri gövde, rakam penceresi, sarı gaz boruları. Tabanı z = 0."""
    dokulu(mlz, 'sayac', 'sayac', 0.35, 0, 0.3); p = Parca('sayac'); w, h, d, z0 = 2.30, 2.05, 1.05, 0.22; y = -d / 2
    p.ekle('gumus', levha(w, h, d, 0.34, 0.12, 5), T(0, 0, z0 + h / 2)); p.ekle('gri', levha(w + 0.05, 0.10, d * 0.96, 0.04, 0.02, 2), T(0, 0, z0 + h * 0.70))
    p.ekle('ak', levha(1.72, 0.98, 0.06, 0.10, 0.02, 2), T(0, y - 0.01, z0 + h * 0.42)); p.ekle('sayac', yuz(1.62, 0.88, 0.07, 5), T(0, y - 0.043, z0 + h * 0.42))
    for s in (-1, 1):
        x = s * 0.68; p.ekle('pirinc', silindir(0.23, 0.26, 6, 0.03, 2), T(x, 0, z0 + h + 0.12)); p.ekle('sari', boru([(x, 0, z0 + h + 0.2), (x, 0, 3.10), (s * 1.75, 0, 3.10)], 0.145, 0.30, 28, 9)); p.ekle('pirinc', silindir(0.20, 0.22, 32, 0.03, 2), T(s * 1.75, 0, 3.10, 0, 90))
    p.ekle('gri', kutu(w * 0.7, d * 0.7, z0 + 0.1, 0.04, 2), T(0, 0.05, (z0 + 0.1) / 2)); return nesneye(p, mlz)


def havlupan(mlz):
    """Krom havlupan ve üstünde turuncu havlu. Tabanı z = 0."""
    p = Parca('havlupan'); h = 3.45
    for s in (-1, 1):
        p.ekle('krom', silindir(0.085, h, 32, 0.03, 3), T(s * 0.72, 0, h / 2 + 0.06)); p.ekle('krom', silindir(0.12, 0.10, 32, 0.02, 2), T(s * 0.72, 0, 0.05))
    for z in [0.42, 0.62, 0.82, 1.02, 1.46, 1.66, 1.86, 2.06, 2.50, 2.70, 2.90, 3.10, 3.30]:
        p.ekle('krom', silindir(0.052, 1.44, 24, 0.01, 2), T(0, -0.02, z, 0, 90))
    k = [(-0.085, -1.02), (-0.085, 0.0), (-0.06, 0.07), (0, 0.10), (0.06, 0.07), (0.085, 0.0), (0.085, -0.72), (0.03, -0.72), (0.03, -0.01), (0, 0.035), (-0.03, -0.01), (-0.03, -1.02)]
    bm = kalip([(a, b) for a, b in k][::-1], 0.98, 0.02, 2); bm.transform(Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))); p.ekle('kor', bm, T(0, -0.02, 2.13)); p.ekle('ak', kutu(0.985, 0.075, 0.07, 0.012, 1), T(0, -0.085, 1.24))
    return nesneye(p, mlz)


# ------------------------------------------------------------------ sahneler
def radyator(mlz, x, y, rz, s):
    import sistem
    sistem.malzeme_ekle(mlz); r = nesneye(sistem.radyator(), mlz); r.matrix_world = T(x, y, ZEMIN + 0.16 * s, 0, 0, rz, s); return r


def kombi_koy(n, mlz, x=-0.86, y=0.7, rz=12, s=0.445):
    _kombiler(n, mlz, [(None, T(x, y, ZEMIN + 0.02, 0, 0, rz, s))])


def yazi_ev(mlz, n):
    yerlestir(ev(mlz), -0.62, 0.45, 0, 0, 0, 17, 1.20); yerlestir(termometre(mlz, 0.12), 1.82, -0.95, 0, -7, 0, -10, 0.94)


def yazi_kayip(mlz, n):
    M = T(0, 0.2, ZEMIN, 0, 0, 17, 1.18); ev(mlz, False).matrix_world = M; p = Parca('isi')
    for x, z, yon in ((-0.95, 2.52, -1), (0.42, 3.02, 1)):
        ok(p, 'kor', [(x, -0.3, z), (x - 0.20, -0.3, z + 0.28), (x + 0.10, -0.3, z + 0.62), (x + 0.02 * yon, -0.3, z + 0.92)], 0.07, 0.19)
    ok(p, 'kor', [(1.42, -0.35, 1.02), (1.72, -0.35, 1.24), (2.02, -0.35, 0.94), (2.34, -0.35, 1.06)], 0.07, 0.19); ok(p, 'kor', [(-1.42, -0.9, 0.62), (-1.72, -0.9, 0.84), (-2.02, -0.9, 0.54), (-2.34, -0.9, 0.66)], 0.07, 0.19)
    nesneye(p, mlz).matrix_world = T(0, 0, ZEMIN)


def yazi_co(mlz, n):
    kombi_koy(n, mlz); yerlestir(dedektor(mlz), 1.36, -1.0, 0, -7, 0, -13, 1.02)


def yazi_tasinma(mlz, n):
    yerlestir(ev(mlz, False), -0.62, 0.45, 0, 0, 0, 17, 1.20); yerlestir(ev_anahtari(mlz), 1.82, -1.05, 0, -7, 10, -12, 1.02)


def yazi_dukkan(mlz, n):
    yerlestir(dukkan(mlz), -0.62, 0.45, 0, 0, 0, 15, 1.16); yerlestir(saat(mlz, 1.25, 18, 0), 1.90, -1.0, 0, -8, 0, -13, 0.74)


def yazi_pompa(mlz, n):
    kombi_koy(n, mlz, -1.38, 0.75, 13, 0.43); yerlestir(dis_unite(mlz), 1.02, -0.75, 0, 0, 0, -14, 0.92)


def yazi_apartman(mlz, n):
    yerlestir(apartman(mlz), 1.36, 0.35, 0, 0, 0, -15, 1.0); kombi_koy(n, mlz, -1.32, 0.15, 12, 0.41)


def yazi_yaz(mlz, n):
    kombi_koy(n, mlz); yerlestir(gunes(mlz), 1.52, -0.95, 0, -6, 0, -12, 1.0)


def yazi_garanti(mlz, n):
    kombi_koy(n, mlz); yerlestir(kalkan(mlz), 1.42, -0.95, 0, -7, 0, -13, 1.0)


def yazi_belge(mlz, n):
    for doku, x, y, ry, rz in (('belge-garanti', 1.35, 0.55, 7, -9), ('belge-fatura', -1.35, 0.30, -7, 10), ('belge-servis', 0.0, -0.45, 0, 1)):
        yerlestir(belge(mlz, doku), x, y, 0.02 if not ry else 0.13, -9, ry, rz, 1.18)


def yazi_tadilat(mlz, n):
    radyator(mlz, -0.35, 0.6, 7, 0.74); yerlestir(rulo(mlz), 1.72, -0.9, 0, -6, 6, -14, 1.0)
    p = Parca('hat'); p.ekle('bakir', boru([(-2.45, 0, 0.17), (-0.15, 0, 0.17)], 0.13, 0.2, 28)); p.ekle('pirinc', silindir(0.19, 0.26, 6, 0.03, 2), T(-2.35, 0, 0.17, 0, 90)); p.ekle('pirinc', silindir(0.19, 0.26, 6, 0.03, 2), T(-0.25, 0, 0.17, 0, 90)); nesneye(p, mlz).matrix_world = T(0.1, -1.15, ZEMIN + 0.02, 0, 0, -8)


def yazi_bebek(mlz, n):
    radyator(mlz, -0.45, 0.6, 7, 0.74); yerlestir(halkalar(mlz), 1.55, -0.95, 0, 0, 0, 0, 1.10)


def yazi_yasli(mlz, n):
    yerlestir(termostat(mlz), -0.62, 0.35, 0, -7, 0, 12, 1.42); yerlestir(gozluk(mlz), 1.28, -1.25, 0, 0, 0, -24, 0.98)


def yazi_hata(mlz, n):
    kombi_koy(n, mlz); r = 0.98; p = Parca('carpi'); p.ekle('kor', silindir(r, 0.32, 80, 0.10, 5), T(0, 0, r, ON)); p.ekle('ak', silindir(r * 0.86, 0.02, 80, 0.008, 1, delik=r * 0.80), T(0, -0.162, r, ON))
    u, k = 0.53, 0.125; arti = [(u, -k), (u, k), (k, k), (k, u), (-k, u), (-k, k), (-u, k), (-u, -k), (-k, -k), (-k, -u), (k, -u), (k, -k)]
    p.ekle('ak', on(kalip(arti, 0.15, 0.045, 3)), T(0, -0.21, r, 0, 45))
    yerlestir(nesneye(p, mlz), 1.40, -0.98, 0, -7, 0, -13, 1.0)


def yazi_sayac(mlz, n):
    yerlestir(sayac(mlz), -0.78, 0.40, 0, 0, 0, 14, 1.08); yerlestir(belge(mlz, 'belge-gaz', 1.80, 2.40), 1.62, -0.85, 0.02, -9, 0, -13, 0.98)


def yazi_petek(mlz, n):
    radyator(mlz, -0.62, 0.45, 8, 0.60); yerlestir(havlupan(mlz), 1.78, -0.45, 0, 0, 0, -14, 1.06)


SAHNELER = {f'yazi-{k[5:]}': v for k, v in list(globals().items()) if k.startswith('yazi_')}


def kur(f):
    return lambda mlz, n: f(mlz, n) or IS_KAMERA


if __name__ == '__main__':
    for ad, f in SAHNELER.items():
        esyalar.ISLER[ad] = kur(f); esyalar.SAHNE[ad] = (None, 800, 600)
    if len(sys.argv) < 3:
        print(' '.join(SAHNELER)); sys.exit()
    esyalar.main()
