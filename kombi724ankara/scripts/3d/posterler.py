# Yüksek kaliteli sabit görseller (Cycles): WebGL yokken ve ilk çizimde gösterilir.
#   python posterler.py <klasor> <ad> [ornek] [olcek]
# Adlar: golge (tarayıcı sahnesinin duvar gölgesi), kapali, gece, gece-kapak, gece-oda (ana ekran), acik, ayrik, sistem, sistem-mobil, makro-<hizmet> (tamir, bakim, revizyon, anakart, petek, ariza), parca-<ad> (esanjor, yanma, fan, gazvalfi, tank, pompa, plaka, anakart)
# Kamera değerleri src/js/3d/yerlesim.mjs içindeki GORUNUM ile aynıdır (poster ve 3D üst üste oturur).
import math
import os
import sys
import time

import bpy

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kombi  # noqa: E402
import studyo  # noqa: E402

KLASOR, AD = sys.argv[1], sys.argv[2]
ORNEK = int(sys.argv[3]) if len(sys.argv) > 3 else 160
OLCEK = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0

DUVAR_Y = 1.63  # baca rozetinin dayandığı duvar: gölge burada tutulur

# Ayrılma yönleri (Blender ekseni; tarayıcıda x, z, -y olur)
AYRIK = {'tank': (-2.25, -0.55, 0.35), 'fan': (1.35, -1.3, 1.05), 'yanma': (0.15, -2.5, -0.05), 'esanjor': (0, -0.25, 0),
         'pompa': (1.75, -1.1, -0.15), 'plaka': (-1.95, -1.7, -0.35), 'gazvalfi': (0.05, -2.3, -0.25), 'anakart': (0.1, -1.7, -1.45)}
# Parça portreleri: (yatay, dikey, uzaklık çarpanı)
PORTRE = {'esanjor': (-34, 12, 1.0), 'yanma': (-42, 14, 1.0), 'fan': (-30, 10, 1.0), 'tank': (38, 8, 1.0), 'pompa': (-34, 12, 1.0), 'plaka': (-26, 27, 1.1), 'gazvalfi': (-32, 16, 1.04), 'anakart': (-24, 16, 1.0)}


def alev_isigi(guc=55, dil=True):
    """Yanma odasının sıcak ışığı. dil=False: brülör sökülmüş; alev çizilmez, yalnız ışığı kalır ve kapağın döküm yüzü görünür."""
    if dil:
        kombi.alevler()
    else:
        kombi.kapak_dolu(mlz)
    d = bpy.data.lights.new('alev', 'POINT')
    d.energy = guc; d.color = (1.0, 0.30, 0.05); d.shadow_soft_size = 0.35
    o = bpy.data.objects.new('alev', d)
    o.location = (kombi.E.x, kombi.E.y + 0.15, kombi.E.z)
    bpy.context.scene.collection.objects.link(o)
    return o


t = time.time()
mlz = {}
n = kombi.kur(KLASOR, True, mlz)
o = lambda v: int(round(v * OLCEK))  # noqa: E731
if AD == 'kapali':
    studyo.studyo(DUVAR_Y)
    studyo.kamera((0, 0, 3.95), 25, -30, 6, 25, o(1200), o(1500))
elif AD in ('gece', 'gece-kapak', 'gece-oda'):  # ana ekran: gece ışığında kombi, ayrı kapağı ve arkadaki oda
    n['tesisat'].hide_render = AD == 'gece-kapak'
    if AD == 'gece-kapak':
        for ad, x in n.items():
            x.hide_render = ad != 'kapak'
    else:
        n['kapak'].hide_render = True
        alev_isigi(150)
    studyo.gece()
    if AD == 'gece-oda':
        import oda  # noqa: E402
        oda.kur(mlz, KLASOR)
        for x in list(n.values()) + [bpy.data.objects['alevler']]:  # kombi görünmez, gölgesi ve ışığı duvarda kalır
            x.visible_camera = False
        L, R, UST, ALT = oda.CERCEVE
        h = UST + ALT
        studyo.kamera((0, 0, 3.7), 26, -22, -3, 2 * math.degrees(math.atan(h / 52)), o(1400 * (L + R) / h), o(1400), ((R - L) / 2 / h, (UST - ALT) / 2 / h))
    else:
        studyo.kamera((0, 0, 3.7), 26, -22, -3, 24, o(1200), o(1600))
