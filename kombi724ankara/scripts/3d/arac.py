# Servis aracı (markasız panelvan). Gövde bir uzaklık alanından çıkarılır (yürüyen küpler); camlar, farlar, kapı çizgileri ve
# araç giydirmesi gövdenin yüzeyine izdüşürülür. Birim: 1 = 1 m. x ön, −y izleyiciye bakan (sağ) yan, z yukarı; zemin z = 0.
# Gerekli paketler: numpy, scikit-image. Dokular: esya-doku.cjs (arac, arac-far, arac-amblem, arac-plaka).
import math

import bpy
import numpy as np
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt
from skimage.measure import marching_cubes

TEKER = ((-1.70, 0.352), (1.80, 0.352))
R_BOSLUK = 0.425
PROFIL = [(-2.62, 0.30), (-2.76, 0.40), (-2.79, 0.62), (-2.785, 1.0), (-2.77, 1.6), (-2.74, 2.12), (-2.70, 2.31), (-2.58, 2.425), (-2.38, 2.47), (-1.6, 2.505), (-0.7, 2.52), (0.2, 2.51), (0.72, 2.475), (1.02, 2.405), (1.20, 2.29),
          (1.44, 2.02), (1.70, 1.70), (1.93, 1.425), (2.07, 1.335), (2.28, 1.275), (2.50, 1.195), (2.655, 1.09), (2.735, 0.95), (2.775, 0.78), (2.785, 0.60), (2.765, 0.42), (2.69, 0.30), (2.55, 0.25), (1.5, 0.24), (0, 0.24), (-1.5, 0.24), (-2.45, 0.26)]


def spline(P, n=10):
    """Kapalı, merkezcil Catmull-Rom eğrisi."""
    P = np.array(P, float); N = len(P); cik = []
    for i in range(N):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % N], P[(i + 2) % N]
        t0 = 0; t1 = t0 + np.linalg.norm(b - a) ** .5; t2 = t1 + np.linalg.norm(c - b) ** .5; t3 = t2 + np.linalg.norm(d - c) ** .5
        for k in range(n):
            t = t1 + (t2 - t1) * k / n
            A1 = (t1 - t) / (t1 - t0) * a + (t - t0) / (t1 - t0) * b; A2 = (t2 - t) / (t2 - t1) * b + (t - t1) / (t2 - t1) * c; A3 = (t3 - t) / (t3 - t2) * c + (t - t2) / (t3 - t2) * d
            B1 = (t2 - t) / (t2 - t0) * A1 + (t - t0) / (t2 - t0) * A2; B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3
            cik.append((t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2)
    return np.array(cik)


def adimli(t):
    t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)


def ymaks(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k; return np.maximum(a, b) + h * h * k * .25


def ymin(a, b, k):
    return -ymaks(-a, -b, k)


def cokgen_uzaklik(P, X, Y):
    """Kapalı çokgene işaretli uzaklık (içi eksi)."""
    d = np.full(X.shape, 1e9); ic = np.zeros(X.shape, bool)
    for (x0, y0), (x1, y1) in zip(P, np.roll(P, -1, 0)):
        ex, ey = x1 - x0, y1 - y0; wx, wy = X - x0, Y - y0
        t = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey + 1e-12), 0, 1)
        d = np.minimum(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2)
        g = ((y0 <= Y) & (y1 > Y)) | ((y1 <= Y) & (y0 > Y))
        with np.errstate(divide='ignore', invalid='ignore'):
            ic ^= g & (X < x0 + (Y - y0) / (y1 - y0) * ex)
    return np.where(ic, -1, 1) * np.sqrt(d)


