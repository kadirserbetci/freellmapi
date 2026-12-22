# Isıtma sistemi maketi: duvar, zemin, iki radyatör, tezgâh ve musluk, renkli su devreleri. Kombi modeli kombi.py'den gelir.
# Su yolları gerçek çalışma sırasını izler:
#   Isıtma: dönüş -> pompa -> ana eşanjör -> üç yollu vana -> gidiş -> petekler -> dönüş
#   Sıcak su: pompa -> ana eşanjör -> üç yollu vana -> plakalı eşanjör -> pompa; şebeke suyu plakalı eşanjörde ısınıp musluğa gider
import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kombi  # noqa: E402
from geometri import T, V, Parca, boru, kalip, kutu, nesneye, silindir, somun, supur, torna, yuvarla, yuvarlak_dortgen  # noqa: E402

ON = 90
DUVAR_Y, ZEMIN_Z = 1.58, -9.5
X0, X1 = -9.6, 18.9
RAD = [(4.6, 10.8), (12.2, 18.4)]  # radyatörlerin x aralıkları
RZ = (-8.35, -3.15)
RY = 0.78

RENK = {
    'duvar': ((0.82, 0.845, 0.87), 0.0, 0.85),
    'zemin': ((0.60, 0.65, 0.72), 0.0, 0.7),
    'beyaz': ((0.84, 0.84, 0.825), 0.0, 0.4),
    'dolap': ((0.80, 0.81, 0.82), 0.0, 0.5),
    'camgri': ((0.52, 0.60, 0.66), 0.0, 0.12),
    'petek': ((0.86, 0.86, 0.85), 0.0, 0.38),
}


def izgara_xz(x0, x1, z0, z1, y, nx, nz):
    bm = kombi.izgara(x1 - x0, z1 - z0, nx, nz)
    bm.transform(T((x0 + x1) / 2, y, (z0 + z1) / 2))
    return bm


def oda():
    p = Parca('oda')
    w, cx = X1 - X0, (X0 + X1) / 2
    # duvar ve zemin: köşeleri yuvarlatılmış maket levhaları
    ust = 10.6
    M = Matrix.Translation((cx, DUVAR_Y + 0.21, (ust + ZEMIN_Z) / 2)) @ Matrix.Rotation(math.radians(90), 4, 'X')
    p.ekle('duvar', kalip(yuvarlak_dortgen(w, ust - ZEMIN_Z, 0.55, 8), 0.38, 0.05, 2), M)
    p.ekle('duvar', izgara_xz(X0 + 0.3, X1 - 0.3, ZEMIN_Z, ust - 0.3, DUVAR_Y - 0.004, 84, 58))
    derin = 6.6
    p.ekle('zemin', kalip(yuvarlak_dortgen(w, derin, 0.55, 8), 0.38, 0.05, 2), T(cx, DUVAR_Y + 0.40 - derin / 2, ZEMIN_Z - 0.19))
    z = kombi.izgara(w - 0.6, derin - 0.7, 70, 18)
    p.ekle('zemin', z, T(cx, DUVAR_Y - derin / 2 + 0.33, ZEMIN_Z + 0.004, -90))
    p.ekle('beyaz', kutu(w - 9.2, 0.14, 0.75, 0.04, 2), T((X1 - 3.4 + 0.1) / 2, DUVAR_Y - 0.07, ZEMIN_Z + 0.37))
    # pencere
    px0, px1, pz0, pz1 = 5.6, 17.4, 0.75, 8.6
    pc = (px0 + px1) / 2
    p.ekle('camgri', kutu(px1 - px0, 0.03, pz1 - pz0, 0.0), T(pc, DUVAR_Y - 0.03, (pz0 + pz1) / 2))
    for x in (px0, pc, px1):
        p.ekle('beyaz', kutu(0.34, 0.26, pz1 - pz0 + 0.34, 0.05, 2), T(x, DUVAR_Y - 0.11, (pz0 + pz1) / 2))
    for q in (pz0, pz1):
        p.ekle('beyaz', kutu(px1 - px0 + 0.30, 0.22, 0.34, 0.05, 2), T(pc, DUVAR_Y - 0.10, q))
    p.ekle('beyaz', kutu(px1 - px0 + 1.0, 0.85, 0.22, 0.05, 2), T(pc, DUVAR_Y - 0.42, pz0 - 0.28))
    # tezgâh, eviye
    tx0, tx1, tz = -9.2, -3.5, -4.55
    tc, tw = (tx0 + tx1) / 2, tx1 - tx0
    d = 4.0
    p.ekle('dolap', kutu(tw, d, tz - ZEMIN_Z - 0.3, 0.05, 2), T(tc, DUVAR_Y - d / 2, (tz + ZEMIN_Z) / 2 + 0.0))
    for s in (-1, 1):
        p.ekle('beyaz', kutu(tw / 2 - 0.14, 0.16, tz - ZEMIN_Z - 1.0, 0.05, 2), T(tc + s * tw / 4, DUVAR_Y - d - 0.05, (tz + ZEMIN_Z) / 2 + 0.22))
        p.ekle('grafit', kutu(0.10, 0.14, 1.3, 0.04, 2), T(tc + s * 0.42, DUVAR_Y - d - 0.20, tz - 1.2))
    p.ekle('grafit', kutu(tw + 0.24, d + 0.3, 0.26, 0.05, 2), T(tc, DUVAR_Y - d / 2 - 0.12, tz))
    bx, by = tc, DUVAR_Y - d / 2 - 0.35
    p.ekle('celik', torna([(1.0, -0.02), (1.28, -0.02), (1.30, 0.0), (1.28, 0.03), (1.05, 0.03), (0.98, -0.06), (0.92, -0.10), (0.0, -0.10)], 48, kapat=False), T(bx, by, tz + 0.14, 0, 0, 0) @ Matrix.Diagonal((1.35, 0.86, 1, 1)))
    p.ekle('kaucuk', silindir(0.14, 0.03, 20, 0.01, 1), T(bx, by, tz + 0.06))
    # musluk
    mx, my, mz = tc, DUVAR_Y - 0.95, tz + 0.13
    p.ekle('celik', silindir(0.30, 0.10, 32, 0.03, 2), T(mx, my, mz + 0.05))
    p.ekle('celik', silindir(0.21, 0.95, 32, 0.05, 3), T(mx, my, mz + 0.52))
    p.ekle('celik', supur(yuvarla([(mx, my, mz + 0.9), (mx, my, mz + 2.75), (mx, by, mz + 2.75), (mx, by, mz + 2.15)], 0.62, 10), 0.115, 16))
    p.ekle('celik', silindir(0.15, 0.20, 24, 0.03, 2), T(mx, by, mz + 2.12))
    p.ekle('celik', kutu(0.62, 0.14, 0.09, 0.04, 2), T(mx + 0.42, my, mz + 0.98, 0, -14, 0))
    return p


