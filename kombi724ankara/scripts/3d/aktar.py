# Modeli kurar, köşe rengine ortam gölgesi (AO) pişirir ve ham GLB olarak yazar.
#   python aktar.py <doku-klasoru> <kombi-ham.glb | sistem-ham.glb>
import os
import sys

import bpy
import bmesh

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kombi  # noqa: E402

DOKU, CIKTI = sys.argv[-2], sys.argv[-1]


def incelt(nesneler, boy, tur=4):
    """Uzun kenarları böler. Gölge köşe rengine pişer; yalnız uçlarında köşesi olan uzun bir boru ya da çıtada
    uçların (başka parçanın içinde kalan) koyuluğu bütün yüzeye yayılıyordu."""
    for o in nesneler:
        bm = bmesh.new(); bm.from_mesh(o.data); once = len(bm.verts)
        for _ in range(tur):
            uzun = [e for e in bm.edges if e.calc_length() > boy]
            if not uzun:
                break
            bmesh.ops.subdivide_edges(bm, edges=uzun, cuts=1, use_grid_fill=True)
        bm.to_mesh(o.data)
        print(f'incelt {o.name}: {once} -> {len(bm.verts)}'); bm.free()


def ao_pisir(nesneler, ad, ornek=48, mesafe=2.6):
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.cycles.samples = ornek
    s.world = s.world or bpy.data.worlds.new('w')
    s.world.light_settings.distance = mesafe
    for o in nesneler:
        me = o.data
        if ad not in me.color_attributes:
            me.color_attributes.new(ad, 'FLOAT_COLOR', 'POINT')
        me.color_attributes.active_color = me.color_attributes[ad]
        me.color_attributes.render_color_index = me.color_attributes.find(ad)
    for o in bpy.context.view_layer.objects:
        o.select_set(False)
    for o in nesneler:
        o.select_set(True)
    bpy.context.view_layer.objects.active = nesneler[0]
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')


def goster(hepsi, gorunen):
    for o in hepsi:
        o.hide_render = o not in gorunen


def renkle(o, ka, taban=0.16):
    """'tek' ve 'bir' katmanlarını karıştırıp dışa aktarılacak köşe rengini yazar."""
    me = o.data
    tek = me.color_attributes['tek'].data
    bir = me.color_attributes['bir'].data if 'bir' in me.color_attributes else None
    c = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    for i in range(len(me.vertices)):
        v = tek[i].color[0] * (1 - ka) + (bir[i].color[0] * ka if bir else 0)
        v = taban + (1 - taban) * max(0.0, min(1.0, v)) ** 0.85
        c.data[i].color = (v, v, v, 1)
    me.color_attributes.active_color = c
    me.color_attributes.render_color_index = me.color_attributes.find('Col')
    for x in ('tek', 'bir'):
        if x in me.color_attributes:
            me.color_attributes.remove(me.color_attributes[x])
    o.hide_render = False


def disa_aktar(nesneler):
    bpy.ops.object.select_all(action='DESELECT')
    for o in nesneler:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=CIKTI, use_selection=True, export_format='GLB', export_apply=True, export_yup=True, export_texcoords=True, export_normals=True,
                              export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_image_format='NONE', export_animations=False, export_cameras=False, export_lights=False, export_extras=False)


def kombi_aktar():
    mlz = {}
    n = kombi.kur(DOKU, True, mlz)
    hepsi = list(n.values())
    parca = [n[a] for a in kombi.BILESENLER]
    sabit = [n['govde'], n['borular']]
    incelt(hepsi, 0.62)
    for o in parca + [n['kapak'], n['baca'], n['tesisat']]:  # 1) parçalar tek başına (yalnız kendi girintileri); tesisat yalnız ana ekranda görünür
        goster(hepsi, [o])
        ao_pisir([o], 'tek')
    goster(hepsi, sabit + parca + [n['baca']])  # 2) birleşik hâl (kapak hariç)
    ao_pisir(sabit + parca, 'bir')
    goster(hepsi, sabit)  # 3) gövde ve borular, parçalar olmadan
    ao_pisir(sabit, 'tek')
    # 4) brülör kapağının döküm yüzü: ilk üç adımda saydamdır, gölgesi ayrıca ölçülür
    kombi.kapak_dolu(mlz)
    y = n['yanma'].data
    goster(hepsi, [n['yanma']])
    ao_pisir([n['yanma']], 'dol')
    dolu = {i for i, m in enumerate(y.materials) if m.name.split('.')[0] == 'dolu'}
    dol = {v: y.color_attributes['dol'].data[v].color[0] for f in y.polygons if f.material_index in dolu for v in f.vertices}
    y.color_attributes.remove(y.color_attributes['dol'])
    for o in hepsi:
        renkle(o, 0.0 if 'bir' not in o.data.color_attributes else (0.55 if o in sabit else 0.35))
    # yanma odasının içi alevle aydınlanır: brülör ve çevresi kapalı hacimde kapkara kalmasın
    ic = {i for i, m in enumerate(y.materials) if m.name.split('.')[0] in ('brulor', 'celik')}
    c = y.color_attributes['Col'].data
    for i in {v for f in y.polygons if f.material_index in ic for v in f.vertices}:
        k = max(c[i].color[0], 0.72)
        c[i].color = (k, k, k, 1)
    for i, v in dol.items():
        k = 0.16 + 0.84 * min(1.0, v) ** 0.85
        c[i].color = (k, k, k, 1)
    disa_aktar(hepsi)


def sistem_aktar():
    import sistem
    mlz = {}
    n = kombi.kur(DOKU, False, mlz)
    n['kapak'].hide_render = True
    k = sistem.kur_sistem(mlz)
    hedef = [o for a, o in k.items() if a != 'radyator2']
    for o in hedef:
        if o.name.startswith('su_'):
            o.hide_render = True
    incelt([k['oda']], 1.7); incelt([k['radyator'], k['baglanti']], 0.9)
    ao_pisir([k['oda']], 'tek', 96, 5.5)
    ao_pisir([k['radyator'], k['baglanti']], 'tek', 48, 1.6)
    for o in hedef:
        if o.name.startswith('su_'):
            o.data.color_attributes.new('tek', 'FLOAT_COLOR', 'POINT')
            for d in o.data.color_attributes['tek'].data:
                d.color = (1, 1, 1, 1)
        renkle(o, 0, 0.3)
    disa_aktar(hedef)


(sistem_aktar if 'sistem' in os.path.basename(CIKTI) else kombi_aktar)()