class Govde:
    X0, X1, Z0, Z1, A = -3.3, 3.3, -0.2, 3.0, 0.006

    def __init__(self):
        self.egri = spline(PROFIL)
        gx = np.arange(self.X0, self.X1 + 1e-9, self.A); gz = np.arange(self.Z0, self.Z1 + 1e-9, self.A)
        X, Z = np.meshgrid(gx, gz, indexing='ij'); self.t = cokgen_uzaklik(self.egri, X, Z).astype(np.float32)
        u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([self.egri, self.egri[:1]]), axis=0), axis=1))]; self.yay = u[:-1]

    def prof(self, x, z):
        a = np.clip((x - self.X0) / self.A, 0, self.t.shape[0] - 1.001); b = np.clip((z - self.Z0) / self.A, 0, self.t.shape[1] - 1.001)
        i, j = a.astype(int), b.astype(int); f, g = a - i, b - j; t = self.t
        return (t[i, j] * (1 - f) + t[i + 1, j] * f) * (1 - g) + (t[i, j + 1] * (1 - f) + t[i + 1, j + 1] * f) * g

    @staticmethod
    def yari(x, z):
        """Yarı genişlik: üstte içe eğim, burunda daralma, omuz çizgisi, etekte içe dönüş."""
        w = 0.995 - 0.115 * (np.clip((z - 1.15) / 1.35, 0, 1.2)) ** 1.7 - 0.035 * np.clip((0.62 - z) / 0.36, 0, 1.3) ** 2
        w = w - 0.175 * np.clip((x - 1.45) / 1.35, 0, 1.2) ** 2.1 - 0.030 * np.clip((-2.3 - x) / 0.5, 0, 1.3) ** 2
        return w + 0.011 * adimli((z - 1.02) / 0.035) * (1 - adimli((z - 1.16) / 0.30)) * adimli((2.3 - x) / 0.5) - 0.010 * np.exp(-((z - 0.66) / 0.13) ** 2) * adimli((1.25 - x) / 0.3) * adimli((x + 1.15) / 0.3)

    def __call__(self, x, y, z, bosluk=True):
        ay = np.abs(y); t = adimli((x - 0.35) / 1.75); r = adimli((-2.1 - x) / 0.6)
        xs = x + 0.185 * (ay / 0.92) ** 2.3 * t - 0.035 * (ay / 0.92) ** 2 * r
        zs = z + 0.040 * (ay / 0.9) ** 2 * adimli((z - 1.5) / 0.8)
        w = self.yari(x, z); a = self.prof(xs, zs); b = ay - w
        d = ymaks(a, b, 0.13 + 0.16 * adimli((x - 1.95) / 0.45))
        if bosluk:
            for cx, cz in TEKER:
                q = np.hypot(x - cx, z - cz)
                d = ymin(d, np.hypot(q - (R_BOSLUK + 0.030), ay - (w - 0.014)) - 0.026, 0.05)
                d = ymaks(d, -np.maximum(q - R_BOSLUK, 0.60 - ay), 0.014)
        return d

    def normal(self, x, y, z, h=0.004, **k):
        n = np.stack([self(x + h, y, z, **k) - self(x - h, y, z, **k), self(x, y + h, z, **k) - self(x, y - h, z, **k), self(x, y, z + h, **k) - self(x, y, z - h, **k)], -1)
        return n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-9)

    # --- izdüşümler: 2B desen → gövde yüzeyi (off: yüzeyden uzaklık)
    def kok(self, f, a, b, off):
        a = np.full_like(off, a); b = np.full_like(off, b)
        for _ in range(26):
            m = (a + b) / 2; ic = f(m) < off; a = np.where(ic, m, a); b = np.where(ic, b, m)
        return (a + b) / 2

    def yan(self, s):
        """(x, z) → yan yüzey; s = −1 izleyici tarafı."""
        def g(P, off):
            x, z = P[:, 0], P[:, 1]; y = self.kok(lambda m: self(x, m, z, bosluk=False), 0.3, 1.25, np.full(len(P), off)); return np.stack([x, s * y, z], -1)
        return g

    def on(self, zref=0.95, cx=1.55):
        """(a, z) → burun; a: orta çizgiden yana doğru ölçülen yay uzunluğu (− izleyici tarafı)."""
        th = np.linspace(-1.75, 1.75, 401)
        r = self.kok(lambda m: self(cx + m * np.cos(th), m * np.sin(th), np.full_like(th, zref), bosluk=False), 0.2, 1.8, np.zeros_like(th))
        p = np.stack([cx + r * np.cos(th), r * np.sin(th)], -1); a = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; a -= np.interp(0, th, a)

        def g(P, off):
            t = np.interp(P[:, 0], a, th); z = P[:, 1]
            r = self.kok(lambda m: self(cx + m * np.cos(t), m * np.sin(t), z, bosluk=False), 0.2, 1.8, np.full(len(P), off)); return np.stack([cx + r * np.cos(t), r * np.sin(t), z], -1)
        return g

    def yay_bul(self, x, z):
        return self.yay[np.argmin(np.hypot(self.egri[:, 0] - x, self.egri[:, 1] - z))]

    def ust(self):
        """(u, y) → ön cam ve kaput; u: yan görünüş eğrisi boyunca uzunluk."""
        E = self.egri; T = np.roll(E, -1, 0) - np.roll(E, 1, 0); T /= np.linalg.norm(T, axis=1, keepdims=True); N = np.stack([-T[:, 1], T[:, 0]], -1)

        def g(P, off):
            u, y = P[:, 0], P[:, 1]; px, pz = np.interp(u, self.yay, E[:, 0]), np.interp(u, self.yay, E[:, 1]); nx, nz = np.interp(u, self.yay, N[:, 0]), np.interp(u, self.yay, N[:, 1])
            t = self.kok(lambda m: self(px + m * nx, y, pz + m * nz, bosluk=False), -0.45, 0.2, np.full(len(P), off)); return np.stack([px + t * nx, y, pz + t * nz], -1)
        return g


