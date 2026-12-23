# 3D parça haritası: her parça kombideki yerinde, tek başına çizilir (yer-<parça>.png, saydam zemin).
#   python yerler.py <doku-klasoru> <ad,ad…|hepsi> [ornek] [olcek]     adsız çağrı listeyi yazar; çıktı klasörü: CIKTI=<klasor>
# Kamera, açık kombi posterinin (posterler.py `acik`) aynısıdır: katmanlar soluk kombinin üstüne birebir oturur.
# Büyük parçalar kombi modelinden, küçükler parcalar.py portrelerinden gelir; küçükler okunsun diye gerçeğinden biraz büyüktür.
# Dosya adı parça sayfasının adresidir. `isitma` ve `sicak-su` su yollarını gösterir. Sonraki adım: gorsel.py yer
import os
import sys
import time

import bpy  # bmesh ve mathutils bpy ile gelir: önce yüklenir
import bmesh  # noqa: E402
import numpy as np
from mathutils import Matrix

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import esyalar  # noqa: E402
import kombi  # noqa: E402
import parcalar  # noqa: E402
import studyo  # noqa: E402
from esyalar import ON, malzeme_ekle  # noqa: E402
from geometri import Parca, T, boru, nesneye, silindir, torna  # noqa: E402
from kombi import BAG_X, BAG_Y, E, F, GAZ, PLAKA, POMPA, VANA  # noqa: E402

n, mlz = {}, {}


# ------------------------------------------------------------------ yerleştirme
def koy(O, x, y, z, boy=None, en=None, rx=0, ry=0, rz=0):
    """Portreyi verilen boya (ya da ene) getirir, ortasını kombinin içindeki (x, y, z) noktasına koyar."""
    bpy.context.view_layer.update(); R = np.array(T(0, 0, 0, rx, ry, rz).to_3x3()); q = []
    for o in O:
        k = np.array([tuple(v.co) for v in o.data.vertices] if o.type == 'MESH' else [tuple(c) for c in o.bound_box]); M = np.array(o.matrix_world); q.append((k @ M[:3, :3].T + M[:3, 3]) @ R.T)
    q = np.vstack(q); a, b = q.min(0), q.max(0); s = boy / (b[2] - a[2]) if boy else en / (b[0] - a[0]); o3 = (a + b) / 2
    G = Matrix.Translation((x - s * o3[0], y - s * o3[1], z - s * o3[2])) @ Matrix.Scale(s, 4) @ T(0, 0, 0, rx, ry, rz)
    for o in O:
        o.matrix_world = G @ o.matrix_world
    return O


def bolge(ad, kosul):
    """Kombi modelindeki bir düğümden yalnız koşula uyan yüzler: kosul(malzeme adı, dünya konumu)."""
    o = n[ad].copy(); o.data = o.data.copy(); o.hide_render = False; bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update()
    adlar = [m.name.split('.')[0] for m in o.data.materials]; b = bmesh.new(); b.from_mesh(o.data)
    bmesh.ops.delete(b, geom=[f for f in b.faces if not kosul(adlar[f.material_index], o.matrix_world @ f.calc_center_median())], context='FACES')
    b.to_mesh(o.data); b.free(); return [o]


def model(*adlar):
    O = []
    for ad in adlar:
        o = n[ad].copy(); o.hide_render = False; bpy.context.scene.collection.objects.link(o); O.append(o)
    return O


def yol(m, noktalar, r, kose=0.2, seg=24):
    p = Parca('yol'); p.ekle(m, boru(noktalar, r, kose, seg, 8)); return [nesneye(p, mlz)]


def uclar(m, x, y, z, asagi=True, r=0.36, h=0.56):
    """Akış yönünü gösteren ok başı."""
    p = Parca('uc'); p.ekle(m, torna([(0, 0), (r, 0), (r * 0.98, 0.03), (0.02, h), (0, h)], 40, kapat=False), T(x, y, z, 180 if asagi else 0)); return [nesneye(p, mlz)]


