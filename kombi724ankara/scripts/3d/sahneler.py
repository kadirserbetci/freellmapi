# Bilgi merkezi rehberlerinin, arıza sayfalarının ve hizmet sayfalarının 3D sahneleri (sahne-<ad>).
#   python sahneler.py <doku-klasoru> <ad,ad…|hepsi> [ornek] [olcek]     adsız çağrı listeyi yazar
# Nesneler esyalar.py, yazilar.py ve parcalar.py ile ortaktır; burada yalnız eksik olanlar kurulur. Işık, zemin ve kamera "is-*" görselleriyle aynıdır.
# Renk dili: kırmızı-turuncu sıcak, mavi soğuk, gri sönmüş, yeşil tamam. Ekran ve kadran yazıları esya-doku.cjs çıktısıdır.
# Görselin hangi sayfada kullanıldığı ve alternatif metni: content/sahneler.mjs
import math
import os
import sys
import time

import bpy  # bmesh ve mathutils bpy ile gelir: önce yüklenir
import numpy as np
from mathutils import Matrix

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import esyalar  # noqa: E402
import kombi  # noqa: E402
import parcalar  # noqa: E402
import studyo  # noqa: E402
from esyalar import (IS_KAMERA, ON, ZEMIN, _kombiler, anahtar, birikinti, canta, damla, dokulu, ekran, kar, levha, malzeme_ekle,  # noqa: E402
                     manometre, multimetre, pano, para, rozet, saat, sutunlar, takvim, telefon, termometre, uyari, yazi3d, yerlestir, yuz)
from geometri import Parca, T, boru, kalip, kutu, nesneye, silindir, supur, torna, yuvarlak_dortgen, yuvarla  # noqa: E402
from yazilar import belge, ev, gunes, halka, kure, ok, on, sayac  # noqa: E402

GENIS = ((0, 0, ZEMIN + 1.9), 21, -10, 10, 13.6)  # hizmet sayfalarının geniş kareleri
sin, cos, rad = math.sin, math.cos, math.radians


# ------------------------------------------------------------------ yerleştirme
def _agac(O):
    s = []
    for o in O:
        s.append(o); s += _agac(o.children)
    return s


def noktalar(O):
    """Nesnelerin (ve çocuklarının) dünya koordinatındaki köşeleri."""
    bpy.context.view_layer.update(); q = []
    for o in _agac(O):
        if o.type == 'MESH':
            a = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', a); a = a.reshape(-1, 3)
        elif o.type == 'FONT':
            a = np.array([tuple(k) for k in o.bound_box])
        else:
            continue
        M = np.array(o.matrix_world); q.append(a @ M[:3, :3].T + M[:3, 3])
    return np.vstack(q)


def otur(O, x=0.0, y=0.0, rz=0, s=1.0, boy=None, en=None, rx=0, ry=0, z=0.0):
    """Nesneyi döndürür, ölçekler (boy/en verilirse ona göre), tabanını zemine, ortasını (x, y) noktasına getirir."""
    O = list(O) if isinstance(O, (list, tuple)) else [O]
    R = T(0, 0, 0, rx, ry, rz); q = noktalar(O) @ np.array(R.to_3x3()).T; a, b = q.min(0), q.max(0)
    s = boy / (b[2] - a[2]) if boy else en / (b[0] - a[0]) if en else s
    kok = bpy.data.objects.new('kok', None); bpy.context.scene.collection.objects.link(kok)
    for o in O:
        if o.parent is None:
            o.parent = kok
    kok.matrix_world = Matrix.Translation((x - s * (a[0] + b[0]) / 2, y - s * (a[1] + b[1]) / 2, ZEMIN + z - s * a[2])) @ Matrix.Scale(s, 4) @ R
    return kok


def yer(kok, *yerler):
    """Yerleştirilmiş nesnenin yerel noktaları dünya koordinatında."""
    bpy.context.view_layer.update(); return [tuple(kok.matrix_world @ kombi.V(*q)) for q in yerler]


PETEK_VANA, PETEK_DONUS = (-3.46, -0.10, 2.18), (3.52, 0, -2.18)  # peteğin giriş vanası ve dönüş rakorunun ucu
MAKINE_AGIZ = ((-0.52, -1.02, 1.12), (0.52, -1.02, 1.12), (-0.52, -1.7, 1.12), (0.52, -1.7, 1.12))  # makinenin hortum ağızları ve önleri


def parca(n, *adlar):
    """Kombi modelindeki parçaların kopyası."""
    O = []
    for ad in adlar:
        o = n[ad].copy(); o.hide_render = False; bpy.context.scene.collection.objects.link(o); O.append(o)
    return O


# ------------------------------------------------------------------ kombi
def cihaz(n, mlz, x=-0.86, y=0.7, rz=12, s=0.445, panel=None, z=0.0, renk=None):
    """Kapağı kapalı kombi. panel: ekran dokusu (esya-panel-<ad>) ya da 'kapali'; z > 0 ise yerden yüksekte durur, boruları zemine iner."""
    M = T(x, y, ZEMIN + 0.02 + z, 0, 0, rz, s); _kombiler(n, mlz, [(renk, M)])
    if panel:
        ad = 'ekran_kapali' if panel == 'kapali' else f'panel-{panel}'
        if ad not in mlz:
            dokulu(mlz, ad, ad, 0.16, 1.15, 0.5)
        p = Parca('panel'); p.ekle(ad, kombi.levha(3.3, 0.747, (0, 0, 1024, 1024), 0, -1.606, 0.86, bombeli=True, bol=12)); nesneye(p, mlz).matrix_world = M
    if z:
        p = Parca('inen')
        for ad, bx in kombi.BAG_X.items():
            r = 0.135 if ad in ('gidis', 'donus') else 0.105; p.ekle('sari' if ad == 'gaz' else 'bakir', boru([(bx, kombi.BAG_Y, -0.38), (bx, kombi.BAG_Y, -(z + 0.02) / s)], r, 0, 24)); p.ekle('gri', silindir(r + 0.09, 0.08, 28, 0.02, 2), T(bx, kombi.BAG_Y, -(z + 0.02) / s + 0.05))
        nesneye(p, mlz).matrix_world = M
    return M


def acik_cihaz(n, mlz, x, y, rz, s, haric=(), z=0.0):
    """Ön kapağı alınmış kombi; haric: sökülmüş parçalar."""
    bpy.context.view_layer.update(); M = T(x, y, ZEMIN + 0.02 + z, 0, 0, rz, s)
    for ad, o in n.items():
        if ad in ('kapak', 'tesisat', *haric):
            continue
        c = o.copy(); c.hide_render = False; bpy.context.scene.collection.objects.link(c); c.matrix_world = M @ o.matrix_world
    return M


def on_kapak(n, mlz, x, y, rz, s, yatik=-11):
    """Sökülüp yere dayanmış ön kapak; ekranı kapalıdır."""
    bpy.context.view_layer.update(); O = parca(n, 'kapak'); p = Parca('kapak_ekran'); p.ekle('ekran_kapali', kombi.levha(3.3, 0.747, (0, 0, 1024, 1024), 0, -1.606, 0.86, bombeli=True, bol=12)); return otur(O + [nesneye(p, mlz)], x, y, rz, s, rx=yatik)


# ------------------------------------------------------------------ simgeler (xz düzleminde, ortası orijinde)
def egri(a, b, c, d, n=10):
    return [tuple((1 - t) ** 3 * p + 3 * (1 - t) ** 2 * t * q + 3 * (1 - t) * t * t * r + t ** 3 * s for p, q, r, s in zip(a, b, c, d)) for t in (i / n for i in range(n))]


def alev_yolu(k=1.0, dz=0.0):
    """Logodaki alevin çizgisi; tabanı z = 0, boyu k."""
    y = egri((12, 0), (14.6, 8.4), (23, 12.4), (23, 23.4), 14) + [(11.5 + 11.5 * cos(rad(a)), 23.4 + 11.6 * sin(rad(a))) for a in range(0, 180, 9)]
    y += egri((0, 23.4), (0, 17.8), (3, 14.2), (5.6, 11.2), 10) + egri((5.6, 11.2), (6.0, 15.0), (7.8, 16.6), (9.4, 17.2), 7) + egri((9.4, 17.2), (8.2, 11), (8.8, 4.8), (12, 0), 11)
    return [((x - 11.5) / 35 * k, (35 - z) / 35 * k + dz) for x, z in y]


ARTI = [(0.55, -0.13), (0.55, 0.13), (0.13, 0.13), (0.13, 0.55), (-0.13, 0.55), (-0.13, 0.13), (-0.55, 0.13), (-0.55, -0.13), (-0.13, -0.13), (-0.13, -0.55), (0.13, -0.55), (0.13, -0.13)]
OK_YUKARI = [(-0.14, -0.56), (0.14, -0.56), (0.14, 0.04), (0.44, 0.04), (0.0, 0.58), (-0.44, 0.04), (-0.14, 0.04)]
SIMSEK = [(0.12, 0.66), (-0.36, -0.08), (-0.05, -0.08), (-0.14, -0.66), (0.36, 0.12), (0.05, 0.12)]


def _yay(p, m, R, a0, a1, r, M):
    """Yuvarlak uçlu yay."""
    y = [(R * cos(rad(a0 + (a1 - a0) * i / 40)), 0, R * sin(rad(a0 + (a1 - a0) * i / 40))) for i in range(41)]
    p.ekle(m, supur(y, r, 16), M)
    for q in (y[0], y[-1]):
        p.ekle(m, kure(r, 12, 20), M @ T(*q))


def isaret(mlz, ad, renk='kor', r=0.9, ic='ak'):
    """Kalın disk üstünde simge: carpi, arti, soru, guc, reset, alev, simsek, ay, yukari, asagi."""
    p = Parca(f'isaret_{ad}'); p.ekle(renk, silindir(r, 0.3, 80, 0.09, 5), T(0, 0, r, ON)); p.ekle(ic, silindir(r * 0.87, 0.02, 80, 0.008, 1, delik=r * 0.81), T(0, -0.152, r, ON)); M = T(0, -0.19, r)
    kal = lambda c, k=1.0: on(kalip([(x * r * k, z * r * k) for x, z in c], 0.14, 0.035, 3))  # noqa: E731
    if ad in ('carpi', 'arti'):
        p.ekle(ic, kal(ARTI), M @ T(0, 0, 0, 0, 45 if ad == 'carpi' else 0))
    elif ad in ('yukari', 'asagi'):
        p.ekle(ic, kal(OK_YUKARI), M @ T(0, 0, 0, 0, 180 if ad == 'asagi' else 0))
    elif ad == 'simsek':
        p.ekle(ic, kal(SIMSEK, 0.92), M)
    elif ad == 'alev':
        p.ekle(ic, on(kalip(alev_yolu(r * 1.18, -r * 0.60), 0.14, 0.035, 3)), M)
    elif ad == 'ay':
        R = 0.54; b = [(R * cos(rad(a)), R * sin(rad(a))) for a in range(62, 299, 6)]; q = [(0.27 + 0.45 * cos(rad(a)), 0.12 + 0.45 * sin(rad(a))) for a in range(262, 97, -6)]; p.ekle(ic, kal(b + q), M)
    elif ad == 'guc':
        _yay(p, ic, r * 0.44, 128, 412, r * 0.085, M); p.ekle(ic, silindir(r * 0.085, r * 0.52, 20, r * 0.07, 4), M @ T(0, 0, r * 0.42))
    elif ad == 'reset':
        _yay(p, ic, r * 0.44, 62, -222, r * 0.085, M); a = rad(62); p.ekle(ic, on(kalip([(-0.20 * r, -0.02 * r), (0.20 * r, -0.02 * r), (0, 0.32 * r)], 0.14, 0.03, 2)), M @ T(r * 0.44 * cos(a), 0, r * 0.44 * sin(a), 0, -62 - 8))
    o = nesneye(p, mlz)
    if ad == 'soru':
        t = yazi3d(mlz, '?', r * 1.42, 0.09, ic, 0.022); t.matrix_world = T(0, -0.21, r - r * 0.50, 90); t.parent = o
    return o