elif AD == 'acik':
    n['kapak'].hide_render = True
    alev_isigi(); studyo.studyo(DUVAR_Y)
    studyo.isik('ic', (-1.5, -9, 5.0), (0.2, 0, 3.4), 3, 3, 240, (1, 0.98, 0.95))
    studyo.kamera((0, 0, 3.7), 26, -18, 6, 24, o(1400), o(1400))
elif AD == 'ayrik':
    n['kapak'].hide_render = True
    for ad, d in AYRIK.items():
        n[ad].location = [p + q for p, q in zip(n[ad].location, d)]
    n['tank'].rotation_euler = (0, 0, math.radians(-62)); n['plaka'].rotation_euler = (0, 0, math.radians(-14))
    alev_isigi(dil=False); studyo.studyo(DUVAR_Y)
    studyo.isik('ic', (-1.5, -11, 5.0), (0.2, 0, 3.4), 3, 3, 300, (1, 0.98, 0.95))
    studyo.kamera((-0.15, 0, 3.55), 29.5, -22, 9, 24, o(1400), o(1400))
elif AD in ('sistem', 'sistem-mobil'):
    import sistem  # noqa: E402
    n['kapak'].hide_render = True
    k = sistem.kur_sistem(mlz)
    TURUNCU, MAVI, ILIK, SOGUK = (0.80, 0.050, 0.003), (0.042, 0.157, 0.42), (0.90, 0.24, 0.07), (0.17, 0.40, 0.72)
    for ad, ob in k.items():
        if not ad.startswith('su_'):
            continue
        a = ad[3:]
        c = TURUNCU if a in ('gidis', 'gidis2', 'k_gidis', 'k_vana', 'k_sarmal') else MAVI if a in ('donus', 'donus2', 'k_donus', 'k_pompa') else SOGUK if 'soguk' in a else ILIK
        m = bpy.data.materials.new(ad)
        m.use_nodes = True
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = 0.32
        b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = 0.22
        ob.data.materials[0] = m
    k['su_k_plaka'].hide_render = True; k['su_akan'].hide_render = True
    sistem.petek_isisi(mlz)
    alev_isigi(); studyo.studyo(ortam=(0.42, 1.05), paneller=False)
    studyo.isik('oda', (-13, -20, 21), (3, 0, 0), 9, 9, 4300, (1, 0.985, 0.96))
    studyo.isik('oda2', (27, -15, 9), (6, 0, -2), 7, 12, 1600, (0.93, 0.96, 1))
    if AD == 'sistem':
        studyo.kamera((4.65, -0.6, -0.3), 67, -15, 10, 21, o(1600), o(1200))
    else:
        studyo.kamera((0.9, -0.6, -0.2), 66, -13, 10, 21.5, o(1080), o(1200))
