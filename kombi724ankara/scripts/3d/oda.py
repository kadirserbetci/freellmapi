# Ana ekranın gece odası: fayans duvar, pencereden Ankara manzarası, pencere altında radyatör. Kombinin kendisi ayrı katmandır.
import math
import os
import random
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sistem  # noqa: E402
import studyo  # noqa: E402
from geometri import T, Parca, kutu, nesneye  # noqa: E402

DUVAR = 1.63                       # fayansın yüzü
CERCEVE = (18.0, 13.0, 6.6, 7.4)   # kombinin orta noktasından sola, sağa, yukarı, aşağı (birim)
PX0, PX1, PZ0, PZ1 = 4.5, 12.1, 3.7, 13.4  # pencere boşluğu


def _mlz(ad, renk, puruz, metal=0.0, vernik=0.0, vp=0.1):
    m = bpy.data.materials.new(ad); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*renk, 1); b.inputs['Roughness'].default_value = puruz; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = vernik; b.inputs['Coat Roughness'].default_value = vp
    return m


def _fayans_mlz():
    """Karo karo hafif ton farkı ve ince dalga: ışık yüzeyde eşit yayılmaz."""
    m = _mlz('fayans', (0.27, 0.31, 0.37), 0.26, vernik=0.35, vp=0.12)
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    gi = nt.nodes.new('ShaderNodeNewGeometry'); rp = nt.nodes.new('ShaderNodeMapRange')
    rp.inputs['To Min'].default_value = 0.86; rp.inputs['To Max'].default_value = 1.12
    nt.links.new(gi.outputs['Random Per Island'], rp.inputs['Value'])
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1
    mx.inputs['A'].default_value = (0.27, 0.31, 0.37, 1)
    nt.links.new(rp.outputs[0], mx.inputs['B']); nt.links.new(mx.outputs['Result'], b.inputs['Base Color'])
    co = nt.nodes.new('ShaderNodeTexCoord'); tx = nt.nodes.new('ShaderNodeTexNoise'); bu = nt.nodes.new('ShaderNodeBump')
    tx.inputs['Scale'].default_value = 0.55; tx.inputs['Detail'].default_value = 3
    bu.inputs['Strength'].default_value = 0.10; bu.inputs['Distance'].default_value = 0.12
    nt.links.new(co.outputs['Object'], tx.inputs['Vector']); nt.links.new(tx.outputs[0], bu.inputs['Height']); nt.links.new(bu.outputs[0], b.inputs['Normal'])
    return m