# ------------------------------------------------------------------ 2B yardımcılar
def yumusat(P, r, n=7):
    """Çokgenin köşelerini yuvarlar. r: sayı ya da köşe köşe liste."""
    P = [np.array(p, float) for p in P]; cik = []; R = r if isinstance(r, (list, tuple)) else [r] * len(P)
    for i, b in enumerate(P):
        a, c = P[i - 1], P[(i + 1) % len(P)]; u, v = a - b, c - b; lu, lv = np.linalg.norm(u), np.linalg.norm(v); u /= lu; v /= lv
        ac = math.acos(np.clip(u @ v, -1, 1)); d = min(R[i] / math.tan(ac / 2), lu * .48, lv * .48) if R[i] > 0 and ac < 3.1 else 0
        if d <= 0:
            cik.append(b); continue
        p0, p1 = b + u * d, b + v * d
        cik += [(1 - t) ** 2 * p0 + 2 * t * (1 - t) * (b * .92 + (p0 + p1) * .04) + t * t * p1 for t in np.linspace(0, 1, n)]
    return np.array(cik)


def siklastir(P, adim, kapali=True):
    P = np.array(P, float); cik = []
    for i in range(len(P) if kapali else len(P) - 1):
        a, b = P[i], P[(i + 1) % len(P)]; n = max(1, int(np.ceil(np.linalg.norm(b - a) / adim))); cik += [a + (b - a) * k / n for k in range(n)]
    if not kapali:
        cik.append(P[-1])
    return np.array(cik)


def genislet(P, e):
    """Çokgeni kenarlarına dik yönde büyütür."""
    P = np.array(P, float); alan = np.sum(P[:, 0] * np.roll(P[:, 1], -1) - np.roll(P[:, 0], -1) * P[:, 1]); s = 1 if alan > 0 else -1
    T = np.roll(P, -1, 0) - np.roll(P, 1, 0); T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-9); return P + s * e * np.stack([T[:, 1], -T[:, 0]], -1)


def ag(ad, V, F, malzeme, N=None, uv=None):
    me = bpy.data.meshes.new(ad); me.from_pydata(V.tolist(), [], [tuple(int(i) for i in f) for f in F]); me.materials.append(malzeme)
    if uv is not None:
        k = me.uv_layers.new(name='UVMap'); idx = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', idx); k.data.foreach_set('uv', uv[idx].astype(np.float32).ravel())
    me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool)); me.update()
    if N is not None:
        me.normals_split_custom_set_from_vertices(N.tolist())
    o = bpy.data.objects.new(ad, me); bpy.context.scene.collection.objects.link(o); return o