# ------------------------------------------------------------------ nesneler (tabanı z = 0, önü −y)
def alev3d(mlz, sonuk=False, boy=2.3):
    """Logodaki alevin kalın biçimi; sönükse gri."""
    dis_, ic = ('gumus', 'gri') if sonuk else ('kor', 'sari'); p = Parca('alev3d')
    p.ekle(dis_, on(kalip(alev_yolu(boy), 0.44, 0.13, 5))); p.ekle(ic, on(kalip(alev_yolu(boy * 0.50, boy * 0.075), 0.16, 0.06, 4)), T(0, -0.25, 0)); return nesneye(p, mlz)


def dalga(mlz, n=3, r0=0.55, adim=0.40, aci=40, kal=0.07, renk='kor', yon=1):
    """Ses dalgası: sağa (yon=1) ya da sola açılan yaylar. Ortası orijinde."""
    p = Parca('dalga')
    for i in range(n):
        _yay(p, renk, r0 + adim * i, -aci, aci, kal, T(0, 0, 0, 0, 0 if yon > 0 else 180))
    return nesneye(p, mlz)


def buhar(mlz, boylar=(0.95, 1.30, 0.95), ara=0.44, renk='kor', kal=0.065):
    """Yükselen ısı: kıvrımlı çizgiler."""
    p = Parca('buhar')
    for i, b in enumerate(boylar):
        x = ara * (i - (len(boylar) - 1) / 2); y = [(x + 0.11 * sin(math.tau * b * t / 0.92), 0, b * t) for t in (k / 30 for k in range(31))]; p.ekle(renk, supur(y, kal, 14))
        for q in (y[0], y[-1]):
            p.ekle(renk, kure(kal, 12, 20), T(*q))
    return nesneye(p, mlz)


ISI = {  # peteğin rengi: alttan üste (yari: soldan sağa)
    'sicak': ((0.0, (0.96, 0.42, 0.18)), (0.5, (0.91, 0.17, 0.03)), (1.0, (0.80, 0.045, 0.003))), 'ilik': ((0.0, (0.86, 0.84, 0.82)), (0.55, (0.94, 0.62, 0.42)), (1.0, (0.90, 0.25, 0.07))),
    'soguk': ((0.0, (0.52, 0.72, 0.92)), (0.5, (0.18, 0.44, 0.82)), (1.0, (0.045, 0.22, 0.62))), 'ust': ((0.0, (0.84, 0.08, 0.008)), (0.44, (0.93, 0.33, 0.11)), (0.60, (0.78, 0.82, 0.90)), (0.78, (0.17, 0.43, 0.82)), (1.0, (0.045, 0.22, 0.62))),
    'alt': ((0.0, (0.03, 0.15, 0.46)), (0.22, (0.14, 0.40, 0.80)), (0.40, (0.78, 0.82, 0.90)), (0.56, (0.93, 0.33, 0.11)), (1.0, (0.82, 0.06, 0.005))), 'yari': ((0.0, (0.82, 0.06, 0.005)), (0.38, (0.93, 0.30, 0.09)), (0.52, (0.82, 0.83, 0.88)), (0.66, (0.20, 0.46, 0.84)), (1.0, (0.045, 0.22, 0.62))),
}