def yalniz(O, k=1):
    """Portrenin ilk k nesnesi kalır; ok ve damla gibi ekleri silinir."""
    for o in O[k:]:
        bpy.data.objects.remove(o)
    return O[:k]


def oksuz(O, renkler=('su',)):
    """Portrenin içine çizilmiş akış oklarını siler (aynı ağda, kendi malzemeleriyle dururlar)."""
    for o in O:
        sil = {i for i, m in enumerate(o.data.materials) if any(m == mlz[r] for r in renkler)}
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in sil], context='FACES'); bm.to_mesh(o.data); bm.free()
    return O


def kelepce(x, y, z, s=0.30):
    p = Parca('kelepce'); parcalar.ntc_kelepce(p, T(0, 0, 0), 1.7); o = nesneye(p, mlz); o.matrix_world = T(x, y, z, s=s); return [o]


# ------------------------------------------------------------------ parçalar
def elektrot(yon, renk, kablo):
    """Brülör kapağındaki elektrotlardan biri: solda ateşleme, sağda iyonizasyon."""
    x, y, z = (E.x - 0.50, E.y - 0.84, E.z - 0.42) if yon < 0 else (E.x + 0.52, E.y - 0.84, E.z - 0.36); p = Parca('elektrot')
    for m, r, h, yy in (('aluminyum', 0.143, 0.07, -0.03), ('seramik', 0.083, 0.32, -0.17), (renk, 0.128, 0.22, -0.36)):
        p.ekle(m, silindir(r, h, 28, 0.02, 2), T(x, y + yy, z, ON))
    p.ekle(renk, boru([(x, y - 0.44, z), (x, y - 0.58, z)] + [(x + a, y + b, z + c) for a, b, c in kablo], 0.05, 0.16, 16)); return [nesneye(p, mlz)]


ATESLEME, IYON = [(-0.10, -0.56, -0.42), (-0.26, -0.30, -1.02)], [(0.10, -0.56, -0.42), (0.24, -0.40, -1.0)]


def bruler():
    O = model('yanma'); kombi.alevler(); return O + [bpy.data.objects['alevler']]


def vana():
    return koy(parcalar.vana(mlz), VANA.x + 0.14, VANA.y - 0.45, VANA.z + 0.08, boy=1.42)


def sifon():
    return koy(yalniz(parcalar.sifon(mlz)), -0.42, -0.30, 2.80, boy=1.20)


def gazhatti(r=0.092):
    gx, gy, gz = GAZ
    return yol('sari', [(gx, gy, gz + 0.40), (gx, gy, 3.13), (gx + 0.1, -0.98, 3.13), (1.70, -0.98, 3.13), (1.70, -0.98, F.z - 0.02), (1.70, F.y - 0.31, F.z), (F.x + 0.55, F.y - 0.31, F.z)], r, 0.16) + \
        yol('sari', [(0, BAG_Y, -0.42), (0, BAG_Y, 1.75), (gx * 0.6, 0.24, 2.13), (gx, gy, 2.13), (gx, gy, gz - 0.40)], r, 0.16)


