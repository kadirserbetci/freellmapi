# Cycles stüdyosu: ışıklar, kamera, çizim ayarları. Aynı kamera değerleri tarayıcıdaki sahnede de kullanılır.
import math

import bpy
from mathutils import Vector


def isik(ad, yer, hedef, w, h, guc, renk=(1, 1, 1), yay=math.pi):
    d = bpy.data.lights.new(ad, 'AREA')
    d.shape = 'RECTANGLE'; d.size = w; d.size_y = h; d.energy = guc; d.color = renk; d.spread = yay
    o = bpy.data.objects.new(ad, d)
    o.location = yer
    o.rotation_euler = (Vector(hedef) - Vector(yer)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.collection.objects.link(o)
    return o


def panel(ad, yer, hedef, w, h):
    """Yalnız yansımada görünen koyu panel: beyaz yüzeylerin ve metalin kenarını belirler."""
    bpy.ops.mesh.primitive_plane_add(size=1)
    o = bpy.context.object; o.name = ad; o.scale = (w, h, 1); o.location = yer
    o.rotation_euler = (Vector(hedef) - Vector(yer)).to_track_quat('Z', 'Y').to_euler()
    m = bpy.data.materials.new(ad); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (0.004, 0.012, 0.03, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0
    o.data.materials.append(m)
    o.visible_camera = False; o.visible_shadow = False
    return o


def duvar(y, w=26, h=26):
    """Yalnız gölgeyi tutan duvar: saydam çizimde kombinin arkasına yumuşak gölge düşürür."""
    bpy.ops.mesh.primitive_plane_add(size=1)
    o = bpy.context.object; o.name = 'duvar_golge'; o.scale = (w, h, 1); o.location = (0, y, 3.6); o.rotation_euler = (math.radians(90), 0, 0)
    o.is_shadow_catcher = True
    o.visible_glossy = False; o.visible_diffuse = False
    return o


def studyo(golge_y=None, ortam=(0.16, 0.62), paneller=True):
    """Beyaz zemin stüdyosu. golge_y verilirse o derinlikte yalnız gölge tutan bir duvar kurulur."""
    w = bpy.data.worlds.new('dunya')
    bpy.context.scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes['Background']
    # alttan üste aydınlanan yumuşak ortam: metal yansımaları için
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange')
    mr.inputs['From Min'].default_value = -1; mr.inputs['From Max'].default_value = 1
    mr.inputs['To Min'].default_value, mr.inputs['To Max'].default_value = ortam
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mr.inputs['Value']); nt.links.new(mr.outputs[0], bg.inputs['Strength'])
    bg.inputs['Color'].default_value = (0.90, 0.945, 1.0, 1)
    isik('ana', (-7.5, -9.0, 10.5), (0, -0.5, 4.2), 5.0, 6.5, 1340, (1.0, 0.99, 0.975))
    isik('sag', (8.5, -3.6, 6.0), (0, 0, 3.6), 1.6, 9.0, 430, (0.93, 0.965, 1.0))
    isik('ust', (0.5, -2.5, 13.0), (0, 0, 3.6), 7.0, 5.0, 480, (1, 1, 1))
    isik('on', (3.0, -14.0, 3.4), (0, 0, 3.6), 8.0, 8.0, 200, (0.97, 0.985, 1.0))
    if paneller:
        panel('panel_sag', (6.2, -4.6, 3.2), (0, -1.0, 3.6), 1.5, 14)
        panel('panel_sol', (-6.4, -3.2, 3.2), (0, -1.0, 3.6), 1.6, 14)
    if golge_y is not None:
        duvar(golge_y)


def gece():
    """Ana ekranın gece ışığı: soldan sıcak çalışma lambası, sağdaki pencereden serin ışık, lacivert ortam."""
    w = bpy.data.worlds.new('gece'); bpy.context.scene.world = w; w.use_nodes = True
    nt = w.node_tree; bg = nt.nodes['Background']
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange')
    mr.inputs['From Min'].default_value = -1; mr.inputs['From Max'].default_value = 1
    mr.inputs['To Min'].default_value, mr.inputs['To Max'].default_value = 0.05, 0.24
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mr.inputs['Value']); nt.links.new(mr.outputs[0], bg.inputs['Strength'])
    bg.inputs['Color'].default_value = (0.24, 0.40, 0.74, 1)
    isik('lamba', (-1.2, -12.0, 0.6), (1.1, -0.4, 3.9), 1.4, 1.4, 215, (1.0, 0.84, 0.66), math.radians(50))
    isik('pencere', (9.5, -2.0, 8.2), (0.6, -0.6, 4.2), 3.2, 6.0, 420, (0.44, 0.64, 1.0))
    isik('tepe', (-3.5, -3.0, 13.0), (0, 0, 5.5), 4.0, 2.0, 150, (0.50, 0.68, 1.0))
    isik('on', (2.6, -14.0, 5.2), (0.2, 0, 3.7), 5.0, 5.0, 60, (0.80, 0.90, 1.0), math.radians(60))