def kur(mlz, klasor):
    rs = random.Random(3)
    m = {'fayans': _fayans_mlz(), 'derz': _mlz('derz', (0.10, 0.12, 0.15), 0.9), 'beyaz': _mlz('pvc', (0.74, 0.76, 0.80), 0.32, vernik=0.3), 'petek': _mlz('petek2', (0.72, 0.75, 0.80), 0.36), 'pirinc': mlz['pirinc'], 'siva': _mlz('siva', (0.30, 0.34, 0.40), 0.85)}
    p = Parca('duvar')
    # 60 x 30 cm yatay karolar, yarım kaydırmalı; pencere boşluğuna gelenler kesilir
    w, h, d = 6.0, 3.0, 0.045
    for j in range(-6, 6):
        z = j * h + 1.35
        for i in range(-7, 6):
            x = i * w + (w / 2 if j % 2 else 0) - 0.6
            a, b, c, e = x - w / 2 + d / 2, x + w / 2 - d / 2, z - h / 2 + d / 2, z + h / 2 - d / 2
            parcalar = [(a, b, c, e)]
            if b > PX0 and a < PX1 and e > PZ0 and c < PZ1:
                parcalar = [q for q in ((a, min(b, PX0), c, e), (max(a, PX1), b, c, e), (max(a, PX0), min(b, PX1), c, min(e, PZ0)), (max(a, PX0), min(b, PX1), max(c, PZ1), e)) if q[1] - q[0] > 0.08 and q[3] - q[2] > 0.08]
            for x0, x1, z0, z1 in parcalar:
                p.ekle('fayans', kutu(x1 - x0, 0.12, z1 - z0, 0.022, 2), T((x0 + x1) / 2, DUVAR + 0.06, (z0 + z1) / 2, rs.uniform(-0.12, 0.12), 0, rs.uniform(-0.10, 0.10)))
    for x0, x1, z0, z1 in ((-46, PX0, -18, 18), (PX1, 36, -18, 18), (PX0, PX1, -18, PZ0), (PX0, PX1, PZ1, 18)):
        p.ekle('derz', kutu(x1 - x0, 0.2, z1 - z0, 0), T((x0 + x1) / 2, DUVAR + 0.125, (z0 + z1) / 2))
    # pencere boşluğu, denizlik, doğrama
    derin = 2.2
    for x in (PX0 - 0.05, PX1 + 0.05):
        p.ekle('siva', kutu(0.1, derin, PZ1 - PZ0, 0), T(x, DUVAR + derin / 2 + 0.03, (PZ0 + PZ1) / 2))
    p.ekle('siva', kutu(PX1 - PX0, derin, 0.1, 0), T((PX0 + PX1) / 2, DUVAR + derin / 2 + 0.03, PZ1 + 0.05))
    p.ekle('beyaz', kutu(PX1 - PX0 + 0.5, derin + 0.35, 0.16, 0.04, 2), T((PX0 + PX1) / 2, DUVAR + derin / 2 - 0.16, PZ0 + 0.02))
    y = DUVAR + 1.55
    ox = (PX0 + PX1) / 2
    for x, g in ((PX0 + 0.22, 0.44), (PX1 - 0.22, 0.44), (ox, 0.62)):
        p.ekle('beyaz', kutu(g, 0.55, PZ1 - PZ0, 0.05, 2), T(x, y, (PZ0 + PZ1) / 2))
    for x0, x1 in ((PX0 + 0.44, ox - 0.31), (ox + 0.31, PX1 - 0.44)):
        for z, g in ((PZ0 + 0.36, 0.52), (PZ1 - 0.36, 0.52)):
            p.ekle('beyaz', kutu(x1 - x0 + 0.06, 0.5, g, 0.05, 2), T((x0 + x1) / 2, y, z))
        for x in (x0 + 0.13, x1 - 0.13):
            p.ekle('beyaz', kutu(0.30, 0.44, PZ1 - PZ0 - 0.9, 0.05, 2), T(x, y - 0.06, (PZ0 + PZ1) / 2))
    p.ekle('beyaz', kutu(0.12, 0.22, 0.95, 0.04, 2), T(ox - 0.26, y - 0.42, 6.6))
    o = nesneye(p, m)
    # manzara: uzakta ışıyan düzlem
    bpy.ops.mesh.primitive_plane_add(size=1)
    g = bpy.context.object; g.name = 'manzara'; g.scale = (30, 30, 1); g.location = (47.4, 60, 21.0); g.rotation_euler = (math.radians(90), 0, 0)
    q = bpy.data.materials.new('manzara'); q.use_nodes = True
    nt = q.node_tree; nt.nodes.clear()
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(klasor, 'manzara.png'))
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Strength'].default_value = 0.85
    c = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(t.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], c.inputs[0])
    g.data.materials.append(q)
    # pencerenin altındaki radyatör
    r = nesneye(sistem.radyator(), m); r.location = (8.6, 0.95, -0.1)
    # pencereden duvara ve denizliğe vuran serin ışık
    studyo.isik('gok', (13.0, 9.0, 14.0), (6.5, 1.0, 4.0), 6, 6, 900, (0.40, 0.60, 1.0))
    studyo.isik('oda_dolgu', (15.0, -9.0, 9.0), (7.5, 1.6, 2.0), 5, 5, 250, (0.40, 0.58, 0.95))
    return o