SOGUK = BAG_X['soguk']
YERLER = {
    'baca-sistemi': lambda: model('baca'),
    'fan-motoru': lambda: model('fan'),
    'hava-prosestati': lambda: koy(parcalar.prosestat(mlz), -0.78, -0.30, 6.30, boy=1.20),
    'ana-esanjor': lambda: model('esanjor'),
    'bruler': bruler,
    'atesleme-elektrodu': lambda: elektrot(-1, 'grafit', ATESLEME),
    'iyonizasyon-elektrodu': lambda: elektrot(1, 'kor', IYON),
    'alev-algilama-sistemi': lambda: elektrot(1, 'kor', IYON + [(0.30, -0.36, -1.96), (0.14, -0.51, -3.06), (0.02, -0.56, -3.34)]),
    'gaz-valfi': lambda: model('gazvalfi'),
    'gaz-dagitim-sistemi': gazhatti,
    'genlesme-tanki': lambda: model('tank'),
    'limit-termostat': lambda: koy(parcalar.limit(mlz), -1.0, E.y - 0.62, 3.62, boy=0.98),
    'ntc-sensoru': lambda: kelepce(-1.0, E.y - 0.42, 4.52, 0.40),
    'sicaklik-sensorleri': lambda: kelepce(-1.0, E.y - 0.42, 4.52, 0.40) + kelepce(1.86, E.y - 0.10, 4.05, 0.40) + kelepce(BAG_X['sicak'], 0.0, 1.05, 0.40),
    'uc-yollu-vana': vana,
    'plakali-esanjor': lambda: model('plaka'),
    'su-akis-anahtari': lambda: koy(oksuz(yalniz(parcalar.akisanahtari(mlz))), SOGUK, -0.30, 1.36, en=1.00),
    'debi-sensoru': lambda: koy(yalniz(parcalar.debi(mlz)), SOGUK, -0.30, 0.82, en=1.00),
    'akis-turbini': lambda: koy(oksuz(yalniz(parcalar.turbin(mlz))), SOGUK, -0.30, 0.30, en=0.92),
    'sirkulasyon-pompasi': lambda: model('pompa'),
    'otomatik-hava-purjoru': lambda: koy(parcalar.purjor(mlz), 0.92, -0.55, 3.34, boy=1.05),
    'su-basinc-sensoru': lambda: koy(parcalar.basinc(mlz), -0.52, -0.40, 0.92, boy=0.95),
    'emniyet-ventili': lambda: koy(yalniz(parcalar.emniyet(mlz), 2), 1.86, -0.35, 1.30, boy=0.98),
    'kondens-sifonu': sifon,
    'yogusma-gideri': lambda: koy(parcalar.gider(mlz), -0.34, BAG_Y, -0.55, boy=1.42),
    'elektronik-ana-kart': lambda: model('anakart'),
    'sigorta': lambda: koy(parcalar.sigorta(mlz), -1.12, -1.28, 0.44, en=0.98),
    'manometre': lambda: koy(parcalar.manometre(mlz), -1.62, BAG_Y - 0.4, -0.55, boy=1.20),
    'doldurma-muslugu': lambda: koy(parcalar.doldurma(mlz), 0.62, BAG_Y - 0.2, -0.62, en=1.20),
    'tesisat-filtresi': lambda: koy(parcalar.filtre(mlz), 1.86, BAG_Y - 0.1, -0.74, en=1.36),
}


# ------------------------------------------------------------------ su yolları
GIDIS = [(E.x - 0.92, E.y - 0.42, E.z + 0.25), (-1.0, E.y - 0.42, E.z + 0.25), (-1.0, E.y - 0.42, 3.05), (VANA.x, VANA.y, 3.05), (VANA.x, VANA.y, VANA.z + 0.42)]


def uc_yol():
    """Modelin kendi vanası: borular tam ağızlarına oturur."""
    return bolge('borular', lambda m, v: m in ('pirinc', 'plastik', 'grafit') and abs(v.x - VANA.x) < 0.50 and 1.9 < v.z < 3.0)


def isitma():
    vx, vy, vz = VANA; ex, ey, ez = E; r = 0.155; gx, dx = BAG_X['gidis'], BAG_X['donus']; py = POMPA.y + 0.34
    O = yol('kor', GIDIS, r)
    O += yol('kor', [(vx, vy, vz - 0.36), (vx, vy, 1.62), (gx, BAG_Y, 1.35), (gx, BAG_Y, -0.92)], r) + uclar('kor', gx, BAG_Y, -0.90)
    O += yol('su', [(dx, BAG_Y, -1.42), (dx, BAG_Y, 1.02), (POMPA.x, py, 1.18), (POMPA.x, py, 1.46)], r) + uclar('su', dx, BAG_Y, -1.02, False)
    O += yol('su', [(POMPA.x + 0.40, py, POMPA.z + 0.72), (POMPA.x + 0.40, py, 3.22), (1.86, ey + 0.05, 3.42), (1.86, ey + 0.05, ez - 0.45), (ex + 1.30, ey + 0.05, ez - 0.45)], r)
    return O + model('pompa', 'esanjor') + uc_yol() + bruler()