class Arac:
    def __init__(self, mlz, ad='arac'):
        self.g = Govde(); self.mlz = mlz; self.ad = ad; self.o = []
        self.kok = bpy.data.objects.new(ad, None); bpy.context.scene.collection.objects.link(self.kok)

    def tut(self, o):
        o.parent = self.kok; self.o.append(o); return o

    def yama(self, ad, kenar, tasi, malzeme, off=0.0015, adim=0.03, delik=(), uv=None):
        """Desen parçası: sınırı keskin, içi sık bir ağ olarak yüzeye taşınır. uv: (a0, a1, b0, b1) kutusu."""
        K = siklastir(kenar, adim * .6); pts = [tuple(p) for p in K]; ed = [(i, (i + 1) % len(K)) for i in range(len(K))]
        for d in delik:
            D = siklastir(d, adim * .6); n = len(pts); pts += [tuple(p) for p in D]; ed += [(n + i, n + (i + 1) % len(D)) for i in range(len(D))]
        gx, gy = np.meshgrid(np.arange(K[:, 0].min(), K[:, 0].max(), adim), np.arange(K[:, 1].min(), K[:, 1].max(), adim)); q = np.stack([gx.ravel(), gy.ravel()], -1)
        m = cokgen_uzaklik(K, q[:, 0], q[:, 1]) < -adim * .35
        for d in delik:
            m &= cokgen_uzaklik(np.array(d), q[:, 0], q[:, 1]) > adim * .35
        pts += [tuple(p) for p in q[m]]
        v, _, f, *_ = delaunay_2d_cdt([Vector(p) for p in pts], ed, [], 0, 1e-6)
        v = np.array([tuple(p) for p in v]); f = np.array([list(x) for x in f if len(x) == 3]); c = v[f].mean(1); m = cokgen_uzaklik(K, c[:, 0], c[:, 1]) < 0
        for d in delik:
            m &= cokgen_uzaklik(np.array(d), c[:, 0], c[:, 1]) > 0
        f = f[m]; P = tasi(v, off); N = self.g.normal(P[:, 0], P[:, 1], P[:, 2], bosluk=False)
        a, b, c = P[f[:, 0]], P[f[:, 1]], P[f[:, 2]]; ters = np.einsum('ij,ij->i', np.cross(b - a, c - a), N[f[:, 0]]) < 0; f[ters] = f[ters][:, ::-1]
        U = None
        if uv:
            U = np.stack([(v[:, 0] - uv[0]) / (uv[1] - uv[0]), (v[:, 1] - uv[2]) / (uv[3] - uv[2])], -1)
        return self.tut(ag(f'{self.ad}_{ad}', P, f, self.mlz[malzeme], N, U))

    def cizgi(self, ad, yol, tasi, w=0.008, malzeme='arac_bosluk', off=0.0022, r=0.0, kapali=False, adim=0.03):
        """Kapı aralığı gibi ince çizgi."""
        P = np.array(yol, float)
        if r:
            Y = yumusat(P, r) if kapali else np.vstack([P[:1], yumusat(P, [0] + [r] * (len(P) - 2) + [0])[1:-1], P[-1:]])
        else:
            Y = P
        Y = siklastir(Y, adim, kapali); n = len(Y)
        T = (np.roll(Y, -1, 0) - np.roll(Y, 1, 0)) if kapali else np.gradient(Y, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-9); D = np.stack([-T[:, 1], T[:, 0]], -1) * w / 2
        v = tasi(np.vstack([Y + D, Y - D]), off); f = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n if kapali else n - 1)]
        N = self.g.normal(v[:, 0], v[:, 1], v[:, 2], bosluk=False); f = np.array(f); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
        t = np.einsum('ij,ij->i', np.cross(b - a, c - a), N[f[:, 0]]) < 0; f[t] = f[t][:, ::-1]
        return self.tut(ag(f'{self.ad}_{ad}', v, f, self.mlz[malzeme], N))

    def hacim(self, ad, f, kutu, h, malzeme, donus=None):
        """Uzaklık alanı verilen küçük parça (ayna, jant, kol). malzeme: ad ya da (P → ad dizisi)."""
        (x0, x1), (y0, y1), (z0, z1) = kutu; X, Y, Z = np.meshgrid(np.arange(x0, x1 + h, h), np.arange(y0, y1 + h, h), np.arange(z0, z1 + h, h), indexing='ij')
        v, t, _, _ = marching_cubes(f(X, Y, Z).astype(np.float32), 0.0, spacing=(h, h, h)); v = v + np.array([x0, y0, z0]); e = h * .5
        N = np.stack([f(v[:, 0] + e, v[:, 1], v[:, 2]) - f(v[:, 0] - e, v[:, 1], v[:, 2]), f(v[:, 0], v[:, 1] + e, v[:, 2]) - f(v[:, 0], v[:, 1] - e, v[:, 2]), f(v[:, 0], v[:, 1], v[:, 2] + e) - f(v[:, 0], v[:, 1], v[:, 2] - e)], -1)
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
        a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; ters = np.einsum('ij,ij->i', np.cross(b - a, c - a), N[t[:, 0]]) < 0; t[ters] = t[ters][:, ::-1]
        if isinstance(malzeme, str):
            o = [self.tut(ag(f'{self.ad}_{ad}', v, t, self.mlz[malzeme], N))]
        else:
            s = malzeme(v[t].mean(1)); o = []
            for k in dict.fromkeys(s.tolist()):
                fk = t[s == k]; kul, ters = np.unique(fk, return_inverse=True); o.append(self.tut(ag(f'{self.ad}_{ad}_{k}', v[kul], ters.reshape(-1, 3), self.mlz[k], N[kul])))
        if donus is not None:
            for x in o:
                x.matrix_local = donus
        return o