def petek(mlz, durum=None):
    """Panel radyatör; durum verilirse ısı renkleriyle."""
    import sistem
    if 'beyaz' not in mlz:
        sari = mlz['sari']; sistem.malzeme_ekle(mlz); mlz['sari'] = sari
    m = mlz['petek']
    if durum:
        m = m.copy(); nt = m.node_tree; rp = nt.nodes.new('ShaderNodeValToRGB'); r = rp.color_ramp; dur = ISI[durum]; r.elements[0].position, r.elements[0].color = dur[0][0], (*dur[0][1], 1); r.elements[1].position, r.elements[1].color = dur[-1][0], (*dur[-1][1], 1)
        for yer, c in dur[1:-1]:
            r.elements.new(yer).color = (*c, 1)
        if durum == 'yari':
            tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -3.1; mr.inputs['From Max'].default_value = 3.1
            nt.links.new(tc.outputs['Object'], sp.inputs[0]); nt.links.new(sp.outputs['X'], mr.inputs['Value']); nt.links.new(mr.outputs[0], rp.inputs[0])
        else:
            uvn = nt.nodes.new('ShaderNodeUVMap'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(uvn.outputs[0], sp.inputs[0]); nt.links.new(sp.outputs['Y'], rp.inputs[0])
        nt.links.new(rp.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color'])
    return nesneye(sistem.radyator(), {**mlz, 'petek': m})


def gosterge(mlz, bar, r=1.42):
    """Basınç göstergesi; ibre verilen basıncı (0–4 bar) gösterir."""
    g, i = manometre(mlz, r); i.matrix_world = T(0, 0, 0, 0, -135 + bar * 67.5); i.parent = g; return g


def oda_termostati(mlz, ad='21'):
    """Yuvarlak oda termostatı; ekranı esya-termostat-<ad>."""
    from esyalar import termostat
    g = termostat(mlz); dokulu(mlz, f't{ad}', f'termostat-{ad}', 0.12, 0.55, 0.8)
    for y in g.material_slots:
        if y.material and y.material.name.split('.')[0] == 'termostat':
            y.material = mlz[f't{ad}']
    return g


def yaprak_takvim(mlz, ad):
    """Masa takvimi; yaprağı esya-takvim-<ad>."""
    g = takvim(mlz); dokulu(mlz, f'tk{ad}', f'takvim-{ad}', 0.5)
    for y in g.material_slots:
        if y.material and y.material.name.split('.')[0] == 'takvim':
            y.material = mlz[f'tk{ad}']
    return g


def buyuk_ekran(mlz, ad):
    """Kombi ekranının yakın çekimi; camında esya-cam-<ad>."""
    g = ekran(mlz); dokulu(mlz, f'cam-{ad}', f'cam-{ad}', 0.18, 1.1, 0.5); p = Parca('cam_yuz'); p.ekle(f'cam-{ad}', yuz(6.16, 2.82, 0.24, 8), T(0, 0.004, 0.62)); c = nesneye(p, mlz); c.parent = g; return g


def renkli_musluk(mlz, sicak):
    """esyalar.musluk; suyu sıcaksa turuncu."""
    from esyalar import musluk
    return musluk({**mlz, 'su': mlz['turuncu']} if sicak else mlz)


def kapali_musluk(mlz):
    """Duvar tipi musluk: kapalı, ucunda damla yok."""
    p = Parca('kapali_musluk')
    p.ekle('krom', silindir(0.62, 0.16, 72, 0.05, 3), T(0, 0.62, 1.9, ON)); p.ekle('krom', silindir(0.24, 1.3, 48, 0.03, 2), T(0, 0.0, 1.9, ON)); p.ekle('krom', kure(0.36, 20, 48), T(0, -0.62, 1.9)); p.ekle('krom', boru([(0, -0.62, 1.9), (0, -1.62, 1.9), (0, -1.62, 0.9)], 0.20, 0.45, 36, 14)); p.ekle('krom', silindir(0.24, 0.24, 48, 0.03, 2), T(0, -1.62, 0.92))
    p.ekle('krom', silindir(0.11, 0.62, 32, 0.02, 2), T(0, -0.62, 2.42)); p.ekle('kor', silindir(0.52, 0.22, 6, 0.07, 4), T(0, -0.62, 2.78)); p.ekle('ak', silindir(0.2, 0.03, 40, 0.008, 1), T(0, -0.62, 2.90)); return nesneye(p, mlz)


def dus(mlz):
    """Tepe duşu; akan su yukarıdan aşağıya bir sıcak bir soğuk."""
    p = Parca('dus'); z = 3.75
    p.ekle('krom', boru([(1.9, 0, 0.1), (1.9, 0, z + 0.62), (0, 0, z + 0.62), (0, 0, z + 0.2)], 0.115, 0.5, 32, 12)); p.ekle('krom', silindir(0.34, 0.12, 56, 0.04, 3), T(1.9, 0, 0.06))
    p.ekle('krom', torna([(0, 0.30), (0.20, 0.30), (0.24, 0.20), (1.18, 0.10), (1.24, 0.04), (1.22, -0.04), (0, -0.04)], 112, kapat=False), T(0, 0, z)); p.ekle('gri', silindir(1.12, 0.02, 96, 0.004, 1), T(0, 0, z - 0.05))
    r = 0.072
    for k, yy in enumerate((-0.50, 0.05, 0.60)):
        for i in range(6):
            for j in range(6):
                u = ((7 * i + 3 * k + 5 * j) % 11) / 11; h = 0.42 + 0.54 * j + 0.40 * u; x = (-0.95 + 0.38 * i + 0.16 * (k % 2)) * (0.92, 0.94, 0.80)[k]
                if h < z - 0.62:
                    p.ekle('turuncu' if (h // 1.02) % 2 == 0 else 'su', torna([(0, 0), (r * 0.62, r * 0.22), (r, r), (r * 0.86, r * 1.7), (r * 0.42, r * 3.3), (0, r * 5.2)], 24, kapat=False), T(x, yy, h))
    p.ekle('ak', torna([(0, 0), (1.62, 0), (1.72, 0.06), (1.74, 0.30), (1.70, 0.36), (1.60, 0.36), (1.56, 0.30), (1.52, 0.24), (0, 0.24)], 112, kapat=False)); p.ekle('su', silindir(1.53, 0.05, 96, 0.01, 1), T(0, 0, 0.255))
    p.ekle('krom', kutu(0.36, 0.42, 0.9, 0.08, 4), T(1.9, -0.05, 1.75)); p.ekle('krom', silindir(0.16, 0.42, 40, 0.03, 2), T(1.9, -0.32, 1.95, ON)); p.ekle('kor', silindir(0.05, 0.02, 24, 0.004, 1), T(1.83, -0.54, 1.95, ON)); p.ekle('su', silindir(0.05, 0.02, 24, 0.004, 1), T(1.97, -0.54, 1.95, ON)); return nesneye(p, mlz)


def priz(mlz):
    p = Parca('priz'); z = 1.15
    p.ekle('ak', levha(2.3, 2.3, 0.20, 0.26, 0.07, 4), T(0, 0, z)); p.ekle('ak', levha(1.94, 1.94, 0.10, 0.18, 0.03, 3), T(0, -0.12, z)); p.ekle('ak', silindir(0.80, 0.10, 72, 0.04, 3, delik=0.66), T(0, -0.18, z, ON)); p.ekle('sayfa', silindir(0.665, 0.02, 64, 0.004, 1), T(0, -0.165, z, ON))
    for s in (-1, 1):
        p.ekle('koyu', silindir(0.10, 0.02, 32, 0.004, 1), T(s * 0.32, -0.18, z, ON)); p.ekle('krom', kutu(0.18, 0.08, 0.11, 0.02, 2), T(0, -0.21, z + s * 0.60))
    return nesneye(p, mlz)


def fis(mlz):
    """Yerde duran topraklı fiş; ucu +x yönünde, kablosu arkaya kıvrılır."""
    p = Parca('fis'); S = T(0, 0, 0.62, 0, 90)
    p.ekle('laci', torna([(0, -0.74), (0.20, -0.74), (0.26, -0.68), (0.30, -0.30), (0.52, -0.06), (0.60, 0.10), (0.60, 0.52), (0.55, 0.58), (0, 0.58)], 64, kapat=False), S)
    for i in range(3):
        p.ekle('koyu', halka(0.255, 0.035, 48, 10), S @ T(0, 0, -0.62 + 0.13 * i))
    for s in (-1, 1):
        p.ekle('krom', silindir(0.085, 0.70, 28, 0.03, 3), S @ T(0, s * 0.27, 0.90)); p.ekle('krom', kutu(0.10, 0.20, 0.42, 0.02, 2), S @ T(s * 0.555, 0, 0.38))
    p.ekle('koyu', supur(yuvarla([(-0.70, 0, 0.62), (-1.25, 0, 0.60), (-1.65, 0.1, 0.10), (-2.25, 0.55, 0.10), (-2.05, 1.35, 0.10), (-0.95, 1.55, 0.10), (-0.1, 1.9, 0.10)], 0.5, 9), 0.095, 16)); return nesneye(p, mlz)


def sigorta_kutusu(mlz, inik=3):
    """Altı otomatlı sigorta kutusu; biri inmiş (turuncu)."""
    p = Parca('sigorta_kutusu'); w, h, c = 3.9, 2.8, 1.36
    p.ekle('ak', levha(w, h, 0.60, 0.18, 0.08, 4), T(0, 0.1, h / 2)); p.ekle('gri', levha(w - 0.42, 1.62, 0.05, 0.08, 0.012, 1), T(0, -0.21, c)); p.ekle('laci', levha(w - 0.42, 0.20, 0.04, 0.06, 0.012, 2), T(0, -0.21, h - 0.30))
    for i in range(6):
        x, t = -1.40 + 0.56 * i, i == inik; p.ekle('ak', kutu(0.52, 0.34, 1.36, 0.035, 3), T(x, -0.32, c)); p.ekle('koyu', kutu(0.32, 0.06, 0.60, 0.02, 2), T(x, -0.48, c)); p.ekle('kor' if t else 'laci', kutu(0.27, 0.30, 0.25, 0.05, 3), T(x, -0.58, c + (-0.16 if t else 0.16), 24 if t else -24)); p.ekle('kirmizi' if t else 'yesil', silindir(0.05, 0.03, 24, 0.01, 1), T(x, -0.495, c + 0.50, ON))
    return nesneye(p, mlz)


def kilit(mlz):
    p = Parca('kilit'); p.ekle('sari', kutu(1.80, 0.66, 1.42, 0.18, 6), T(0, 0, 0.71)); p.ekle('krom', boru([(-0.55, 0, 1.3), (-0.55, 0, 2.48), (0.55, 0, 2.48), (0.55, 0, 1.3)], 0.135, 0.55, 32, 16)); p.ekle('koyu', silindir(0.19, 0.04, 40, 0.01, 1), T(0, -0.33, 0.86, ON)); p.ekle('koyu', kutu(0.15, 0.04, 0.46, 0.02, 1), T(0, -0.33, 0.62)); return nesneye(p, mlz)


def _sular(mlz):
    if 'su_kirli' in mlz:
        return
    parcalar.seffaf(mlz, 'kavanoz', (0.55, 0.70, 0.86), 0.08, 0.80)
    for ad, c in (('su_temiz', (0.20, 0.56, 0.92)), ('su_kirli', (0.075, 0.034, 0.010)), ('tortu', (0.016, 0.009, 0.005)), ('sunger', (0.09, 0.10, 0.115))):
        m = bpy.data.materials.new(ad); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = 0.14 if ad.startswith('su_') else 0.75; b.inputs['Coat Weight'].default_value = 0.6 if ad.startswith('su_') else 0; mlz[ad] = m


def kavanoz(mlz, kirli=False):
    """Tesisat suyu örneği: temiz ya da dibi tortulu, koyu."""
    _sular(mlz); p = Parca('kavanoz'); p.ekle('su_kirli' if kirli else 'su_temiz', torna([(0, 0.10), (0.76, 0.10), (0.83, 0.18), (0.83, 1.78), (0, 1.80)], 72, kapat=False))
    if kirli:
        p.ekle('tortu', torna([(0, 0.09), (0.77, 0.09), (0.84, 0.18), (0.84, 0.52), (0.6, 0.60), (0, 0.57)], 72, kapat=False))
    p.ekle('kavanoz', torna([(0, 0), (0.82, 0), (0.93, 0.10), (0.93, 2.02), (0.84, 2.24), (0.74, 2.32), (0.74, 2.46)], 88, kapat=False)); p.ekle('kor' if kirli else 'laci', silindir(0.84, 0.34, 80, 0.06, 4), T(0, 0, 2.58))
    for i in range(3):
        p.ekle('gri' if kirli else 'laci_metal', halka(0.842, 0.018, 80, 8), T(0, 0, 2.49 + 0.09 * i))
    return nesneye(p, mlz)


def kova(mlz):
    """Kirli suyun alındığı kova."""
    _sular(mlz); p = Parca('kova'); p.ekle('laci', torna([(0, 0), (0.78, 0), (0.82, 0.04), (1.04, 1.52), (1.12, 1.55), (1.12, 1.64), (1.02, 1.64), (0.99, 1.55), (0.80, 0.14), (0, 0.12)], 88, kapat=False)); p.ekle('su_kirli', silindir(0.955, 0.03, 80, 0.006, 1), T(0, 0, 1.30))
    p.ekle('krom', supur([(1.08 * cos(rad(a)), -0.55 * sin(rad(a)), 1.56 - 0.62 * sin(rad(a))) for a in range(0, 181, 6)], 0.032, 12)); return nesneye(p, mlz)


def makine(mlz):
    """Petek yıkama makinesi: tekerlekli gövde, gösterge, iki hortum ağzı. Kimyasal deposu yoktur; basınçlı hava ve suyla çalışır."""
    p = Parca('makine'); w, d, h = 2.05, 1.45, 2.15
    p.ekle('laci', kutu(w, d, h, 0.22, 7), T(0, 0, h / 2 + 0.32)); p.ekle('kor', kutu(w + 0.03, d + 0.03, 0.16, 0.07, 3), T(0, 0, 0.92)); p.ekle('gri', levha(w - 0.4, 1.02, 0.05, 0.12, 0.015, 2), T(0, -d / 2 - 0.01, 1.76))
    for s in (-1, 1):
        p.ekle('lastik', silindir(0.36, 0.22, 56, 0.06, 4), T(s * (w / 2 + 0.05), 0.42, 0.36, 0, 90)); p.ekle('gumus', silindir(0.19, 0.24, 40, 0.02, 2), T(s * (w / 2 + 0.05), 0.42, 0.36, 0, 90)); p.ekle('lastik', kutu(0.26, 0.26, 0.34, 0.05, 3), T(s * 0.72, -0.46, 0.17))
        p.ekle('pirinc', silindir(0.17, 0.30, 6, 0.03, 2), T(s * 0.52, -d / 2 - 0.12, 1.12, ON)); p.ekle('kor' if s < 0 else 'su', silindir(0.24, 0.05, 40, 0.015, 2), T(s * 0.52, -d / 2 - 0.02, 1.12, ON)); p.ekle('krom', boru([(s * 0.72, d / 2 - 0.1, h + 0.1), (s * 0.72, d / 2 + 0.08, h + 1.35)], 0.065, 0, 24))
    p.ekle('kor', silindir(0.095, 1.62, 32, 0.03, 3), T(0, d / 2 + 0.08, h + 1.36, 0, 90)); p.ekle('kor', silindir(0.17, 0.10, 40, 0.03, 3), T(0.46, -d / 2 - 0.06, 1.96, ON)); p.ekle('ak', silindir(0.13, 0.10, 40, 0.03, 3), T(0.46, -d / 2 - 0.06, 1.55, ON)); g = nesneye(p, mlz)
    m = gosterge(mlz, 1.6, 1.0); m.matrix_world = T(-0.36, -d / 2 - 0.10, 1.80, 0, 0, 0, 0.42); m.parent = g; return g


def hortum(mlz, yol, r=0.085, m='koyu', kose=0.8, halkali=None):
    p = Parca('hortum'); y = yuvarla(yol, kose, 12); p.ekle(m, supur(y, r, 18)); return nesneye(p, mlz)


def trv(mlz):
    """Termostatik radyatör vanası: krom köşe gövde, solda numaralı beyaz başlık."""
    p = Parca('trv'); z = 1.55; S = T(-0.42, 0, z, 0, -90)
    p.ekle('bakir', silindir(0.22, 0.9, 40, 0.02, 2), T(0.22, 0, 0.40)); p.ekle('krom', silindir(0.36, 0.34, 6, 0.04, 3), T(0.22, 0, 0.86)); p.ekle('krom', silindir(0.32, 0.9, 56, 0.05, 3), T(0.22, 0, 1.32)); p.ekle('krom', kure(0.40, 20, 56), T(0.22, 0, z))
    p.ekle('krom', silindir(0.29, 0.9, 48, 0.03, 2), T(0.72, 0, z, 0, 90)); p.ekle('krom', silindir(0.40, 0.36, 6, 0.05, 3), T(1.08, 0, z, 0, 90)); p.ekle('krom', silindir(0.26, 0.42, 48, 0.02, 2), T(1.42, 0, z, 0, 90))
    p.ekle('krom', silindir(0.44, 0.30, 56, 0.05, 3), S @ T(0, 0, 0.10)); p.ekle('ak', torna([(0, 0.22), (0.62, 0.22), (0.72, 0.30), (0.75, 0.62), (0.75, 0.66), (0.69, 0.70), (0.69, 0.74), (0.77, 0.80), (0.79, 1.92), (0.71, 2.14), (0.44, 2.26), (0, 2.29)], 112, kapat=False), S)
    for i in range(22):
        a = i * 360 / 22; p.ekle('ak', kutu(0.075, 0.10, 0.92, 0.03, 2), S @ T(0.785 * cos(rad(a)), 0.785 * sin(rad(a)), 1.42, 0, 0, a + 90))
    p.ekle('kor', on(kalip([(-0.09, 0), (0.09, 0), (0, 0.15)], 0.05, 0.012, 1)), T(-0.42 - 0.70, -0.755, z, 0, 90)); g = nesneye(p, mlz)
    for k, t in enumerate('12345'):  # sayılar başlığın çevresinde; önde 3
        y = yazi3d(mlz, t, 0.36, 0.02, 'laci', 0.004); a = -(k - 2) * 38; y.matrix_world = T(-0.42 - 0.46, 0, z) @ T(0, 0, 0, a) @ T(0, -0.752, -0.13, 90); y.parent = g
    return g


def ayar_vanasi(mlz):
    """Dönüş (ayar) vanası: krom köşe gövde, üstünde kapak."""
    p = Parca('ayar_vanasi'); z = 1.35
    p.ekle('bakir', silindir(0.22, 0.9, 40, 0.02, 2), T(0, 0, 0.40)); p.ekle('krom', silindir(0.36, 0.34, 6, 0.04, 3), T(0, 0, 0.80)); p.ekle('krom', silindir(0.31, 0.7, 56, 0.05, 3), T(0, 0, 1.12)); p.ekle('krom', kure(0.38, 20, 56), T(0, 0, z)); p.ekle('krom', silindir(0.28, 0.8, 48, 0.03, 2), T(-0.5, 0, z, 0, 90)); p.ekle('krom', silindir(0.39, 0.34, 6, 0.05, 3), T(-0.80, 0, z, 0, 90)); p.ekle('krom', silindir(0.25, 0.40, 48, 0.02, 2), T(-1.12, 0, z, 0, 90))
    p.ekle('krom', silindir(0.33, 0.16, 56, 0.03, 2), T(0, 0, z + 0.42)); p.ekle('ak', torna([(0, 0), (0.35, 0), (0.39, 0.05), (0.37, 0.62), (0.31, 0.72), (0, 0.74)], 64, kapat=False), T(0, 0, z + 0.48)); return nesneye(p, mlz)


def pencere(mlz, hv='kar'):
    """İki kanatlı pencere; camında hava: kar, gunes, gece."""
    dokulu(mlz, f'hava-{hv}', f'hava-{hv}', 0.25, 0.55, 0.5); p = Parca('pencere_nesne'); w, h, z = 2.9, 3.35, 0.24
    p.ekle(f'hava-{hv}', yuz(w - 0.3, h - 0.3), T(0, 0.02, z + h / 2))
    for x in (-w / 2, w / 2):
        p.ekle('ak', kutu(0.26, 0.30, h - 0.22, 0.05, 3), T(x, 0, z + h / 2))
    for zz in (z, z + h):
        p.ekle('ak', kutu(w + 0.26, 0.30, 0.26, 0.05, 3), T(0, 0, zz))
    p.ekle('ak', kutu(0.22, 0.26, h, 0.045, 3), T(0, -0.01, z + h / 2)); p.ekle('ak', kutu(w + 0.66, 0.74, 0.16, 0.05, 3), T(0, -0.16, 0.08)); p.ekle('krom', kutu(0.08, 0.10, 0.44, 0.03, 2), T(0.0, -0.18, z + h * 0.48))
    if hv == 'kar':
        p.ekle('ak', kutu(w + 0.5, 0.5, 0.15, 0.07, 4), T(0, -0.16, 0.22))
    return nesneye(p, mlz)


def bavul(mlz):
    p = Parca('bavul'); w, d, h = 2.0, 0.92, 2.75; z = 0.22
    p.ekle('laci', kutu(w, d, h, 0.30, 7), T(0, 0, z + h / 2))
    for i in range(5):
        p.ekle('laci', kutu(0.13, d + 0.07, h - 0.62, 0.06, 4), T(-0.70 + 0.35 * i, 0, z + h / 2))
    p.ekle('koyu', kutu(w + 0.02, 0.05, h + 0.02, 0.02, 1), T(0, 0, z + h / 2)); p.ekle('krom', boru([(-0.44, 0.12, z + h - 0.1), (-0.44, 0.12, z + h + 1.02), (0.44, 0.12, z + h + 1.02), (0.44, 0.12, z + h - 0.1)], 0.055, 0.16, 20, 7)); p.ekle('koyu', silindir(0.10, 0.74, 28, 0.03, 3), T(0, 0.12, z + h + 1.02, 0, 90))
    p.ekle('koyu', supur(yuvarla([(-0.34, -0.1, z + h), (-0.34, -0.1, z + h + 0.22), (0.34, -0.1, z + h + 0.22), (0.34, -0.1, z + h)], 0.14, 6), 0.06, 14))
    for s in (-1, 1):
        for y in (-0.26, 0.26):
            p.ekle('lastik', silindir(0.17, 0.13, 36, 0.03, 3), T(s * 0.74, y, 0.17, 0, 90))
    p.ekle('kor', levha(0.56, 0.86, 0.05, 0.10, 0.015, 2), T(0.44, -d / 2 - 0.12, z + h * 0.70, 0, 9)); p.ekle('ak', levha(0.36, 0.08, 0.02, 0.03, 0.004, 1), T(0.45, -d / 2 - 0.15, z + h * 0.74, 0, 9)); p.ekle('ak', levha(0.36, 0.08, 0.02, 0.03, 0.004, 1), T(0.47, -d / 2 - 0.15, z + h * 0.67, 0, 9)); return nesneye(p, mlz)


def buyutec(mlz, r=1.0):
    """Büyüteç; camı saydam, sapı sağ altta."""
    parcalar.seffaf(mlz, 'mercek2', (0.60, 0.78, 0.96), 0.05, 0.55); p = Parca('buyutec'); M = T(0, 0, 0, 0, 45 + 90)
    p.ekle('krom', halka(r, 0.115, 96, 18), T(0, 0, 0, ON)); p.ekle('mercek2', torna([(0, -0.10), (r * 0.6, -0.07), (r * 0.96, 0), (r * 0.6, 0.07), (0, 0.10)], 96, kapat=False), T(0, 0, 0, ON)); p.ekle('krom', silindir(0.12, 0.42, 36, 0.03, 2), M @ T(0, 0, r + 0.28)); p.ekle('laci', torna([(0, 0), (0.17, 0), (0.21, 0.06), (0.24, 0.7), (0.21, 1.42), (0.13, 1.54), (0, 1.56)], 48, kapat=False), M @ T(0, 0, r + 0.44)); return nesneye(p, mlz)


def firca(mlz):
    """Eşanjör fırçası: ahşap sap, çelik kıllar. Yatık durur."""
    p = Parca('firca'); p.ekle('mese', levha(2.9, 0.50, 0.26, 0.20, 0.09, 4), T(-0.35, 0, 0, 90)); p.ekle('mese', levha(1.35, 0.62, 0.28, 0.16, 0.08, 4), T(1.15, 0, 0, 90))
    for i in range(9):
        for j in range(4):
            p.ekle('pirinc', silindir(0.045, 0.44, 12, 0.02, 1), T(0.60 + 0.138 * i, -0.21 + 0.14 * j, 0.34, 4 * (j - 1.5), 3 * (i - 4)))
    return nesneye(p, mlz)


def altlik(mlz, w=4.6, d=1.9):
    """Parçaların dizildiği lacivert çalışma örtüsü."""
    p = Parca('altlik'); p.ekle('laci', kalip(yuvarlak_dortgen(w, d, 0.18, 8), 0.07, 0.025, 3), T(0, 0, 0.035)); p.ekle('kor', kalip(yuvarlak_dortgen(w - 0.26, d - 0.26, 0.10, 6), 0.012, 0.004, 1), T(0, 0, 0.073)); p.ekle('laci', kalip(yuvarlak_dortgen(w - 0.32, d - 0.32, 0.08, 6), 0.014, 0.004, 1), T(0, 0, 0.076)); return nesneye(p, mlz)


def kat_plani(mlz):
    """Dört odalı kat planı; her odanın zemini ayarlanan sıcaklığın renginde."""
    p = Parca('kat_plani'); W, H, h, k = 6.4, 4.6, 0.62, 0.13; x1, y1 = 0.55, 0.25; T_ = []
    p.ekle('gri', kutu(W + 0.3, H + 0.3, 0.12, 0.04, 2), T(0, 0, 0.06))
    for ad, c in (('kat21', (0.90, 0.24, 0.05)), ('kat20', (0.94, 0.52, 0.22)), ('kat18', (0.20, 0.48, 0.84)), ('kat16', (0.09, 0.27, 0.62))):
        m = bpy.data.materials.new(ad); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = 0.5; mlz[ad] = m
    for ad, xa, xb, ya, yb, t in (('kat21', -W / 2, x1, -H / 2, y1, '21°'), ('kat20', x1, W / 2, -H / 2, y1, '20°'), ('kat18', -W / 2, x1 - 1.0, y1, H / 2, '18°'), ('kat16', x1 - 1.0, W / 2, y1, H / 2, '16°')):
        p.ekle(ad, kutu(xb - xa, yb - ya, 0.05, 0.004, 1), T((xa + xb) / 2, (ya + yb) / 2, 0.145)); T_.append((t, (xa + xb) / 2, (ya + yb) / 2))
    for xa, ya, xb, yb in ((-W / 2, -H / 2, W / 2, -H / 2), (-W / 2, H / 2, W / 2, H / 2), (-W / 2, -H / 2, -W / 2, H / 2), (W / 2, -H / 2, W / 2, H / 2), (-W / 2, y1, -1.5, y1), (-0.6, y1, 1.5, y1), (2.4, y1, W / 2, y1), (x1, -H / 2, x1, -0.9), (x1 - 1.0, 1.2, x1 - 1.0, H / 2)):
        p.ekle('ak', kutu(abs(xb - xa) + k, abs(yb - ya) + k, h, 0.03, 2), T((xa + xb) / 2, (ya + yb) / 2, 0.12 + h / 2))
    g = nesneye(p, mlz)
    for t, x, y in T_:
        o = yazi3d(mlz, t, 0.86, 0.05, 'ak', 0.012); o.matrix_world = T(x + 0.08, y - 0.30, 0.20); o.parent = g
    return g


def dis_sensor(mlz):
    """Dış duvara bağlı küçük sıcaklık sensörü."""
    p = Parca('dis_sensor'); w, h = 2.5, 3.1
    for j in range(7):
        for i in range(4):
            x = -w / 2 + 0.31 + 0.625 * i + (0.31 if j % 2 else 0)
            if x < w / 2 - 0.02:
                p.ekle(('mese', 'turuncu')[(i * 3 + j) % 5 == 0], kutu(0.58, 0.40, 0.385, 0.03, 2), T(min(x, w / 2 - 0.29), 0.1, 0.22 + 0.44 * j))
    p.ekle('sayfa', kutu(w, 0.34, h, 0.03, 2), T(0, 0.13, h / 2)); p.ekle('ak', levha(1.05, 1.45, 0.42, 0.16, 0.07, 4), T(0, -0.32, 1.72)); p.ekle('gri', levha(0.72, 0.05, 0.02, 0.02, 0.004, 1), T(0, -0.535, 1.42)); p.ekle('gri', levha(0.72, 0.05, 0.02, 0.02, 0.004, 1), T(0, -0.535, 1.30)); p.ekle('su', silindir(0.11, 0.04, 32, 0.012, 2), T(0, -0.54, 2.02, ON)); p.ekle('koyu', boru([(0, -0.30, 1.02), (0, -0.30, 0.5), (0.0, 0.0, 0.06)], 0.06, 0.2, 16)); return nesneye(p, mlz)


def yalitimli_boru(mlz, uz=5.2):
    """Bakır boru; ortası gri yalıtım kılıfında."""
    _sular(mlz); p = Parca('yalitimli_boru'); p.ekle('bakir', silindir(0.24, uz, 48, 0.02, 2), T(0, 0, 0.56, 0, 90)); p.ekle('sunger', silindir(0.54, uz * 0.60, 64, 0.06, 4), T(-0.1, 0, 0.56, 0, 90))
    for x in (-uz * 0.20 - 0.1, uz * 0.20 - 0.1, -0.1):
        p.ekle('kor', silindir(0.555, 0.16, 64, 0.02, 2), T(x, 0, 0.56, 0, 90))
    for s in (-1, 1):
        p.ekle('pirinc', silindir(0.34, 0.40, 6, 0.04, 2), T(s * uz * 0.44, 0, 0.56, 0, 90))
    return nesneye(p, mlz)


def gaz_vanasi(mlz):
    """Küresel gaz vanası: sarı boru, sarı kol; kol boruya dik (kapalı)."""
    p = Parca('gaz_vanasi'); z = 0.95
    p.ekle('sari', silindir(0.26, 4.4, 48, 0.02, 2), T(0, 0, z, 0, 90)); p.ekle('pirinc', torna([(0, -0.78), (0.36, -0.78), (0.40, -0.70), (0.40, -0.44), (0.52, -0.34), (0.58, 0), (0.52, 0.34), (0.40, 0.44), (0.40, 0.70), (0.36, 0.78), (0, 0.78)], 72, kapat=False), T(0, 0, z, 0, 90))
    for s in (-1, 1):
        p.ekle('pirinc', silindir(0.46, 0.34, 6, 0.05, 3), T(s * 0.86, 0, z, 0, 90))
    M = T(0, 0, z, ON); p.ekle('pirinc', silindir(0.20, 0.5, 36, 0.03, 2), M @ T(0, 0, 0.68)); p.ekle('kor', kutu(0.46, 2.3, 0.14, 0.06, 4), M @ T(0, 0.74, 0.94)); p.ekle('kor', kutu(0.46, 0.34, 0.36, 0.07, 4), M @ T(0, 1.78, 0.84)); p.ekle('krom', silindir(0.17, 0.16, 6, 0.02, 2), M @ T(0, 0, 1.06)); return nesneye(p, mlz)


def okcuk(mlz, m, a, b, r=0.075, bas=0.20):
    p = Parca('okcuk'); parcalar.ok3(p, m, a, b, r, bas); return nesneye(p, mlz)


def kesik_hat(mlz, a, b, n=9, renk='gri', bos=()):
    """İki nesne arasındaki sinyal: küçük küreler; bos: eksik olanlar."""
    p = Parca('kesik_hat')
    for i in range(n):
        if i not in bos:
            t = i / (n - 1); p.ekle(renk, kure(0.085, 14, 24), T(*[u + (v - u) * t for u, v in zip(a, b)]))
    return nesneye(p, mlz)


def donen_ok(mlz, R=1.0, renk='kor', kal=0.075):
    """Dönüş yönü: iki yarım yay ve uçları."""
    p = Parca('donen_ok')
    for s in (0, 180):
        _yay(p, renk, R, s + 12, s + 140, kal, T()); a = rad(s + 146); p.ekle(renk, silindir(kal * 2.6, kal * 5, 36, 0.02, 2, r2=0.02), T(R * cos(a), 0, R * sin(a), 0, -(s + 146)) @ T(0, 0, kal * 1.4))
    return nesneye(p, mlz)


def _d(mlz, x, y, z, s, ad):
    return yerlestir(damla(mlz, s, ad), x, y, z)


# ------------------------------------------------------------------ B · arıza belirtileri
def ariza_su_eksiltiyor(mlz, n):
    otur(petek(mlz), -0.75, 0.6, 8, boy=3.0, z=0.42); yerlestir(birikinti(mlz), 1.02, -0.35, 0.01, 0, 0, 10, 0.62); _d(mlz, 1.02, -0.05, 0.95, 0.20, 'd1'); _d(mlz, 1.02, -0.10, 0.50, 0.14, 'd2'); otur(gosterge(mlz, 0.6), 2.05, -1.25, -12, boy=2.5, rx=-7)


def ariza_basinc_yukseltiyor(mlz, n):
    otur(gosterge(mlz, 3.4), -0.95, 0.5, 11, boy=4.1, rx=-4); otur(parcalar.emniyet(mlz), 1.55, -0.55, -10, boy=2.5, z=0.75); _d(mlz, 1.55, -0.75, 0.42, 0.18, 'd1'); yerlestir(birikinti(mlz), 1.55, -0.75, 0.01, 0, 0, 0, 0.56)


def ariza_ses_yapiyor(mlz, n):
    cihaz(n, mlz, 0, 0.5, 8, 0.46)
    for s in (-1, 1):
        dalga(mlz, yon=s).matrix_world = T(s * 1.05, 0.1, ZEMIN + 1.95, 0, 0, 0, 1.12)


def ariza_calisip_duruyor(mlz, n):
    cihaz(n, mlz, -1.05); otur(alev3d(mlz), 0.98, -0.75, -8, boy=1.95, rx=-5); otur(alev3d(mlz, True), 2.10, -1.25, -14, boy=1.55, rx=-5)


def ariza_atesleme_yapmiyor(mlz, n):
    otur(parcalar.atesleme(mlz), -0.55, 0.4, 14, boy=4.3); yerlestir(isaret(mlz, 'carpi'), 1.55, -0.95, 0, -8, 0, -13, 1.08)


def ariza_reset_istiyor(mlz, n):
    cihaz(n, mlz, -0.9, panel='reset'); yerlestir(isaret(mlz, 'reset'), 1.42, -0.98, 0, -8, 0, -13, 1.12)


def ariza_su_akitiyor(mlz, n):
    cihaz(n, mlz, -0.25, 0.4, 10, 0.40, z=1.15); yerlestir(birikinti(mlz), 0.15, -0.45, 0.01, 0, 0, 8, 1.12); _d(mlz, 0.22, -0.42, 0.90, 0.20, 'd1'); _d(mlz, 0.22, -0.44, 0.42, 0.14, 'd2'); _d(mlz, -0.35, -0.38, 0.66, 0.15, 'd3'); otur(uyari(mlz), 2.02, -0.9, -13, boy=1.7, rx=-7)


def ariza_gec_isitiyor(mlz, n):
    otur(petek(mlz, 'ilik'), -0.62, 0.6, 8, boy=3.25, z=0.14); yerlestir(saat(mlz, 1.25, 10, 40), 1.72, -1.0, 0, -8, 0, -13, 0.94)


def ariza_fazla_gaz_yakiyor(mlz, n):
    otur(sayac(mlz), -1.18, 0.45, 14, boy=3.5); otur(sutunlar_artan(mlz), 1.50, -0.65, -10, boy=2.75)


def sutunlar_artan(mlz):
    """Soldan sağa yükselen sütunlar ve ok: artan tüketim."""
    p = Parca('artan'); boylar = (0.80, 1.18, 1.62, 2.12); x0 = -1.05
    for i, (h, renk) in enumerate(zip(boylar, ('sari', 'turuncu', 'turuncu', 'kor'))):
        p.ekle(renk, kutu(0.56, 0.56, h, 0.09, 5), T(x0 + 0.70 * i, 0, h / 2))
    ok(p, 'laci', [(x0 - 0.1, 0, boylar[0] + 0.45), (x0 + 0.75, 0, boylar[1] + 0.42), (x0 + 1.42, 0, boylar[2] + 0.44), (x0 + 1.95, 0, boylar[3] + 0.52)], 0.08, 0.22); return nesneye(p, mlz)


def ariza_hata_kodu_veriyor(mlz, n):
    otur(buyuk_ekran(mlz, 'kod'), -0.30, 0.3, 11, en=5.0, z=0.05); otur(uyari(mlz), 1.95, -1.25, -13, boy=1.75, rx=-7)


def ariza_alev_algilamiyor(mlz, n):
    otur(parcalar.iyon(mlz), -0.35, 0.4, 6, en=5.0, z=0.05); yerlestir(isaret(mlz, 'carpi'), 1.85, -1.1, 0, -8, 0, -13, 0.96)


def ariza_devreye_girmiyor(mlz, n):
    cihaz(n, mlz, -1.0, panel='kapali'); yerlestir(oda_termostati(mlz, '23'), 1.40, -1.0, 0, -7, 0, -13, 1.04)


def ariza_surekli_kapaniyor(mlz, n):
    cihaz(n, mlz, -0.9, panel='kapali'); yerlestir(isaret(mlz, 'guc'), 1.42, -0.98, 0, -8, 0, -13, 1.12)


def ariza_sicak_su_dalgali(mlz, n):
    otur(dus(mlz), -0.35, 0.2, 6, boy=4.5); yerlestir(termometre(mlz, 0.55), 2.15, -0.9, 0, -7, 0, -12, 0.86)


def ariza_dusuk_basincta_calismiyor(mlz, n):
    otur(gosterge(mlz, 0.3), -0.75, 0.5, 11, boy=4.1, rx=-4); otur(kilit(mlz), 1.72, -0.95, -14, boy=2.35)


def ariza_yuksek_basinca_cikiyor(mlz, n):
    otur(parca(n, 'tank'), -1.35, 0.5, 14, boy=4.2); otur(gosterge(mlz, 3.7), 1.15, -0.85, -11, boy=3.2, rx=-6)


def ariza_peteklerin_tamamini_isitmiyor(mlz, n):
    for x, y, d in ((-1.45, 2.6, 'sicak'), (-0.15, 0.9, 'sicak'), (1.25, -0.8, 'soguk')):
        otur(petek(mlz, d), x, y, 14, en=2.9, z=0.10)
    yerlestir(kar(mlz), 2.75, -2.1, 0, -8, 0, -10, 0.62)


def ariza_kisa_araliklarla_calisiyor(mlz, n):
    yerlestir(saat(mlz, 1.25, 10, 9), -1.35, 0.7, 0, -7, 0, 12, 1.42)
    for i, (x, y, b) in enumerate(((0.55, 0.30, 2.2), (1.45, -0.15, 1.55), (2.25, -0.60, 1.9), (3.0, -1.0, 1.3))):
        otur(alev3d(mlz, i % 2 == 1), x, y, -8, boy=b, rx=-4)


def ariza_pompa_sesi(mlz, n):
    otur(parca(n, 'pompa'), 0, 0.4, 16, boy=3.5)
    for s in (-1, 1):
        dalga(mlz, yon=s).matrix_world = T(s * 1.55, 0.0, ZEMIN + 1.7, 0, 0, 0, 1.12)


def ariza_suyu_isitmadan_devreden_cikiyor(mlz, n):
    otur(renkli_musluk(mlz, False), -0.55, 0.35, 7, boy=3.75); otur(alev3d(mlz, True), 1.72, -0.95, -12, boy=2.0, rx=-5)


def ariza_sicak_suya_gecmiyor(mlz, n):
    otur(parcalar.vana(mlz), -0.70, 0.4, 14, boy=3.9); yerlestir(kar(mlz), 1.62, -0.98, 0, -8, 0, -13, 1.12)


def ariza_ekranda_hata_gosteriyor(mlz, n):
    otur(buyuk_ekran(mlz, 'uyari'), -0.72, 0.45, 12, en=4.7, z=0.05); yerlestir(telefon(mlz, 'panel'), 1.78, -1.0, 0.02, -7, 0, -13, 0.98)


def ariza_elektrik_almiyor(mlz, n):
    cihaz(n, mlz, -1.25, 0.8, panel='kapali'); otur(priz(mlz), 1.45, 0.25, -10, boy=2.15); otur(fis(mlz), 0.75, -1.35, -14, s=0.72)


def ariza_sigorta_attiriyor(mlz, n):
    otur(sigorta_kutusu(mlz), -0.45, 0.45, 10, en=4.4); yerlestir(isaret(mlz, 'simsek'), 1.95, -1.0, 0, -8, 0, -13, 1.02)


def ariza_alevi_kesiyor(mlz, n):
    for x, y, b, s in ((-1.95, 0.35, 3.2, False), (-0.05, 0.05, 2.25, False), (1.35, -0.25, 1.50, False), (2.35, -0.50, 1.0, True)):
        otur(alev3d(mlz, s), x, y, 6, boy=b, rx=-4)


def ariza_asiri_isiniyor(mlz, n):
    cihaz(n, mlz, -0.95, panel='sicak'); yerlestir(sicak_termometre(mlz), 1.62, -0.95, 0, -7, 0, -12, 0.96); buhar(mlz).matrix_world = T(0.56, -0.2, ZEMIN + 2.75, 0, 0, 0, 0.78)


def sicak_termometre(mlz):
    return termometre({**mlz, 'su': mlz['kor']}, 0.94)


def ariza_donma_korumasina_geciyor(mlz, n):
    otur(pencere(mlz, 'kar'), 1.42, 0.75, -9, boy=3.7); cihaz(n, mlz, -1.05, 0.35, 11, 0.42, panel='kar'); yerlestir(kar(mlz), 0.72, -1.35, 0, -8, 0, -10, 0.80)


def ariza_yaz_modunda_petekleri_isitiyor(mlz, n):
    otur(petek(mlz, 'sicak'), -0.55, 0.5, 8, boy=3.25, z=0.14); yerlestir(gunes(mlz), 1.72, -1.05, 0, -6, 0, -13, 0.98)


def ariza_oda_termostatina_tepki_vermiyor(mlz, n):
    yerlestir(oda_termostati(mlz, '23'), -2.45, -0.4, 0, -7, 0, 14, 1.08); cihaz(n, mlz, 2.15, 0.6, -10, 0.43, panel='bekleme'); kesik_hat(mlz, (-1.18, -0.3, ZEMIN + 1.55), (1.12, -0.1, ZEMIN + 1.55), 11, 'gri', (4, 5, 6)); otur(isaret(mlz, 'carpi'), -0.03, -0.35, 0, boy=0.86, z=1.12)


def ariza_uzun_sure_kapali_kaldiktan_sonra_calismiyor(mlz, n):
    cihaz(n, mlz, -1.2, 0.8, panel='basinc'); yerlestir(yaprak_takvim(mlz, 'ekim'), 1.32, -0.7, 0, 0, 0, -13, 1.0)


def ariza_musluk_kapaninca_calismaya_devam_ediyor(mlz, n):
    cihaz(n, mlz, -1.55, 0.8, panel='su'); otur(alev3d(mlz), 0.12, -1.05, 4, boy=1.35, rx=-5); otur(kapali_musluk(mlz), 1.95, -0.25, -46, boy=2.7)


def ariza_sicak_su_cok_sicak_geliyor(mlz, n):
    otur(renkli_musluk(mlz, True), -0.55, 0.35, 7, boy=3.75); yerlestir(sicak_termometre(mlz), 1.85, -0.95, 0, -7, 0, -12, 0.92); buhar(mlz).matrix_world = T(-2.12, -0.5, ZEMIN + 1.62, 0, 0, 0, 0.74)


def ariza_fani_surekli_calisiyor(mlz, n):
    otur(parca(n, 'fan'), -0.65, 0.4, 14, boy=3.7); donen_ok(mlz, 1.0).matrix_world = T(-0.65, -1.35, ZEMIN + 1.9, 0, 0, 14, 1.0); yerlestir(saat(mlz, 1.25, 10, 9), 1.78, -1.15, 0, -8, 0, -13, 0.80)


def ariza_pompasi_surekli_calisiyor(mlz, n):
    otur(pencere(mlz, 'gece'), 1.55, 0.95, -9, boy=3.55); otur(parca(n, 'pompa'), -0.95, 0.0, 15, boy=3.2); donen_ok(mlz, 0.80).matrix_world = T(-0.52, -1.75, ZEMIN + 1.66, 0, 0, 15, 1.0)


# ------------------------------------------------------------------ A · bakım
def bakim_nasil_yapilir(mlz, n):
    acik_cihaz(n, mlz, -1.15, 0.6, 12, 0.44); otur(pano(mlz), 1.45, 0.35, -13, boy=2.9, rx=-9); otur(firca(mlz), 1.0, -1.35, -10, en=2.3)


def bakimin_onemi(mlz, n):
    cihaz(n, mlz, -0.98); yerlestir(rozet(mlz, 0.98), 1.45, -0.95, 0, -8, 0, -13, 1.10); otur(para(mlz), 0.55, -1.5, 8, boy=1.0, rx=-9)


def bakimsiz_sorunlar(mlz, n):
    cihaz(n, mlz, -0.75, 0.5, 11, 0.40, panel='uyari', z=1.05); yerlestir(birikinti(mlz), -0.35, -0.35, 0.01, 0, 0, 8, 0.95); _d(mlz, -0.28, -0.32, 0.78, 0.18, 'd1'); _d(mlz, -0.28, -0.34, 0.36, 0.13, 'd2'); otur(kavanoz(mlz, True), 1.65, -0.75, -12, boy=2.2)


def servis_gelmeden_once(mlz, n):
    yerlestir(telefon(mlz, 'panel'), -1.75, 0.0, 0.02, -7, 0, 16, 1.16); otur(gosterge(mlz, 1.4), 0.42, 0.25, 3, boy=3.3, rx=-6); otur(pano(mlz), 2.35, -0.35, -15, boy=2.9, rx=-9)


def bakim_revizyon_farki(mlz, n):
    otur(canta(mlz), -1.45, 0.55, 16, en=2.5); otur(firca(mlz), -1.35, -1.15, 8, en=1.9); otur(altlik(mlz, 3.7, 3.0), 1.45, 0.10, -8)
    otur(parca(n, 'pompa'), 0.62, 0.35, 8, boy=2.15, z=0.08); otur(parca(n, 'fan'), 2.15, 0.45, 6, boy=2.55, z=0.08); otur(parca(n, 'plaka'), 1.35, -1.05, -2, en=1.7, z=0.08)


# ------------------------------------------------------------------ A · kullanım
def kullanim_nasil_acilir(mlz, n):
    cihaz(n, mlz, -0.9); yerlestir(isaret(mlz, 'guc', 'yesil'), 1.42, -0.98, 0, -8, 0, -13, 1.12)


def kullanim_nasil_kapatilir(mlz, n):
    cihaz(n, mlz, -1.15, 0.9, panel='kapali'); otur(gaz_vanasi(mlz), 1.45, -0.85, -12, en=3.3)


def kullanim_kis_modu(mlz, n):
    otur(pencere(mlz, 'kar'), 0.35, 1.45, 3, boy=3.75); cihaz(n, mlz, -1.55, 0.35, 12, 0.40, panel='kis'); otur(petek(mlz, 'sicak'), 1.62, -0.45, -9, en=2.7, z=0.08)


def kullanim_yaz_modu(mlz, n):
    cihaz(n, mlz, -1.3, 0.7, panel='yaz'); otur(renkli_musluk(mlz, True), 1.15, 0.0, -6, boy=2.6); yerlestir(gunes(mlz), 2.35, 1.0, 1.75, -6, 0, -10, 0.74)


def kullanim_basinc_kontrol(mlz, n):
    cihaz(n, mlz, -1.35, 0.9, 12, 0.42); otur(gosterge(mlz, 1.5), 0.95, -0.55, -8, boy=3.3, rx=-6); yerlestir(rozet(mlz, 0.6), 2.55, -1.35, 0, -8, 0, -13, 1.0)


def kullanim_basinc_ayari(mlz, n):
    otur(parcalar.doldurma(mlz), -0.95, 0.1, 8, en=4.1, z=0.1); otur(gosterge(mlz, 1.5), 1.75, -0.95, -12, boy=2.9, rx=-7)


def kullanim_sicaklik_ayari(mlz, n):
    otur(buyuk_ekran(mlz, 'isitma'), -0.05, 0.2, 10, en=5.6, z=0.05)


def kullanim_petek_sicakligi(mlz, n):
    otur(petek(mlz, 'sicak'), -0.70, 0.7, 8, boy=3.2, z=0.14); otur(trv(mlz), 1.45, -1.05, -14, en=2.5)


def kullanim_oda_termostati(mlz, n):
    yerlestir(oda_termostati(mlz, '21'), -0.75, 0.25, 0, -7, 0, 12, 1.55); cihaz(n, mlz, 1.95, 0.4, -12, 0.33)


def kullanim_ekonomik(mlz, n):
    otur(sutunlar(mlz), -0.85, 0.55, 13, boy=3.7); yerlestir(oda_termostati(mlz, '21'), 1.62, -0.95, 0, -7, 0, -13, 0.98)


def kullanim_uzun_sure(mlz, n):
    otur(bavul(mlz), -0.95, 0.35, 15, boy=4.0); yerlestir(oda_termostati(mlz, '12'), 1.48, -0.9, 0, -7, 0, -13, 1.10)


def kullanim_donma(mlz, n):
    otur(pencere(mlz, 'kar'), -1.15, 0.95, 9, boy=3.75); otur(yalitimli_boru(mlz), 0.45, -0.75, -8, en=4.3); yerlestir(kar(mlz), 2.35, 0.35, 0, -8, 0, -13, 0.95)


def kullanim_bakim_zamani(mlz, n):
    yerlestir(yaprak_takvim(mlz, 'eylul'), -0.75, 0.35, 0, 0, 0, 10, 1.30); otur(canta(mlz), 1.70, -1.05, -14, en=2.0)


def kullanim_surekli_acik(mlz, n):
    cihaz(n, mlz, -0.95, panel='tasarruf'); yerlestir(saat(mlz, 1.25, 10, 9), 1.50, -0.98, 0, -8, 0, -13, 0.98)


def kullanim_gece(mlz, n):
    otur(pencere(mlz, 'gece'), -0.85, 0.7, 10, boy=4.0); yerlestir(oda_termostati(mlz, '18'), 1.55, -0.95, 0, -7, 0, -13, 1.08)


def kullanim_yazin(mlz, n):
    otur(pencere(mlz, 'gunes'), 1.35, 0.85, -9, boy=3.8); cihaz(n, mlz, -1.05, 0.2, 11, 0.42, panel='yaz')


def kullanim_basinc_okunur(mlz, n):
    otur(gosterge(mlz, 1.5), 0, 0, 0, boy=4.4, rx=-3)
    for ad, x, z, m in (('dusuk', -2.45, 2.05, 'gri'), ('normal', -2.05, 4.02, 'yesil'), ('yuksek', 2.45, 2.05, 'kor')):
        dokulu(mlz, f'pul-{ad}', f'pul-{ad}', 0.35, 0, 0.4); p = Parca(f'pul_{ad}'); p.ekle(m, levha(1.52, 0.56, 0.16, 0.16, 0.045, 4)); p.ekle(f'pul-{ad}', yuz(1.42, 0.46, 0.12, 6), T(0, -0.083, 0)); nesneye(p, mlz).matrix_world = T(x, -0.5, ZEMIN + z)


def kullanim_ekran_sembolleri(mlz, n):
    otur(buyuk_ekran(mlz, 'simgeler'), -0.05, 0.2, 10, en=5.6, z=0.05)


def kullanim_su_basinci(mlz, n):
    otur(gosterge(mlz, 1.2), -1.55, 0.25, 9, boy=3.4, rx=-6); otur(gosterge(mlz, 2.0), 1.55, 0.0, -9, boy=3.4, rx=-6); yerlestir(kar(mlz), -2.55, -1.15, 0, -8, 0, 10, 0.62); yerlestir(isaret(mlz, 'alev'), 2.65, -1.35, 0, -8, 0, -12, 0.60)


def kullanim_sicak_su_ayari(mlz, n):
    otur(buyuk_ekran(mlz, 'su'), -0.85, 0.5, 12, en=4.5, z=0.05); otur(renkli_musluk(mlz, True), 1.95, -0.85, -9, boy=2.5)


def kullanim_yogusmali(mlz, n):
    cihaz(n, mlz, -0.85, 0.5, 11, 0.40, panel='tasarruf', z=1.05); otur(sutunlar(mlz), 1.55, -0.45, -12, boy=2.7); hortum(mlz, [(-0.62, 0.35, ZEMIN + 0.95), (-0.62, 0.1, ZEMIN + 0.55), (-0.25, -0.55, ZEMIN + 0.50), (-0.2, -0.95, ZEMIN + 0.42)], 0.09, 'gumus', 0.3); _d(mlz, -0.2, -1.02, 0.18, 0.11, 'd1'); yerlestir(birikinti(mlz), -0.15, -1.2, 0.01, 0, 0, 0, 0.34)


# ------------------------------------------------------------------ A · petek ve tesisat
def petek_nasil_calisir(mlz, n):
    otur(petek(mlz, 'ilik'), 0.0, 0.3, 6, boy=3.0, z=0.5); okcuk(mlz, 'kor', (-3.15, 0.1, ZEMIN + 3.02), (-2.25, 0.05, ZEMIN + 3.02), 0.10, 0.26); okcuk(mlz, 'su', (2.05, -0.05, ZEMIN + 0.92), (2.95, -0.05, ZEMIN + 0.92), 0.10, 0.26)
    buhar(mlz, (0.75, 1.0, 1.0, 0.75), 0.62).matrix_world = T(0, 0.2, ZEMIN + 3.85)


def petek_temizligi_nedir(mlz, n):
    P = otur(petek(mlz), -1.15, 0.95, 9, en=3.7, z=0.40); M = otur(makine(mlz), 1.45, -0.25, -10, boy=3.15); otur(kova(mlz), 2.75, -1.55, 0, boy=1.30); d, = yer(P, PETEK_DONUS); a, b, a1, b1 = yer(M, *MAKINE_AGIZ)
    hortum(mlz, [a, a1, (a1[0] - 0.45, a1[1] - 0.15, ZEMIN + 0.10), (d[0] - 0.55, d[1] - 1.0, ZEMIN + 0.10), (d[0] + 0.30, d[1] - 0.15, ZEMIN + 0.22), (d[0] + 0.26, d[1], d[2]), d], 0.085, 'kor', 0.34); hortum(mlz, [b, b1, (2.55, -1.85, ZEMIN + 1.95), (2.80, -1.55, ZEMIN + 1.55), (2.80, -1.50, ZEMIN + 1.0)], 0.085, 'su', 0.34)


def petek_isinmiyor(mlz, n):
    otur(petek(mlz, 'soguk'), -0.62, 0.6, 8, boy=3.25, z=0.14); yerlestir(isaret(mlz, 'soru'), 1.72, -1.0, 0, -8, 0, -13, 1.08)


def petek_ustten_soguk(mlz, n):
    otur(petek(mlz, 'ust'), -0.35, 0.5, 8, boy=3.4, z=0.14)
    parcalar.seffaf(mlz, 'hava_kabarcigi', (0.36, 0.62, 0.96), 0.34, 0.85); p = Parca('kabarcik')
    for x, z, r in ((-0.6, 4.05, 0.15), (-0.1, 4.28, 0.21), (0.45, 4.03, 0.13), (0.88, 4.32, 0.16), (-1.15, 4.22, 0.12)):
        p.ekle('hava_kabarcigi', kure(r, 32, 48), T(x, 0.3, z))
    nesneye(p, mlz).matrix_world = T(0, 0, ZEMIN); yerlestir(kar(mlz), 1.95, -1.05, 0, -8, 0, -13, 0.85)


def petek_alttan_soguk(mlz, n):
    otur(petek(mlz, 'alt'), -0.62, 0.55, 8, boy=3.3, z=0.14); otur(kavanoz(mlz, True), 1.75, -0.95, -12, boy=2.15)


def petek_yarim_isinir(mlz, n):
    otur(petek(mlz, 'yari'), 0, 0.2, 7, en=5.0, z=0.12)


def petek_hava_alma(mlz, n):
    otur(petek(mlz, 'ust'), -0.85, 0.9, 9, boy=3.3, z=0.14); otur(parcalar.purjor(mlz), 1.72, -0.75, -8, boy=3.3)


def petek_temizlik_belirtileri(mlz, n):
    otur(petek(mlz, 'alt'), -1.0, 0.75, 9, en=3.7, z=0.12); otur(kavanoz(mlz, True), 1.05, -0.65, -6, boy=2.3); yerlestir(saat(mlz, 1.25, 11, 20), 2.55, 0.15, 0, -8, 0, -14, 0.76)


def kalorifer_tesisati(mlz, n):
    M = cihaz(n, mlz, -1.95, 0.6, 9, 0.36, z=1.30, panel='kis'); P = otur(petek(mlz, 'ilik'), 1.45, 0.35, -5, en=3.4, z=0.75); z0 = ZEMIN + 0.16; q = lambda ad: M @ T(kombi.BAG_X[ad], kombi.BAG_Y, -3.55).to_translation(); v, r = yer(P, PETEK_VANA, PETEK_DONUS)  # noqa: E731
    g, d = q('gidis'), q('donus'); hortum(mlz, [(g.x, g.y, z0), (g.x, -0.95, z0), (v[0] - 0.12, -0.95, z0), (v[0] - 0.12, v[1] + 0.05, z0), (v[0] - 0.12, v[1] + 0.05, v[2] - 0.02)], 0.095, 'kor', 0.25); hortum(mlz, [(d.x, d.y, z0), (d.x, -1.45, z0), (r[0] + 0.32, -1.45, z0), (r[0] + 0.32, r[1], z0), (r[0] + 0.32, r[1], r[2]), r], 0.095, 'su', 0.25)


def sirkulasyon_pompasi(mlz, n):
    otur(parca(n, 'pompa'), 0, 0.3, 14, boy=3.6); donen_ok(mlz, 0.98).matrix_world = T(0.12, -1.65, ZEMIN + 1.78, 0, 0, 14, 1.0)


def tesisat_suyu(mlz, n):
    otur(kavanoz(mlz), -1.25, 0.3, 0, boy=3.3); otur(kavanoz(mlz, True), 1.25, -0.1, 0, boy=3.3)


def petek_verimli(mlz, n):
    otur(petek(mlz, 'sicak'), -0.62, 0.6, 8, boy=3.25, z=0.14); yerlestir(rozet(mlz, 0.98), 1.72, -1.0, 0, -8, 0, -13, 1.02)


def petek_vanalari(mlz, n):
    otur(trv(mlz), -1.45, 0.35, 8, boy=3.1); otur(ayar_vanasi(mlz), 1.95, -0.55, -6, boy=3.1)


def termostatik_vana(mlz, n):
    otur(trv(mlz), 0.0, 0.0, 14, boy=4.1)


def isinma_verimsiz(mlz, n):
    otur(ev(mlz), -0.85, 0.5, 16, boy=3.8); otur(sutunlar_artan(mlz), 1.62, -0.85, -12, boy=2.5)


# ------------------------------------------------------------------ A · enerji
def enerji_dogalgaz(mlz, n):
    otur(sayac(mlz), -1.18, 0.45, 14, boy=3.5); otur(sutunlar(mlz), 1.55, -0.65, -12, boy=2.75)


def enerji_termostat(mlz, n):
    yerlestir(oda_termostati(mlz, '21'), -0.80, 0.25, 0, -7, 0, 12, 1.62); yerlestir(saat(mlz, 1.25, 7, 0), 1.85, -1.05, 0, -8, 0, -13, 0.86)


def enerji_oda_bazli(mlz, n):
    otur(kat_plani(mlz), 0, 0, 14, en=6.0); return (0, 0, ZEMIN + 0.3), 18.5, -8, 46, 14.6


def enerji_kapasite(mlz, n):
    otur(ev(mlz, False), -0.85, 0.55, 16, boy=3.9); cihaz(n, mlz, 1.75, -0.45, -11, 0.33)


def enerji_dis_hava(mlz, n):
    otur(dis_sensor(mlz), -1.45, 0.35, 14, boy=3.6); otur(belge(mlz, 'belge-egri', 3.6, 2.74), 1.25, 0.05, -9, en=3.3, rx=-8); yerlestir(kar(mlz), -2.65, -0.95, 0, -8, 0, 14, 0.66)


def enerji_isi_kayiplari(mlz, n):
    M = T(0, 0.2, ZEMIN, 0, 0, 17, 1.18); ev(mlz).matrix_world = M; p = Parca('isi')
    for x, z, yon in ((-0.95, 2.72, -1), (0.42, 3.22, 1)):
        ok(p, 'kor', [(x, -0.3, z), (x - 0.20, -0.3, z + 0.28), (x + 0.10, -0.3, z + 0.62), (x + 0.02 * yon, -0.3, z + 0.92)], 0.07, 0.19)
    for s in (-1, 1):
        ok(p, 'kor', [(s * 1.42, -0.6, 0.85), (s * 1.72, -0.6, 1.07), (s * 2.02, -0.6, 0.77), (s * 2.36, -0.6, 0.89)], 0.07, 0.19)
    nesneye(p, mlz).matrix_world = T(0, 0, ZEMIN)


# ------------------------------------------------------------------ A · marka rehberleri (ortak kare)
def marka_rehberi(mlz, n):
    cihaz(n, mlz, -0.95); yerlestir(belge(mlz, 'belge-kilavuz', 1.80, 2.50), 1.42, -0.85, 0.02, -9, 0, -14, 1.02)


# ------------------------------------------------------------------ D · hizmet sayfaları (geniş)
def hizmet_kombi_tamirati(mlz, n):
    acik_cihaz(n, mlz, -1.25, 0.6, 12, 0.56, haric=('pompa',)); on_kapak(n, mlz, -3.35, 1.7, 22, 0.52); otur(altlik(mlz, 3.8, 2.3), 1.55, -0.85, -8); otur(parca(n, 'pompa'), 0.90, -0.65, 6, boy=2.35, z=0.08); otur(anahtar(mlz), 2.35, -1.35, -24, en=1.9, z=0.10); otur(canta(mlz), 3.15, 1.05, -14, en=2.7)
    return GENIS


def hizmet_kombi_bakimi(mlz, n):
    acik_cihaz(n, mlz, -1.25, 0.6, 12, 0.56, haric=('yanma',)); kombi.kapak_dolu(mlz); otur(altlik(mlz, 3.8, 2.3), 1.55, -0.85, -8); otur(parca(n, 'yanma'), 0.95, -0.55, 28, boy=2.35, z=0.08); otur(firca(mlz), 2.35, -1.35, -14, en=1.9, z=0.10)
    otur(gosterge(mlz, 1.5), 3.15, 0.85, -12, boy=2.9, rx=-7); on_kapak(n, mlz, -3.35, 1.7, 22, 0.52); return GENIS


def hizmet_kombi_revizyonu(mlz, n):
    acik_cihaz(n, mlz, -2.35, 0.8, 12, 0.56, haric=('fan', 'pompa', 'plaka', 'gazvalfi')); otur(altlik(mlz, 5.3, 3.1), 1.65, -0.45, -7)
    otur(parca(n, 'fan'), 0.25, 0.45, 10, boy=2.5, z=0.08); otur(parca(n, 'pompa'), 1.95, 0.25, 8, boy=2.15, z=0.08); otur(parca(n, 'gazvalfi'), 3.40, 0.05, 6, boy=1.7, z=0.08); otur(parca(n, 'plaka'), 0.75, -1.45, 4, en=1.9, z=0.08); otur(parcalar.vana(mlz), 2.65, -1.50, 6, boy=1.45, z=0.08); return GENIS


def hizmet_kombi_anakart_tamiri(mlz, n):
    otur(altlik(mlz, 5.9, 2.9), 1.45, -0.35, -5); otur(parca(n, 'anakart'), 1.45, 0.45, -5, en=5.3, rx=-14, z=0.10); yerlestir(multimetre(mlz), -2.95, 0.25, 0, -8, 0, 12, 1.12); otur(buyutec(mlz), 2.75, -1.15, -6, boy=2.6, rx=-18, z=0.10); return GENIS


def hizmet_petek_temizligi(mlz, n):
    P = otur(petek(mlz), -2.05, 0.95, 8, en=4.5, z=0.42); M = otur(makine(mlz), 1.55, 0.05, -10, boy=3.7); otur(kavanoz(mlz, True), 3.15, -1.05, -6, boy=1.9); otur(kavanoz(mlz), 4.05, 0.05, -6, boy=1.9); v, d = yer(P, PETEK_VANA, PETEK_DONUS); a, b, a1, b1 = yer(M, *MAKINE_AGIZ)
    hortum(mlz, [a, a1, (a1[0] - 0.55, a1[1] - 0.25, ZEMIN + 0.10), (d[0] - 0.55, d[1] - 1.1, ZEMIN + 0.10), (d[0] + 0.32, d[1] - 0.15, ZEMIN + 0.22), (d[0] + 0.28, d[1], d[2]), d], 0.095, 'kor', 0.36); hortum(mlz, [b, b1, (b1[0] - 0.5, b1[1] - 0.55, ZEMIN + 0.11), (v[0] + 0.3, -1.65, ZEMIN + 0.11), (v[0] - 0.42, -0.5, ZEMIN + 0.11), (v[0] - 0.30, v[1], ZEMIN + 0.3), (v[0] - 0.24, v[1], v[2]), v], 0.095, 'su', 0.36); return GENIS


def hizmet_kombi_ariza_tespiti(mlz, n):
    cihaz(n, mlz, -1.35, 0.7, 10, 0.50, panel='uyari'); otur(buyutec(mlz), 0.15, -1.35, -6, boy=2.6, rx=-10, z=0.02); otur(gosterge(mlz, 0.8), 2.15, 0.35, -8, boy=2.8, rx=-6); otur(pano(mlz), 4.05, 0.05, -16, boy=2.9, rx=-9); return GENIS


SAHNELER = {k.replace('_', '-'): v for k, v in list(globals().items()) if callable(v) and k.split('_')[0] in ('ariza', 'bakim', 'bakimin', 'bakimsiz', 'servis', 'kullanim', 'petek', 'kalorifer', 'sirkulasyon', 'tesisat', 'termostatik', 'isinma', 'enerji', 'marka', 'hizmet') and '_' in k}


def kadraj(kam, q, en, boy, dolu=(0.93, 0.90)):
    """Nesneler kareye sığsın: görüş açısını ve kaydırmayı nesnelerin çevresine göre kurar."""
    bpy.context.view_layer.update(); D = np.array(kam.matrix_world.inverted()); c = q @ D[:3, :3].T + D[:3, 3]; f = np.array([tuple(v) for v in kam.data.view_frame(scene=bpy.context.scene)]); w = (c[:, :2] / -c[:, 2:3] * -f[0, 2] - f[:, :2].min(0)) / (f[:, :2].max(0) - f[:, :2].min(0))
    (x0, y0), (x1, y1) = w.min(0), w.max(0); k = max((x1 - x0) / dolu[0], (y1 - y0) / dolu[1]); t = math.tan(kam.data.angle_y / 2)
    kam.data.angle_y = 2 * math.atan(t * k); o = en / boy
    # kaydırma, karenin uzun kenarına göredir
    kam.data.shift_x, kam.data.shift_y = ((x0 + x1) / 2 - 0.5) / k * (o if o < 1 else 1), ((y0 + y1) / 2 - 0.5) / k / (o if o > 1 else 1)


def ciz(ad, ornek, olcek):
    t = time.time(); mlz = {}; n = kombi.kur(esyalar.D['k'], True, mlz); malzeme_ekle(mlz)
    for x in n.values():
        x.hide_render = True
    once = set(bpy.data.objects); g = SAHNELER[ad](mlz, n) or IS_KAMERA; genis = g is GENIS
    yeni = [o for o in bpy.data.objects if o not in once and o.type in ('MESH', 'FONT') and not o.hide_render]; q = np.vstack([noktalar_tek(o) for o in yeni])
    esyalar.zemin(); studyo.studyo(); en, boy = (1200, 750) if genis else (800, 600); kam = studyo.kamera(*g, int(round(en * olcek)), int(round(boy * olcek))); kadraj(kam, q, en, boy, (0.94, 0.92) if genis else (0.93, 0.90))
    k = esyalar.D['cikti']; studyo.ciz(os.path.join(k, f'poster-sahne-{ad}.png'), ornek, esik=0.012); studyo.maske(os.path.join(k, f'maske-sahne-{ad}.png')); print(f'{ad}: {time.time() - t:.0f} sn', flush=True)


def noktalar_tek(o):
    bpy.context.view_layer.update()
    if o.type == 'MESH':
        a = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', a); a = a.reshape(-1, 3)
    else:
        a = np.array([tuple(k) for k in o.bound_box])
    M = np.array(o.matrix_world); return a @ M[:3, :3].T + M[:3, 3]


def main():
    if len(sys.argv) < 3:
        print(' '.join(SAHNELER)); return
    esyalar.D['k'] = sys.argv[1]; esyalar.D['cikti'] = os.environ.get('CIKTI', sys.argv[1]); adlar = list(SAHNELER) if sys.argv[2] == 'hepsi' else sys.argv[2].split(',')
    for ad in adlar:
        ciz(ad, int(sys.argv[3]) if len(sys.argv) > 3 else 144, float(sys.argv[4]) if len(sys.argv) > 4 else 1.0)


if __name__ == '__main__':
    main()