def sicak_su():
    vx, vy, vz = VANA; ex, ey, ez = E; r = 0.155; k = 0.125; py = POMPA.y + 0.34
    pl, pr, onu, arka = PLAKA.x - 0.70, PLAKA.x + 0.72, PLAKA.y - 0.20, PLAKA.y + 0.22; pu, pa = PLAKA.z + 0.36, PLAKA.z - 0.36
    O = yol('kor', GIDIS, r)
    O += yol('kor', [(vx + 0.40, vy, vz), (pl, vy, vz), (pl, onu, vz - 0.12), (pl, onu, pu)], k, 0.16)
    O += yol('su', [(pr, onu, pa), (pr, onu, 1.26), (0.84, -0.42, 1.20), (POMPA.x, py, 1.24), (POMPA.x, py, 1.46)], k, 0.16)
    O += yol('su', [(POMPA.x + 0.40, py, POMPA.z + 0.72), (POMPA.x + 0.40, py, 3.22), (1.86, ey + 0.05, 3.42), (1.86, ey + 0.05, ez - 0.45), (ex + 1.30, ey + 0.05, ez - 0.45)], r)
    O += yol('su', [(SOGUK, BAG_Y, -1.42), (SOGUK, BAG_Y, 1.22), (pr, arka, 1.20), (pr, arka, pa)], k, 0.14) + uclar('su', SOGUK, BAG_Y, -1.02, False)
    O += yol('turuncu', [(pl, arka, pu), (pl, arka, 2.26), (pl, 0.52, 2.26), (BAG_X['sicak'], 0.55, 1.45), (BAG_X['sicak'], BAG_Y, 1.0), (BAG_X['sicak'], BAG_Y, -0.92)], k, 0.17) + uclar('turuncu', BAG_X['sicak'], BAG_Y, -0.90)
    return O + model('pompa', 'esanjor', 'plaka') + uc_yol() + bruler() + koy(yalniz(parcalar.debi(mlz)), SOGUK, BAG_Y - 0.2, 0.50, en=1.10)


YOLLAR = {'isitma': isitma, 'sicak-su': sicak_su}
HEPSI = {**YERLER, **YOLLAR}


def main():
    if len(sys.argv) < 3:
        print(' '.join(HEPSI)); return
    esyalar.D['k'] = sys.argv[1]; adlar = list(HEPSI) if sys.argv[2] == 'hepsi' else sys.argv[2].split(','); ornek = int(sys.argv[3]) if len(sys.argv) > 3 else 96; olcek = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
    n.update(kombi.kur(esyalar.D['k'], True, mlz)); malzeme_ekle(mlz)
    for o in n.values():
        o.hide_render = True
    en = int(round(1400 * olcek)); studyo.studyo(); studyo.isik('ic', (-1.5, -9, 5.0), (0.2, 0, 3.4), 3, 3, 240, (1, 0.98, 0.95)); studyo.kamera((0, 0, 3.7), 26, -18, 6, 24, en, en)
    cikti = os.environ.get('CIKTI', esyalar.D['k'])
    for ad in adlar:
        t = time.time(); once = set(bpy.data.objects); HEPSI[ad]()
        studyo.ciz(os.path.join(cikti, f'yer-{ad}.png'), ornek, esik=0.012)
        for o in set(bpy.data.objects) - once:
            bpy.data.objects.remove(o)
        print(f'{ad}: {time.time() - t:.0f} sn', flush=True)


if __name__ == '__main__':
    main()