def radyator():
    """x: 0..W, izleyiciye bakan panel radyatör; renk geçişi için UV.v = yükseklik (0 alt, 1 üst)."""
    p = Parca('radyator')
    W, H = RAD[0][1] - RAD[0][0], RZ[1] - RZ[0]
    zc = 0
    # ön ve arka panel: dikey yuvarlak kanallar (tek kesit, yükseklik boyunca)
    n = 13
    adim = (W - 0.30) / n
    kesit = [(-W / 2 + 0.03, 0.0)]
    for i in range(n):
        x0 = -W / 2 + 0.15 + i * adim
        for t, y in ((0.10, 0.0), (0.24, -0.085), (0.36, -0.115), (0.64, -0.115), (0.76, -0.085), (0.90, 0.0)):
            kesit.append((x0 + t * adim, y))
    kesit.append((W / 2 - 0.03, 0.0))
    for yy, isr in ((-0.36, 1), (0.30, -1)):
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new('UVMap')
        m = 10
        sat = []
        for k in range(m + 1):
            f = k / m
            z = -H / 2 + 0.10 + (H - 0.20) * f
            k2 = min(1, min(f, 1 - f) * 9)  # kanallar üstte ve altta yumuşakça biter
            sat.append([bm.verts.new((x, yy + isr * y * k2, z)) for x, y in kesit])
        for k in range(m):
            for i in range(len(kesit) - 1):
                f = bm.faces.new([sat[k][i], sat[k][i + 1], sat[k + 1][i + 1], sat[k + 1][i]])
                for lp, vv in zip(f.loops, (k / m, k / m, (k + 1) / m, (k + 1) / m)):
                    lp[uv].uv = (0.5, vv)
        if isr < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        p.ekle('petek', bm)
    def ekle(bm, m=None):
        if m is not None:
            bm.transform(m)
        uv = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for lp in f.loops:
                lp[uv].uv = (0.5, min(1, max(0, (lp.vert.co.z + H / 2) / H)))
        p.ekle('petek', bm)
    for s in (-1, 1):
        ekle(kutu(0.10, 0.80, H, 0.03, 2), T(s * (W / 2 - 0.03), -0.03, 0))
        ekle(kutu(W, 0.12, 0.16, 0.05, 2), T(0, -0.36, s * (H / 2 - 0.07)))
    for i in range(30):  # üst ızgara
        ekle(kutu(0.10, 0.56, 0.05, 0.0), T(-W / 2 + 0.25 + i * (W - 0.5) / 29, -0.03, H / 2 - 0.02))
    ekle(kutu(W - 0.1, 0.05, H - 0.3, 0.0), T(0, 0.0, 0))
    # vana (termostatik başlık), dönüş rakoru, hava alma
    p.ekle('pirinc', silindir(0.13, 0.42, 20, 0.02, 1), T(-W / 2 - 0.18, 0, H / 2 - 0.42, 0, 90))
    p.ekle('beyaz', torna([(0.0, 0), (0.24, 0), (0.27, 0.05), (0.27, 0.42), (0.22, 0.56), (0.0, 0.58)], 28, kapat=False), T(-W / 2 - 0.36, -0.16, H / 2 - 0.42, ON))
    p.ekle('pirinc', silindir(0.13, 0.42, 20, 0.02, 1), T(W / 2 + 0.18, 0, -H / 2 + 0.42, 0, 90))
    p.ekle('pirinc', silindir(0.09, 0.14, 16, 0.02, 1), T(W / 2 + 0.06, 0, H / 2 - 0.42, 0, 90))
    return p