def malzemeler(mlz, dokulu):
    """Araca özel malzemeler. dokulu: esyalar.dokulu"""
    def m(ad, c, metal=0.0, puruz=0.4, vernik=0.0, vp=0.05, isima=None, guc=0, spek=0.5):
        a = bpy.data.materials.new(ad); a.use_nodes = True; b = a.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = puruz; b.inputs['Coat Weight'].default_value = vernik; b.inputs['Coat Roughness'].default_value = vp; b.inputs['Specular IOR Level'].default_value = spek
        if isima:
            b.inputs['Emission Color'].default_value = (*isima, 1); b.inputs['Emission Strength'].default_value = guc
        mlz[ad] = a
    m('arac_boya', (0.83, 0.84, 0.845), 0, 0.42, 1.0, 0.035); m('arac_bosluk', (0.012, 0.014, 0.018), 0, 0.7); m('arac_plastik', (0.022, 0.025, 0.030), 0, 0.48); m('arac_parlak', (0.008, 0.010, 0.014), 0, 0.22, 1.0, 0.03)
    m('arac_cam', (0.010, 0.016, 0.026), 0, 0.10, 1.0, 0.012, spek=0.7); m('arac_lastik', (0.017, 0.018, 0.020), 0, 0.74); m('arac_jant', (0.56, 0.58, 0.61), 0.92, 0.27, 0.5, 0.06); m('arac_fren', (0.30, 0.31, 0.33), 0.9, 0.42); m('arac_koyumetal', (0.05, 0.055, 0.065), 0.6, 0.5)
    m('arac_krom', (0.42, 0.44, 0.47), 1.0, 0.24); m('arac_kirmizi', (0.50, 0.010, 0.012), 0, 0.16, 1.0, 0.02, (0.9, 0.02, 0.02), 0.35); m('arac_kor', (0.76, 0.045, 0.002), 0, 0.34, 0.8, 0.05); m('arac_alu', (0.66, 0.68, 0.70), 0.9, 0.34)
    m('arac_led', (0.9, 0.93, 1.0), 0, 0.3, 0.5, 0.05, (0.86, 0.93, 1.0), 5.0)
    dokulu(mlz, 'arac_giydirme', 'arac', 0.40, 0, 1.0, True); dokulu(mlz, 'arac_far', 'arac-far', 0.18, 0.9, 1.0, False); dokulu(mlz, 'arac_amblem', 'arac-amblem', 0.3, 0, 0.8, True); dokulu(mlz, 'arac_plaka', 'arac-plaka', 0.4, 0, 0.3, True)


