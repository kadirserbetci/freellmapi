# Blender (bpy) için küçük geometri kitaplığı: pahlı kutu, torna, süpürme (boru), kalıp (çekme).
# Birim: 1 = 10 cm. Eksenler Blender'daki gibi: x sağ, y arkaya (izleyici -y tarafında), z yukarı.
import math

import bmesh
import bpy
from mathutils import Matrix, Vector

TAU = math.tau


def V(*a):
    return Vector(a[0] if len(a) == 1 else a)


class Parca:
    """Aynı düğümde (glTF node) toplanacak yüzeyler: malzeme adı -> bmesh."""

    def __init__(self, ad):
        self.ad = ad
        self.bm = {}

    def al(self, malzeme):
        if malzeme not in self.bm:
            bm = bmesh.new()
            bm.loops.layers.uv.new('UVMap')
            self.bm[malzeme] = bm
        return self.bm[malzeme]

    def ekle(self, malzeme, kaynak, donus=None):
        """kaynak: bmesh üreten fonksiyonların çıktısı; hedefe taşınır ve serbest bırakılır."""
        if donus is not None:
            kaynak.transform(donus)
            if donus.determinant() < 0:
                bmesh.ops.reverse_faces(kaynak, faces=kaynak.faces[:])
        hedef = self.al(malzeme)
        me = bpy.data.meshes.new('gecici')
        kaynak.to_mesh(me)
        kaynak.free()
        hedef.from_mesh(me)
        bpy.data.meshes.remove(me)


def _yeni():
    bm = bmesh.new()
    bm.loops.layers.uv.new('UVMap')
    return bm


def T(x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1):
    """Taşıma + (derece) döndürme + ölçek matrisi."""
    m = Matrix.Translation((x, y, z))
    r = Matrix.Rotation(math.radians(rz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(rx), 4, 'X')
    return m @ r @ Matrix.Scale(s, 4)


def kutu(w, d, h, r=0.03, seg=2, kenar=None):
    """Merkezi orijinde pahlı kutu. kenar: pah uygulanacak kenarları seçen fonksiyon(e) (yoksa hepsi)."""
    bm = _yeni()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts)
    es = [e for e in bm.edges if kenar is None or kenar(e)]
    if r > 0 and es:
        bmesh.ops.bevel(bm, geom=es, offset=r, segments=seg, profile=0.5, affect='EDGES', clamp_overlap=True)
    kutu_uv(bm)
    return bm


def kutu_uv(bm, olcek=1.0):
    uv = bm.loops.layers.uv.verify()
    bm.normal_update()
    for f in bm.faces:
        n = f.normal
        a = max(range(3), key=lambda i: abs(n[i]))
        for lp in f.loops:
            c = lp.vert.co
            lp[uv].uv = ((c.x, c.z) if a == 1 else (c.y, c.z) if a == 0 else (c.x, c.y))
            lp[uv].uv *= olcek