elif AD.startswith('makro-'):  # hizmet kartları: sığ alan derinlikli yakın çekimler
    m = AD[6:]
    HEDEF = {  # hedef, uzaklık, yatay, dikey, fov, netlik noktası, diyafram
        'tamir': ((0.22, -0.6, 2.32), 9.0, -27, 11, 20, (1.2, -1.15, 2.35), 0.36),
        'bakim': ((0.12, -1.2, 4.80), 10.5, -36, 9, 20, (0.42, -2.5, 4.7), 0.32),
        'revizyon': ((0.35, 0, 4.35), 19.5, -30, 8, 22, (0.4, -2.2, 4.4), 0.5),
        'anakart': ((-0.15, -1.0, 0.86), 6.6, -31, 25, 18, (-0.55, -1.15, 0.8), 0.30),
        'petek': ((6.1, 0.5, -4.25), 16.5, -32, 13, 20, (4.9, 0.3, -3.9), 0.22),
        'ariza': ((0.1, -1.5, 0.78), 7.6, -29, 9, 18, (0.05, -1.62, 0.75), 0.30),
    }[m]
    if m == 'petek':
        import sistem  # noqa: E402
        k = sistem.kur_sistem(mlz)
        for x in list(n.values()) + [x for a, x in k.items() if a not in ('radyator', 'radyator2', 'baglanti', 'su_gidis', 'su_gidis2', 'su_donus', 'su_donus2')]:
            x.hide_render = True
        for a, c in (('su_gidis', (0.80, 0.050, 0.003)), ('su_gidis2', (0.80, 0.050, 0.003)), ('su_donus', (0.042, 0.157, 0.42)), ('su_donus2', (0.042, 0.157, 0.42))):
            q = bpy.data.materials.new(a); q.use_nodes = True
            b = q.node_tree.nodes['Principled BSDF']
            b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = 0.32
            k[a].data.materials[0] = q
        sistem.petek_isisi(mlz)
    elif m == 'anakart':
        for ad, x in n.items():
            x.hide_render = ad != 'anakart'
    elif m == 'revizyon':
        n['kapak'].hide_render = True
        for ad, d in AYRIK.items():
            n[ad].location = [p + q for p, q in zip(n[ad].location, d)]
        n['tank'].rotation_euler = (0, 0, math.radians(-62)); n['plaka'].rotation_euler = (0, 0, math.radians(-14))
        alev_isigi(dil=False)
    elif m != 'ariza':
        n['kapak'].hide_render = True
        alev_isigi(dil=m != 'bakim')
        if m == 'bakim':
            n['yanma'].location = [p + q for p, q in zip(n['yanma'].location, (0.10, -1.5, 0))]
            n['yanma'].rotation_euler = (0, 0, math.radians(-16)); n['fan'].location.z += 0.25
    studyo.studyo()
    if m == 'petek':
        studyo.isik('p1', (-2, -11, 5), (6.5, 0.5, -4.5), 5, 5, 1700, (1, 0.985, 0.96)); studyo.isik('p2', (15, -3, -2), (7, 0.5, -5), 2, 8, 900, (1, 0.40, 0.12))
    elif m in ('tamir', 'bakim', 'revizyon'):
        studyo.isik('ic', (-2.5, -9, 5.4), (0.2, 0, 3.4), 3, 3, 280, (1, 0.98, 0.95))
    h, uz, y, d, fov, net, f = HEDEF
    c = studyo.kamera(h, uz, y, d, fov, o(1200), o(900))
    c.data.dof.use_dof = True; c.data.dof.aperture_fstop = f; c.data.dof.aperture_blades = 9
    c.data.dof.focus_distance = (__import__('mathutils').Vector(net) - c.location).dot((__import__('mathutils').Vector(h) - c.location).normalized())
elif AD.startswith('parca-'):
    p = AD[6:]
    for ad, x in n.items():
        x.hide_render = ad != p
    ob = n[p]
    r = max((v.co.length for v in ob.data.vertices))
    # nesnenin görsel ortası
    ks = [ob.matrix_world @ v.co for v in ob.data.vertices]
    bpy.context.view_layer.update()
    ks = [ob.matrix_world @ v.co for v in ob.data.vertices]
    mn = [min(k[i] for k in ks) for i in range(3)]; mx = [max(k[i] for k in ks) for i in range(3)]
    orta = [(a + b) / 2 for a, b in zip(mn, mx)]
    r = max((k - __import__('mathutils').Vector(orta)).length for k in ks)
    y, d, c = PORTRE[p]
    fov = 22
    uz = r / math.sin(math.radians(fov / 2)) * 0.93 * c
    ob.location = [a - b for a, b in zip(ob.location, orta)]
    ob.location.z += 3.6
    if p == 'yanma':
        kombi.kapak_dolu(mlz)
    if p == 'esanjor':
        L = alev_isigi(dil=False); L.location = (0, 0.1, 3.6); L.data.energy = 30
    studyo.studyo()
    studyo.kamera((0, 0, 3.6), uz, y, d, fov, o(720), o(720))
elif AD == 'golge':
    studyo.studyo(DUVAR_Y)
    studyo.golge_dokusu(os.path.join(KLASOR, 'poster-golge.png'))
if AD == 'gece-oda':
    studyo.ciz(os.path.join(KLASOR, f'poster-{AD}.png'), ORNEK, saydam=False, esik=0.015)
elif AD != 'golge':
    studyo.ciz(os.path.join(KLASOR, f'poster-{AD}.png'), ORNEK, esik=0.012)
    studyo.maske(os.path.join(KLASOR, f'maske-{AD}.png'))
print(f'{AD}: {time.time() - t:.0f} sn')