# --- su yolları: ad -> (noktalar, yarıçap, köşe) ; UV.u = yol uzunluğu
_g, _s, _k, _d = kombi.BAG_X['gidis'], kombi.BAG_X['sicak'], kombi.BAG_X['soguk'], kombi.BAG_X['donus']
_b = kombi.BAG_Y
W_ = RAD[0][1] - RAD[0][0]
YV, YA = RZ[1] - 0.42, RZ[0] + 0.42
DIS = {
    'gidis': ([(_g, _b, -0.35), (_g, _b, -1.25), (_g, -0.45, -1.25), (3.2, -0.45, -1.25), (3.2, 0.9, -1.25), (RAD[1][0] - 0.38, 0.9, -1.25), (RAD[1][0] - 0.38, RY, -1.9), (RAD[1][0] - 0.38, RY, YV), (RAD[1][0] - 0.05, RY, YV)], 0.20, 0.42),
    'gidis2': ([(RAD[0][0] - 0.38, 0.9, -1.25), (RAD[0][0] - 0.38, RY, -1.9), (RAD[0][0] - 0.38, RY, YV), (RAD[0][0] - 0.05, RY, YV)], 0.17, 0.30),
    'donus': ([(RAD[1][1] + 0.05, RY, YA), (RAD[1][1] + 0.38, RY, YA), (RAD[1][1] + 0.38, RY, -8.95), (2.9, RY, -8.95), (2.9, RY, -2.25), (_d, _b, -2.25), (_d, _b, -0.35)], 0.20, 0.42),
    'donus2': ([(RAD[0][1] + 0.05, RY, YA), (RAD[0][1] + 0.38, RY, YA), (RAD[0][1] + 0.38, RY, -8.95)], 0.17, 0.28),
    'soguk': ([(X0 + 0.05, 1.22, -3.05), (_k, 1.22, -3.05), (_k, _b, -2.6), (_k, _b, -0.35)], 0.155, 0.36),
    'soguk2': ([(-6.62, 1.22, -3.05), (-6.62, 1.0, -3.6), (-6.62, 0.75, -4.5)], 0.13, 0.25),
    'sicak': ([(_s, _b, -0.35), (_s, _b, -1.95), (-3.0, 0.66, -1.95), (-6.0, 0.66, -1.95), (-6.0, 0.66, -4.5)], 0.155, 0.36),
}
E = kombi.E
_v = kombi.VANA
_pl, _pr, _on, _ar = kombi.PLAKA.x - 0.70, kombi.PLAKA.x + 0.72, kombi.PLAKA.y - 0.20, kombi.PLAKA.y + 0.22
IC = {
    'k_donus': ([(_d, _b, -0.4), (_d, _b, 1.02), (1.25, -0.08, 1.18), (1.25, -0.08, 2.2)], 0.142, 0.22),
    'k_pompa': ([(1.25, -0.08, 2.2), (1.65, -0.08, 2.6), (1.65, -0.08, 3.22), (1.86, 0.15, 3.42), (1.86, 0.15, 4.27), (1.42, 0.15, 4.27)], 0.142, 0.2),
    'k_gidis': ([(-0.92, -0.32, 4.97), (-1.0, -0.32, 4.97), (-1.0, -0.32, 3.05), (_v.x, _v.y, 3.05), (_v.x, _v.y, _v.z)], 0.142, 0.22),
    'k_vana': ([(_v.x, _v.y, _v.z), (_v.x, _v.y, 1.62), (_g, _b, 1.35), (_g, _b, -0.4)], 0.142, 0.25),
    'k_plaka': ([(_v.x, _v.y, _v.z), (_pl, _v.y, _v.z), (_pl, _on, _v.z - 0.12), (_pl, _on, kombi.PLAKA.z), (_pr, _on, kombi.PLAKA.z), (_pr, _on, 1.26), (0.84, -0.42, 1.20), (1.25, -0.08, 1.24), (1.25, -0.08, 2.2)], 0.112, 0.16),
    'k_soguk': ([(_k, _b, -0.4), (_k, _b, 1.22), (_pr, _ar, 1.20), (_pr, _ar, kombi.PLAKA.z)], 0.105, 0.14),
    'k_sicak': ([(_pl, _ar, kombi.PLAKA.z), (_pl, _ar, 2.26), (_pl, 0.52, 2.26), (_s, 0.55, 1.45), (_s, _b, 1.0), (_s, _b, -0.4)], 0.105, 0.17),
}