def torna(profil, seg=32, kapat=True, uv_u=1.0):
    """profil: [(r, z), ...] alttan üste; z ekseni etrafında döndürülür."""
    bm = _yeni()
    uv = bm.loops.layers.uv.verify()
    halka = []
    toplam = [0.0]
    for a, b in zip(profil, profil[1:]):
        toplam.append(toplam[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    L = toplam[-1] or 1
    for r, z in profil:
        if r < 1e-6:
            halka.append([bm.verts.new((0, 0, z))])
        else:
            halka.append([bm.verts.new((r * math.cos(TAU * i / seg), r * math.sin(TAU * i / seg), z)) for i in range(seg)])
    for k, (a, b) in enumerate(zip(halka, halka[1:])):
        for i in range(seg):
            j = (i + 1) % seg
            if len(a) == 1 and len(b) == 1:
                continue
            if len(a) == 1:
                vs, us = [a[0], b[j], b[i]], [(i + .5, k), (i + 1, k + 1), (i, k + 1)]
            elif len(b) == 1:
                vs, us = [a[i], a[j], b[0]], [(i, k), (i + 1, k), (i + .5, k + 1)]
            else:
                vs, us = [a[i], a[j], b[j], b[i]], [(i, k), (i + 1, k), (i + 1, k + 1), (i, k + 1)]
            f = bm.faces.new(vs)
            for lp, (u, w) in zip(f.loops, us):
                lp[uv].uv = (u / seg * uv_u, toplam[w] / L)
    if kapat:
        for ring, ters in ((halka[0], True), (halka[-1], False)):
            if len(ring) > 2:
                bm.faces.new(ring[::-1] if ters else ring)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def silindir(r, h, seg=32, pah=0.02, pah_seg=2, r2=None, delik=0.0):
    """z boyunca, merkezi orijinde; kenarları pahlı silindir (delik > 0 ise halka)."""
    r2 = r if r2 is None else r2
    p = []
    a = min(pah, h / 2 - 1e-4)
    alt = [(r - a + a * math.sin(t), -h / 2 + a - a * math.cos(t)) for t in [math.pi / 2 * i / pah_seg for i in range(pah_seg + 1)]]
    ust = [(r2 - a + a * math.cos(t), h / 2 - a + a * math.sin(t)) for t in [math.pi / 2 * i / pah_seg for i in range(pah_seg + 1)]]
    if delik > 0:
        p = [(delik, -h / 2)] + alt + ust + [(delik, h / 2), (delik, -h / 2)]
        return torna(p, seg, kapat=False)
    p = [(0, -h / 2)] + alt + ust + [(0, h / 2)]
    return torna(p, seg, kapat=False)


def yuvarla(noktalar, yaricap, adim=6):
    """Kırık çizginin köşelerini yay ile yuvarlar."""
    P = [V(p) for p in noktalar]
    if len(P) < 3 or not yaricap:
        return P
    out = [P[0]]
    for i in range(1, len(P) - 1):
        a, b, c = P[i - 1], P[i], P[i + 1]
        u, v = (a - b), (c - b)
        lu, lv = u.length, v.length
        u.normalize(); v.normalize()
        ang = u.angle(v, 0)
        if ang > math.pi - 1e-3 or ang < 1e-3:
            out.append(b); continue
        d = min(yaricap / math.tan(ang / 2), lu * 0.48, lv * 0.48)
        r = d * math.tan(ang / 2)
        p0, p1 = b + u * d, b + v * d
        o = b + (u + v).normalized() * (r / math.sin(ang / 2))
        e0, e1 = p0 - o, p1 - o
        tum = e0.angle(e1, 0)
        ek = e0.cross(e1)
        if ek.length < 1e-9:
            out.append(b); continue
        ek.normalize()
        n = max(2, round(adim * tum / (math.pi / 2)))
        for k in range(n + 1):
            out.append(o + Matrix.Rotation(tum * k / n, 3, ek) @ e0)
    out.append(P[-1])
    return out


def supur(yol, r=0.1, seg=12, kesit=None, kapali=False, kapak=True, yukari=None):
    """Kesiti (varsayılan çember) yol boyunca süpürür; u = yol uzunluğu, v = çevre."""
    bm = _yeni()
    uv = bm.loops.layers.uv.verify()
    P = [V(p) for p in yol]
    n = len(P)
    kesit = kesit or [(r * math.cos(TAU * i / seg), r * math.sin(TAU * i / seg)) for i in range(seg)]
    m = len(kesit)
    tan = []
    for i in range(n):
        if kapali:
            t = P[(i + 1) % n] - P[i - 1]
        else:
            t = (P[1] - P[0]) if i == 0 else (P[-1] - P[-2]) if i == n - 1 else ((P[i + 1] - P[i]).normalized() + (P[i] - P[i - 1]).normalized())
        tan.append(t.normalized())
    ref = V(yukari) if yukari else (V(0, 0, 1) if abs(tan[0].z) < 0.9 else V(0, 1, 0))
    nor = (ref - tan[0] * ref.dot(tan[0])).normalized()
    cerceve = []
    for i in range(n):
        if i:
            eks = tan[i - 1].cross(tan[i])
            if eks.length > 1e-8:
                nor = Matrix.Rotation(tan[i - 1].angle(tan[i]), 3, eks.normalized()) @ nor
        if yukari:
            nor = (ref - tan[i] * ref.dot(tan[i])).normalized()
        cerceve.append((nor.copy(), tan[i].cross(nor)))
    uz = [0.0]
    for a, b in zip(P, P[1:]):
        uz.append(uz[-1] + (b - a).length)
    # köşelerde incelmeyi önlemek için dilim, iki komşu parçanın açıortay düzleminde ölçeklenir
    halka = []
    for i, p in enumerate(P):
        a, b = cerceve[i]
        halka.append([bm.verts.new(p + a * x + b * y) for x, y in kesit])
    son = n if kapali else n - 1
    for i in range(son):
        A, B = halka[i], halka[(i + 1) % n]
        u0, u1 = uz[i], uz[i + 1] if i + 1 < n else uz[-1] + (P[0] - P[-1]).length
        for k in range(m):
            l = (k + 1) % m
            f = bm.faces.new([A[k], B[k], B[l], A[l]])
            for lp, w in zip(f.loops, [(u0, k), (u1, k), (u1, k + 1), (u0, k + 1)]):
                lp[uv].uv = (w[0], w[1] / m)
    if kapak and not kapali:
        bm.faces.new(halka[0][::-1]); bm.faces.new(halka[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def boru(noktalar, r=0.1, kose=0.25, seg=12, adim=5, kapak=True):
    return supur(yuvarla(noktalar, kose, adim), r, seg, kapak=kapak)


def kalip(cokgen, derinlik, pah=0.03, seg=2):
    """xy düzlemindeki çokgeni z boyunca çeker (merkezi z=0), iki yüzün kenarlarını pahlar."""
    bm = _yeni()
    alt = [bm.verts.new((x, y, -derinlik / 2)) for x, y in cokgen]
    f = bm.faces.new(alt)
    ex = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=(0, 0, derinlik), verts=[v for v in ex['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if pah > 0:
        es = [e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-6]
        bmesh.ops.bevel(bm, geom=es, offset=pah, segments=seg, profile=0.5, affect='EDGES', clamp_overlap=True)
    kutu_uv(bm)
    return bm


def cerceve(dis, ic, derinlik, pah=0.03, seg=2):
    """Ortası boş levha: aynı sayıda noktalı iki çokgenin arası z boyunca çekilir; ön ve arka kenarlar pahlanır."""
    bm = _yeni(); n = len(dis); h = derinlik / 2
    v = [[bm.verts.new((x, y, z)) for x, y in p] for p, z in ((dis, -h), (dis, h), (ic, h), (ic, -h))]
    for k in range(4):
        a, b = v[k], v[(k + 1) % 4]
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if pah > 0:
        halka = {frozenset((k[i], k[(i + 1) % n])) for k in v for i in range(n)}
        bmesh.ops.bevel(bm, geom=[e for e in bm.edges if frozenset(e.verts) in halka], offset=pah, segments=seg, profile=0.5, affect='EDGES', clamp_overlap=True)
    kutu_uv(bm)
    return bm


def yuvarlak_dortgen(w, h, r, seg=6):
    p = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(seg + 1):
            a = math.radians(a0 + 90 * i / seg)
            p.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return p


def civata(p, malzeme, x, y, z, r=0.055, h=0.05, rx=90, ry=0, rz=0):
    p.ekle(malzeme, silindir(r, h, 6, 0.008, 1), T(x, y, z, rx, ry, rz))


def somun(r=0.17, h=0.18, delik=0.0):
    return silindir(r, h, 6, 0.025, 1, delik=delik)


def nesneye(p, malzemeler, aci=50, koleksiyon=None, pivot=(0, 0, 0)):
    """Parca -> tek Blender nesnesi (malzeme yuvalarıyla). pivot: düğümün orijini."""
    me = bpy.data.meshes.new(p.ad)
    birlesik = bmesh.new()
    birlesik.loops.layers.uv.new('UVMap')
    adlar = []
    for ad, bm in p.bm.items():
        idx = len(adlar)
        adlar.append(ad)
        for f in bm.faces:
            f.material_index = idx
        g = bpy.data.meshes.new('g')
        bm.to_mesh(g)
        birlesik.from_mesh(g)
        bpy.data.meshes.remove(g)
        bm.free()
    birlesik.transform(Matrix.Translation(-V(pivot)))
    for f in birlesik.faces:
        f.smooth = True
    birlesik.to_mesh(me)
    birlesik.free()
    # from_mesh malzeme sırasını korur; yuvaları aynı sırayla ekle
    for ad in adlar:
        me.materials.append(malzemeler[ad])
    me.set_sharp_from_angle(angle=math.radians(aci))
    o = bpy.data.objects.new(p.ad, me)
    o.location = pivot
    # düz yüzler düz kalsın, pahlar yumuşak geçsin (köşe sayısını da azaltır)
    w = o.modifiers.new('agirlikli', 'WEIGHTED_NORMAL')
    w.mode = 'FACE_AREA_WITH_ANGLE'; w.weight = 50; w.keep_sharp = True
    (koleksiyon or bpy.context.scene.collection).objects.link(o)
    return o