def gece_dis():
    """Lacivert panellerdeki araç için dış gece ışığı: serin ana ışık, arkadan turuncu ve mavi kenar ışığı."""
    w = bpy.data.worlds.new('gece_dis'); bpy.context.scene.world = w; w.use_nodes = True
    nt = w.node_tree; bg = nt.nodes['Background']
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange')
    mr.inputs['From Min'].default_value = -1; mr.inputs['From Max'].default_value = 1; mr.inputs['To Min'].default_value, mr.inputs['To Max'].default_value = 0.05, 0.42
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], mr.inputs['Value']); nt.links.new(mr.outputs[0], bg.inputs['Strength'])
    bg.inputs['Color'].default_value = (0.26, 0.42, 0.76, 1)
    isik('ana', (-7.0, -13.0, 9.5), (-0.5, 0, 3.0), 6.0, 6.0, 1080, (0.88, 0.94, 1.0))
    isik('on', (10.5, -12.0, 5.0), (2.0, -0.5, 2.8), 4.0, 4.0, 330, (0.84, 0.91, 1.0))
    isik('kor', (10.0, 6.0, 7.0), (1.5, 0, 3.4), 2.4, 5.0, 1500, (1.0, 0.36, 0.09))
    isik('mavi', (-10.5, 5.5, 8.5), (-1.5, 0, 3.6), 3.0, 5.0, 900, (0.34, 0.56, 1.0))


def kamera(hedef, uzaklik, yatay, dikey, fov, en, boy, kaydir=(0, 0)):
    """yatay/dikey: derece (yatay 0 = tam ön, + sağdan). fov: DİKEY görüş açısı (three.js ile aynı)."""
    a, b = math.radians(yatay), math.radians(dikey)
    h = Vector(hedef)
    yer = h + Vector((math.sin(a) * math.cos(b), -math.cos(a) * math.cos(b), math.sin(b))) * uzaklik
    c = bpy.data.cameras.new('kamera')
    c.sensor_fit = 'VERTICAL'
    c.angle_y = math.radians(fov)
    c.shift_x, c.shift_y = kaydir
    o = bpy.data.objects.new('kamera', c)
    o.location = yer
    o.rotation_euler = (h - yer).to_track_quat('-Z', 'Y').to_euler()
    s = bpy.context.scene
    s.collection.objects.link(o)
    s.camera = o
    s.render.resolution_x, s.render.resolution_y = en, boy
    s.render.resolution_percentage = 100
    return o


def ciz(yol, ornek=128, saydam=True, esik=0.02):
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.cycles.samples = ornek
    s.cycles.use_adaptive_sampling = True
    s.cycles.adaptive_threshold = esik
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 8
    s.cycles.sample_clamp_indirect = 6
    s.render.film_transparent = saydam
    s.view_settings.view_transform = 'Khronos PBR Neutral'
    s.view_settings.look = 'None'
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.color_mode = 'RGBA' if saydam else 'RGB'
    s.render.image_settings.color_depth = '8'
    s.render.filepath = yol
    bpy.ops.render.render(write_still=True)


def maske(yol):
    """Duvar gölgesi olmadan yalnız cismin saydamlığı: gorsel.py gölgeyi bununla ayırıp renklendirir."""
    s = bpy.context.scene
    d = bpy.data.objects.get('duvar_golge')
    if d is None:
        return
    d.hide_render = True
    m = bpy.data.materials.new('maske'); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); c = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], c.inputs[0])
    bpy.context.view_layer.material_override = m
    s.cycles.samples = 48; s.cycles.use_adaptive_sampling = False; s.cycles.use_denoising = False; s.cycles.max_bounces = 0
    s.render.filepath = yol
    bpy.ops.render.render(write_still=True)
    bpy.context.view_layer.material_override = None; d.hide_render = False


def golge_dokusu(yol, boyut=512, w=13.0, h=13.0, orta=(0.0, 3.6)):
    """Duvar gölgesini tam karşıdan (dik izdüşüm) çizer: tarayıcıdaki 3D sahnede duvar dokusu olur."""
    s = bpy.context.scene
    for o in s.objects:
        if o.type == 'MESH' and o.name != 'duvar_golge':
            o.visible_camera = False
    c = bpy.data.cameras.new('dik'); c.type = 'ORTHO'; c.ortho_scale = max(w, h)
    o = bpy.data.objects.new('dik', c); o.location = (orta[0], -20, orta[1]); o.rotation_euler = (math.radians(90), 0, 0)
    s.collection.objects.link(o); s.camera = o
    s.render.resolution_x = s.render.resolution_y = boyut
    ciz(yol, 96)