def sarmal():
    """Ana eşanjör sarımı üzerinde su yolu: arkadan (dönüş) öne (gidiş)."""
    n, tur = 150, 5
    y = []
    for i in range(n + 1):
        f = i / n
        a = math.radians(-24) - f * math.tau * tur - f * math.radians(142)
        y.append(V(E.x + 1.13 * math.cos(a), E.y + 0.66 - 1.22 * f, E.z + 1.13 * math.sin(a)))
    return y


def su_yollari():
    out = {}
    for ad, (nk, r, kose) in {**DIS, **IC}.items():
        p = Parca('su_' + ad)
        p.ekle('akis', supur(yuvarla(nk, kose, 7), r, 14 if ad in DIS else 10))
        out[p.ad] = p
    p = Parca('su_k_sarmal')
    p.ekle('akis', supur(sarmal(), 0.055, 8))
    out[p.ad] = p
    p = Parca('su_akan')  # musluktan akan su
    tc = (-9.2 - 3.5) / 2
    p.ekle('akis', supur([(tc, DUVAR_Y - 2.35, -4.42 + 2.03), (tc, DUVAR_Y - 2.35, -3.4), (tc, DUVAR_Y - 2.35, -4.50)], 0.085, 10))
    out[p.ad] = p
    # sabit parçalar: kelepçeler, gaz bağlantısı
    p = Parca('baglanti')
    p.ekle('aluminyum', boru([(0, _b, -0.4), (0, _b, -0.95), (0, DUVAR_Y, -0.95)], 0.11, 0.25, 14))
    p.ekle('pirinc', silindir(0.17, 0.26, 6, 0.03, 1), T(0, _b + 0.45, -0.95, ON))
    p.ekle('sari', kutu(0.12, 0.10, 0.62, 0.03, 2), T(0, _b + 0.45, -0.68))
    for x in (6.6, 9.0):
        p.ekle('grafit', kutu(0.12, 0.62, 0.50, 0.03, 1), T(x, 1.22, -1.25))
    for x in (-8.4, -4.6, -2.0):
        p.ekle('grafit', kutu(0.10, 0.44, 0.42, 0.03, 1), T(x, 1.36, -3.05))
    out[p.ad] = p
    return out


def petek_isisi(mlz):
    """Peteklerde üstten alta sıcaktan ılığa geçiş."""
    m = mlz['petek']; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    uvn = nt.nodes.new('ShaderNodeUVMap'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); rp = nt.nodes.new('ShaderNodeValToRGB')
    rp.color_ramp.elements[0].color = (0.80, 0.815, 0.83, 1); rp.color_ramp.elements[1].color = (0.90, 0.33, 0.17, 1)
    e = rp.color_ramp.elements.new(0.45); e.color = (0.88, 0.80, 0.745, 1)
    nt.links.new(uvn.outputs[0], sp.inputs[0]); nt.links.new(sp.outputs['Y'], rp.inputs[0]); nt.links.new(rp.outputs[0], b.inputs['Base Color'])


def malzeme_ekle(mlz):
    for ad, (renk, metal, puruz) in {**RENK, 'sari': ((0.80, 0.50, 0.03), 0, 0.4), 'akis': ((0.9, 0.2, 0.03), 0, 0.3)}.items():
        m = bpy.data.materials.new(ad)
        m.use_nodes = True
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*renk, 1)
        b.inputs['Metallic'].default_value = metal
        b.inputs['Roughness'].default_value = puruz
        mlz[ad] = m
    return mlz


def kur_sistem(mlz):
    """Kombi sahnesine maketi ekler; radyatör tek düğümdür (tarayıcıda iki kez kullanılır)."""
    malzeme_ekle(mlz)
    n = {'oda': nesneye(oda(), mlz)}
    r = nesneye(radyator(), mlz)
    r.location = ((RAD[0][0] + RAD[0][1]) / 2, RY, (RZ[0] + RZ[1]) / 2)
    n['radyator'] = r
    r2 = r.copy(); r2.name = 'radyator2'
    r2.location = ((RAD[1][0] + RAD[1][1]) / 2, RY, (RZ[0] + RZ[1]) / 2)
    bpy.context.scene.collection.objects.link(r2)
    n['radyator2'] = r2
    for ad, p in su_yollari().items():
        n[ad] = nesneye(p, mlz)
    return n