def kur(mlz, dokulu, h=0.0125, ad='arac', merdiven=True):
    malzemeler(mlz, dokulu); A = Arac(mlz, ad); g = A.g
    # ---- gövde: ızgara düzlemi z = 0,40 m'den geçer; altı siyah plastik, üstü boya (sınır keskin çıkar)
    x = np.arange(-2.95, 2.95, h, dtype=np.float32); y = np.arange(-1.10, 1.10 + h, h, dtype=np.float32); z = np.arange(0.40 - 20 * h, 2.62, h, dtype=np.float32)
    H = np.concatenate([g(*np.meshgrid(p, y, z, indexing='ij')).astype(np.float32) for p in np.array_split(x, 12)])
    v, t, _, _ = marching_cubes(H, 0.0, spacing=(h, h, h)); v = v + np.array([x[0], y[0], z[0]]); N = g.normal(v[:, 0], v[:, 1], v[:, 2]); t = t[:, ::-1] if np.einsum('ij,ij->i', np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]), N[t[:, 0]]).mean() < 0 else t
    c = v[t].mean(1); q = np.minimum(*[np.hypot(c[:, 0] - a, c[:, 2] - b) for a, b in TEKER]); alt = (c[:, 2] < 0.40) | ((q < R_BOSLUK - 0.004) & (np.abs(c[:, 1]) < 0.975))
    for s, m in ((alt, 'arac_plastik'), (~alt, 'arac_boya')):
        f = t[s]; kul, ters = np.unique(f, return_inverse=True); A.tut(ag(f'{ad}_{m}', v[kul], ters.reshape(-1, 3), mlz[m], N[kul]))
    on, ust = g.on(), g.ust(); u0, u1 = g.yay_bul(1.17, 2.31), g.yay_bul(1.925, 1.43)
    # ---- ön cam: siyah çerçeve, üstünde koyu cam
    cam = yumusat([(u0, -0.735), (u1, -0.875), (u1, 0.875), (u0, 0.735)], [0.10, 0.07, 0.07, 0.10], 9)
    A.yama('oncam_cerceve', genislet(cam, 0.028), ust, 'arac_parlak', 0.0014); A.yama('oncam', cam, ust, 'arac_cam', 0.0030)
    for s, yol in ((-1, [(u1 + 0.012, -0.10), (u1 - 0.10, -0.42), (u1 - 0.13, -0.74)]), (1, [(u1 + 0.012, 0.62), (u1 - 0.10, 0.30), (u1 - 0.13, 0.02)])):
        A.cizgi(f'silecek{s}', yol, ust, 0.017, 'arac_plastik', 0.016, 0.1)
    # ---- kaput ve burun
    for s in (-1, 1):
        A.cizgi(f'kaput{s}', [(u1 + 0.035, s * 0.80), (u1 + 0.30, s * 0.77), (u1 + 0.62, s * 0.70), (u1 + 0.71, s * 0.62)], ust, 0.007, r=0.1)
    A.cizgi('kaput_on', [(u1 + 0.71, -0.62), (u1 + 0.735, -0.3), (u1 + 0.74, 0), (u1 + 0.735, 0.3), (u1 + 0.71, 0.62)], ust, 0.007)
    izgara = yumusat([(-0.60, 1.030), (-0.49, 0.850), (0.49, 0.850), (0.60, 1.030)], [0.03, 0.05, 0.05, 0.03]); A.yama('izgara', izgara, on, 'arac_parlak', 0.0015)
    for i in range(4):
        zz = 0.880 + 0.041 * i; e = 0.505 + 0.028 * i; A.cizgi(f'lama{i}', [(-e, zz), (0, zz), (e, zz)], on, 0.012, 'arac_krom', 0.010)
    A.yama('amblem', yumusat([(-0.088, 0.862), (0.088, 0.862), (0.088, 1.038), (-0.088, 1.038)], 0.04), on, 'arac_amblem', 0.018, 0.02, uv=(-0.088, 0.088, 0.862, 1.038))
    alt_iz = yumusat([(-0.66, 0.575), (-0.56, 0.425), (0.56, 0.425), (0.66, 0.575)], 0.045); A.yama('alt_izgara', alt_iz, on, 'arac_plastik', 0.0015)
    for i in range(3):
        zz = 0.462 + 0.038 * i; A.cizgi(f'altlama{i}', [(-0.56 - 0.02 * i, zz), (0, zz), (0.56 + 0.02 * i, zz)], on, 0.009, 'arac_koyumetal', 0.007)
    A.yama('plaka', yumusat([(-0.26, 0.655), (0.26, 0.655), (0.26, 0.765), (-0.26, 0.765)], 0.012, 4), on, 'arac_plaka', 0.012, 0.03, uv=(-0.26, 0.26, 0.655, 0.765))
    for s in (-1, 1):
        far = [(0.635, 0.985), (0.96, 0.955), (1.255, 1.000), (1.345, 1.175), (1.10, 1.165), (0.80, 1.115), (0.655, 1.065)]; F = yumusat([(s * a, b) for a, b in far], [0.03, 0.10, 0.05, 0.035, 0.10, 0.10, 0.03]); kutu = (s * 0.62, s * 1.36, 0.94, 1.19)
        A.yama(f'far_yuva{s}', genislet(F, 0.012), on, 'arac_parlak', 0.0012, 0.02); A.yama(f'far{s}', F, on, 'arac_far', 0.0035, 0.02, uv=kutu)
        A.cizgi(f'gunduz{s}', [(s * a, b) for a, b in ((0.662, 1.006), (0.785, 0.982), (0.950, 0.979), (1.245, 1.022), (1.318, 1.152))], on, 0.021, 'arac_led', 0.0050, 0.03, adim=0.02)
        a = np.linspace(0, 2 * np.pi, 25)[:-1]; A.yama(f'sis_yuva{s}', yumusat([(s * 0.76, 0.43), (s * 0.95, 0.455), (s * 0.99, 0.575), (s * 0.77, 0.55)], 0.035), on, 'arac_plastik', 0.0015, 0.02); A.yama(f'sis{s}', np.stack([s * 0.865 + 0.043 * np.cos(a), 0.503 + 0.043 * np.sin(a)], -1), on, 'arac_krom', 0.004, 0.015)
        A.cizgi(f'tampon{s}', [(s * 1.27, 0.985), (s * 1.30, 0.86), (s * 1.345, 0.775)], on, 0.007, r=0.05)
        # ---- yan yüz
        yan = g.yan(s); R = R_BOSLUK
        cam1 = yumusat([(0.43, 1.40), (1.42, 1.355), (1.60, 1.40), (1.055, 2.075), (0.90, 2.165), (0.43, 2.19)], [0.05, 0.06, 0.05, 0.12, 0.10, 0.05]); A.yama(f'yancam_cerceve{s}', genislet(cam1, 0.030), yan, 'arac_parlak', 0.0014); A.yama(f'yancam{s}', cam1, yan, 'arac_cam', 0.0030)
        A.cizgi(f'direk{s}', [(1.205, 1.365), (1.205, 1.89)], yan, 0.030, 'arac_parlak', 0.0042)
        A.cizgi(f'kapi_on{s}', [(1.86, 1.355), (1.62, 1.22), (1.385, 0.86), (1.318, 0.60), (1.300, 0.415), (0.315, 0.415), (0.315, 2.285), (0.90, 2.275), (1.13, 2.155), (1.74, 1.475)], yan, 0.0085, r=0.07)
        A.cizgi(f'kapi_yan{s}', [(0.315, 2.33), (-1.02, 2.33), (-1.02, 0.415), (0.315, 0.415)], yan, 0.0085, r=0.06); A.cizgi(f'ray{s}', [(-1.02, 1.335), (-2.50, 1.335)], yan, 0.021, 'arac_plastik', 0.0025)
        for hx in (0.445, 0.185):
            A.yama(f'kolcuk{s}{hx}', yumusat([(hx - 0.085, 1.165), (hx + 0.085, 1.165), (hx + 0.085, 1.235), (hx - 0.085, 1.235)], 0.034), yan, 'arac_plastik', 0.0040, 0.02)
            A.cizgi(f'kol{s}{hx}', [(hx - 0.078, 1.203), (hx + 0.078, 1.203)], yan, 0.026, 'arac_boya', 0.024, adim=0.02)
        A.yama(f'stop{s}', yumusat([(-2.775, 1.02), (-2.655, 1.02), (-2.640, 1.78), (-2.755, 1.78)], 0.03), yan, 'arac_kirmizi', 0.004, 0.015)
        # araç giydirmesi: teker boşluklarında ve camda kesilir
        W = (-2.62, 1.98, 0.402, 2.262); a = np.linspace(0, 2 * np.pi, 73)[:-1]; delik = [np.stack([cx + (R + 0.055) * np.cos(a), cz + (R + 0.055) * np.sin(a)], -1) for cx, cz in TEKER]
        A.yama(f'giydirme{s}', [(-2.62, 0.402), (1.98, 0.402), (1.98, 1.20), (0.30, 1.30), (0.30, 2.262), (-2.62, 2.262)], yan, 'arac_giydirme', 0.0010, 0.035, delik, W if s < 0 else (W[1], W[0], W[2], W[3]))
        # ---- ayna
        ym = 1.135

        def ayna(X, Y, Z, s=s):
            yy = s * Y - ym; k = 1 - 0.16 * np.clip((Z - 1.50) / 0.2, -1, 1); q = [np.abs(X - 1.545 + 0.10 * (yy)) - 0.052, np.abs(yy) - 0.082 * k, np.abs(Z - 1.555) - 0.150]
            d = np.sqrt(sum(np.maximum(a, 0) ** 2 for a in q)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - 0.034
            kol = np.sqrt(np.maximum(np.abs(X - 1.56) - 0.028, 0) ** 2 + np.maximum(np.abs(s * Y - 1.02) - 0.09, 0) ** 2 + np.maximum(np.abs(Z - 1.375 - 0.10 * (s * Y - 1.02)) - 0.020, 0) ** 2) - 0.014
            alt = np.sqrt(np.maximum(np.abs(X - 1.55) - 0.026, 0) ** 2 + np.maximum(np.abs(yy) - 0.045, 0) ** 2 + np.maximum(np.abs(Z - 1.40) - 0.02, 0) ** 2) - 0.016
            return ymin(d, ymin(kol, alt, 0.03), 0.035)
        A.hacim(f'ayna{s}', ayna, ((1.40, 1.70), tuple(sorted((s * 0.90, s * 1.34))), (1.32, 1.80)), 0.006, lambda P: np.where((P[:, 0] > 1.532) & (P[:, 2] > 1.440), 'arac_boya', 'arac_plastik'))
        A.cizgi(f'sinyal{s}', [(1.735, 1.255), (1.815, 1.270)], yan, 0.020, 'arac_kor', 0.004, adim=0.02)
    # ---- tekerler
    for cx, cz in TEKER:
        for s in (-1, 1):
            teker(A, cx, cz, s)
    if merdiven:
        tavan(A)
    return A.kok


def teker(A, cx, cz, s):
    """Lastik (z ekseni aks, dışı +z) ve beş çift kollu jant."""
    from geometri import T, silindir, torna, Parca, nesneye
    R = cz - 0.004; d = T(cx, s * 0.872, cz, 90 if s < 0 else -90); p = Parca(f'{A.ad}_teker')
    pr = [(0.228, -0.105), (0.246, -0.112), (0.300, -0.118), (R - 0.022, -0.108), (R - 0.006, -0.092), (R, -0.070), (R, 0.070), (R - 0.006, 0.092), (R - 0.022, 0.108), (0.318, 0.1165), (0.312, 0.1195), (0.300, 0.120), (0.292, 0.1170), (0.270, 0.1150), (0.250, 0.1110), (0.244, 0.1140), (0.236, 0.1100), (0.226, 0.0980)]
    p.ekle('arac_lastik', torna(pr, 96, kapat=False)); p.ekle('arac_jant', torna([(0.232, 0.103), (0.236, 0.112), (0.231, 0.117), (0.223, 0.112), (0.214, 0.090), (0.206, 0.040), (0.203, -0.09)], 96, kapat=False))
    p.ekle('arac_koyumetal', silindir(0.206, 0.02, 64, 0.004, 1), T(0, 0, -0.06)); p.ekle('arac_fren', silindir(0.158, 0.016, 64, 0.003, 1), T(0, 0, 0.004)); p.ekle('arac_kor', silindir(0.030, 0.012, 32, 0.004, 2), T(0, 0, 0.0935))
    for i in range(5):
        a = math.tau * (i + .5) / 5; p.ekle('arac_koyumetal', silindir(0.0085, 0.010, 14, 0.002, 1), T(0.047 * math.cos(a), 0.047 * math.sin(a), 0.090))
    o = nesneye(p, A.mlz); o.matrix_local = d; A.tut(o)

    def jant(X, Y, Z):
        r = np.hypot(X, Y); f = np.arctan2(Y, X); dilim = 2 * np.pi / 5; f = np.abs((f + dilim / 2) % dilim - dilim / 2)  # aynalı dilim
        x, y = r * np.cos(f), r * np.sin(f); e = 0.022 + 0.115 * np.clip(x - 0.05, 0, 1) * 1.05; kol = np.abs(y - e) - (0.0165 - 0.030 * np.clip(x - 0.05, 0, 0.2)); kol = np.maximum(kol * 0.98, x - 0.226)
        d2 = ymin(ymin(kol, r - 0.066, 0.030), np.abs(r - 0.216) - 0.012, 0.022); z0 = 0.088 - 0.030 * np.sin(np.pi * np.clip(r / 0.215, 0, 1)) ** 1.2
        return ymaks(d2, np.abs(Z - z0 + 0.016) - 0.016, 0.014)
    for o in A.hacim('jant', jant, ((-0.236, 0.236), (-0.236, 0.236), (0.0, 0.13)), 0.0042, 'arac_jant'):
        o.matrix_local = d


def tavan(A):
    """Tavan çubukları ve merdiven."""
    from geometri import T, boru, kutu, Parca, nesneye
    g = A.g; p = Parca(f'{A.ad}_tavan'); zt = lambda x, y: float(g.kok(lambda m: g(np.array([x]), np.array([y]), m), 2.0, 2.8, np.zeros(1))[0])  # noqa: E731
    for cx in (-2.05, -0.95, 0.15):
        z = zt(cx, 0) + 0.060
        p.ekle('arac_plastik', kutu(0.046, 1.50, 0.024, 0.010, 3), T(cx, 0, z))
        for s in (-1, 1):
            e = zt(cx, s * 0.73); p.ekle('arac_plastik', kutu(0.052, 0.040, z - e + 0.014, 0.010, 2), T(cx, s * 0.73, (z + e) / 2 - 0.003))
    z = zt(-0.95, 0) + 0.060 + 0.046
    for s in (-1, 1):
        p.ekle('arac_alu', kutu(3.25, 0.026, 0.066, 0.007, 2), T(-0.90, -0.40 + s * 0.20, z))
        for sx in (-1, 1):
            p.ekle('arac_plastik', kutu(0.05, 0.034, 0.074, 0.010, 2), T(-0.90 + sx * 1.62, -0.40 + s * 0.20, z))
    for i in range(12):
        p.ekle('arac_alu', boru([(-2.40 + i * 0.2727, -0.59, z), (-2.40 + i * 0.2727, -0.21, z)], 0.014, 0, 12))
    o = nesneye(p, A.mlz); A.tut(o)
