#!/usr/bin/env python3
"""Blender çıktılarını (posterler.py) site görsellerine çevirir: AVIF + WebP, birden çok genişlik, manifest kaydı.

    python3 scripts/3d/gorsel.py <poster-klasoru> [ad ...]
    python3 scripts/3d/gorsel.py yer <acik-posteri-klasoru> <yerler.py-klasoru>   # 3D parça haritası + yerler.json

Posterler saydamdır (sayfa zemini beyazdır). Duvar gölgesi, cisim maskesiyle ayrılır, laciverte boyanır ve
kare kenarında söner; böylece beyaz sayfada çerçeve izi kalmaz. Makro kareler beyaz zemine basılır.
Gerekli: numpy, Pillow (AVIF destekli).
"""
import json, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

KOK = Path(__file__).resolve().parents[2]
HEDEF = KOK / 'src/assets/img'
PARCA = ['esanjor', 'yanma', 'fan', 'gazvalfi', 'tank', 'pompa', 'plaka', 'anakart',
         # parcalar.py: bilgi merkezindeki diğer parçalar ve çalışma prensibi kesitleri
         'vana', 'turbin', 'debi', 'akisanahtari', 'emniyet', 'doldurma', 'purjor', 'basinc', 'ntc', 'sicaklik', 'limit', 'prosestat', 'baca', 'gazdagitim', 'atesleme', 'iyon', 'alev', 'sigorta', 'sifon', 'filtre', 'gider', 'manometre',
         'pompakesit', 'tankkesit', 'vanakesit', 'gazhava', 'yogusma', 'fark']
ILCE = ['kecioren', 'cankaya', 'yenimahalle', 'etimesgut', 'mamak', 'sincan', 'altindag', 'pursaklar', 'golbasi']
MAKRO = ['tamir', 'bakim', 'revizyon', 'anakart', 'petek', 'ariza']
IS = {
    'gece': ('gece-kombi', [360, 560, 900, 1200], 56), 'gece-kapak': ('gece-kapak', [360, 560, 900], 54), 'gece-usta': ('gece-usta', [280, 420, 680, 1072], 54),
    'gece-oda': ('gece-oda', [1100, 1600, 2200, 3100], 46), 'gece-oda-m': ('gece-oda-m', [480, 800, 1200], 46),
    'kapali': ('uc-kapali', [420, 640, 900, 1200], 62), 'acik': ('uc-acik', [480, 800, 1200], 60), 'ayrik': ('uc-ayrik', [480, 800, 1200], 60),
    'sistem': ('uc-sistem', [640, 1000, 1600], 58), 'sistem-mobil': ('uc-sistem-mobil', [480, 760, 1080], 58),
    **{f'parca-{p}': (f'uc-parca-{p}', [120, 320, 640], 60) for p in PARCA},
    **{f'makro-{m}': (f'makro-{m}', [480, 800, 1200], 58) for m in MAKRO},
    # eşyalar (esyalar.py) ve ilçe maketleri (maketler.py)
    **{f'adim-{a}': (f'adim-{a}', [360, 560, 960], 58) for a in ('talep', 'randevu', 'teshis', 'teslim')},
    **{f'is-{a}': (f'is-{a}', [240, 400, 800], 58) for a in ('basinc', 'teklif', 'su')},
    **{f'is-{a}': (f'is-{a}', [240, 400, 800, 1200], 58) for a in ('ariza', 'bakim', 'petek', 'model', 'kullanim', 'verim', 'sozluk')},  # bilgi merkezi başlıklarında da kullanılır
    # blog kapakları (yazilar.py)
    **{f'yazi-{a}': (f'yazi-{a}', [240, 480, 960], 58) for a in ('ev', 'kayip', 'co', 'tasinma', 'dukkan', 'pompa', 'apartman', 'yaz', 'garanti', 'belge', 'tadilat', 'bebek', 'yasli', 'hata', 'sayac', 'petek')},
    'uc-kayit': ('uc-kayit', [480, 760, 1100], 58), 'uc-soru': ('uc-soru', [420, 640, 960], 58), 'uc-etiket': ('uc-etiket', [420, 640, 1100], 58), 'uc-arac': ('uc-arac', [480, 760, 1200], 58), 'gece-arac': ('gece-arac', [420, 760, 1400], 56), 'uc-canta': ('uc-canta', [360, 560, 1000], 58),
    'uc-multimetre': ('uc-multimetre', [360, 560, 1000], 58), 'uc-manometre': ('uc-manometre', [360, 560, 1000], 60), 'uc-ibre': ('uc-ibre', [360, 560, 1000], 60), 'uc-ekran': ('uc-ekran', [420, 700, 1200], 58), 'uc-igne': ('uc-igne', [120, 240, 480], 60),
    **{f'ilce-{i}': (f'maket-{i}', [360, 560, 960], 58) for i in ILCE},
}
ZEMIN = (255, 255, 255)
GOLGE_RENK = np.array([11, 37, 69], dtype=np.float32) / 255  # sitenin laciverti
GOLGE_GUC = 0.62
GECE_RENK = np.array([3, 11, 25], dtype=np.float32) / 255


def golge_ayir(im, maske, renk=GOLGE_RENK, guc=GOLGE_GUC):
    """Siyah gölgeyi cisimden ayırır; laciverte (lacivert panolarda koyu geceye) boyar, kare kenarına doğru söndürür."""
    d = np.asarray(im, dtype=np.float32) / 255
    ao = np.asarray(maske.convert('RGBA').getchannel('A'), dtype=np.float32) / 255
    a = d[..., 3]
    # zeminin altında kalan cisim maskede görünür, görselde yalnız gölgedir: maskeden çıkar
    siyah = d[..., :3].max(axis=2) < 0.03
    gizli = Image.fromarray((((ao - a) > 0.1) & siyah).astype(np.uint8) * 255)
    if gizli.getbbox():
        gizli = gizli.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(15))
        ao = np.where((np.asarray(gizli) > 0) & siyah, 0, ao)
    ao = np.minimum(ao, a)
    gs = np.clip((a - ao) / np.maximum(1 - ao, 1e-3), 0, 1)
    h, w = a.shape
    x = np.minimum(np.arange(w), np.arange(w)[::-1]) / w; y = np.minimum(np.arange(h), np.arange(h)[::-1]) / h
    yum = lambda v, u: (lambda t: t * t * (3 - 2 * t))(np.clip(v / u, 0, 1))  # noqa: E731
    gs = gs * guc * yum(x, 0.24)[None, :] * yum(y, 0.22)[:, None]
    kat = gs * (1 - ao); yeni = ao + kat
    c = (d[..., :3] * a[..., None] + renk * kat[..., None]) / np.maximum(yeni, 1e-4)[..., None]
    return Image.fromarray((np.dstack([np.clip(c, 0, 1) * (yeni > 1e-3)[..., None], yeni]) * 255 + 0.5).astype(np.uint8), 'RGBA')


def kucult(im, en):
    boy = round(im.height * en / im.width)
    if im.mode != 'RGBA':
        return im.resize((en, boy), Image.LANCZOS)
    # saydam kenarda koyu ya da açık hale oluşmasın: önceden çarpılmış renkle küçült
    d = np.asarray(im, dtype=np.float32) / 255
    a = d[..., 3]
    kat = [Image.fromarray(k).resize((en, boy), Image.LANCZOS) for k in (*(d[..., i] * a for i in range(3)), a)]
    r, g, b, a = (np.asarray(k) for k in kat)
    a = np.clip(a, 0, 1); bol = np.maximum(a, 1e-4)
    c = np.dstack([np.clip(k / bol, 0, 1) * (a > 1e-3) for k in (r, g, b)] + [a])
    return Image.fromarray((c * 255 + 0.5).astype(np.uint8), 'RGBA')


ODA = (18.0, 13.0, 6.6, 7.4)      # scripts/3d/oda.py CERCEVE: kombinin ortasından sola, sağa, yukarı, aşağı (birim)
ODA_M = (5.5, 11.0)               # telefonda inen bölüm: sola, sağa


def kaynak_dosya(klasor, ad):
    return klasor / {'gece-usta': 'gece-usta.png', 'gece-oda-m': 'poster-gece-oda.png'}.get(ad, f'poster-{ad}.png')


def isle(f, ad, cikis, enler, kalite):
    im = Image.open(f).convert('RGB' if ad.startswith('gece-oda') else 'RGBA')
    if ad == 'gece-oda-m':
        b = im.width / (ODA[0] + ODA[1]); im = im.crop((round((ODA[0] - ODA_M[0]) * b), 0, round((ODA[0] + ODA_M[1]) * b), im.height))
    m = f.with_name(f.name.replace('poster-', 'maske-'))
    if m != f and m.exists():
        im = golge_ayir(im, Image.open(m), *((GECE_RENK, 0.9) if ad == 'gece-arac' else ()))
    if ad.startswith('makro-'):
        z = Image.new('RGBA', im.size, ZEMIN + (255,)); z.alpha_composite(im); im = z.convert('RGB')
    elif ad.startswith('parca-'):
        # parçayı dolduran kareye kırp (kenarda %5 boşluk)
        k = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
        o = max(k[2] - k[0], k[3] - k[1]) * 1.1; cx, cy = (k[0] + k[2]) / 2, (k[1] + k[3]) / 2
        tuval = Image.new('RGBA', (round(o), round(o)), (0, 0, 0, 0)); tuval.paste(im, (round(o / 2 - cx), round(o / 2 - cy))); im = tuval
    boyut = []
    for en in enler:
        k = kucult(im, en); y = HEDEF / f'{cikis}-{en}'
        k.save(f'{y}.avif', quality=kalite, speed=4, max_threads=1)
        k.save(f'{y}.webp', quality=82 if en > 200 else 86, method=6)
        boyut.append(f"{en}: {Path(f'{y}.avif').stat().st_size // 1024}/{Path(f'{y}.webp').stat().st_size // 1024} KB")
    return cikis, {'w': enler[-1], 'h': round(im.height * enler[-1] / im.width), 'widths': enler}, boyut


# ------------------------------------------------------------------ 3D parça haritası (yerler.py)
YER_EN = [400, 800]
# Numaralı genel görünümdeki 22 parça; sıra content/bilgi-merkezi.mjs `legend` listesiyle aynıdır
GENEL = ['baca-sistemi', 'fan-motoru', 'hava-prosestati', 'ana-esanjor', 'bruler', 'atesleme-elektrodu', 'iyonizasyon-elektrodu', 'gaz-valfi', 'genlesme-tanki', 'limit-termostat', 'ntc-sensoru',
         'uc-yollu-vana', 'plakali-esanjor', 'akis-turbini', 'sirkulasyon-pompasi', 'su-basinc-sensoru', 'emniyet-ventili', 'kondens-sifonu', 'elektronik-ana-kart', 'manometre', 'doldurma-muslugu', 'tesisat-filtresi']


def soluk(im, guc=0.36):
    """Açık kombi posteri: renksiz, açık mavi-gri; renkli parça üstünde öne çıkar."""
    d = np.asarray(im, dtype=np.float32) / 255
    p = 1 - (1 - d[..., :3] @ np.array([.2126, .7152, .0722], dtype=np.float32)) ** 0.9 * guc
    return Image.fromarray((np.dstack([p * 0.945, p * 0.97, p, d[..., 3]]) * 255 + 0.5).astype(np.uint8), 'RGBA')


def cizgili(im, renk=(224, 52, 0), kalin=0.0032, hale=0.55):
    """Parçanın çevresine ince kontur ve yumuşak ışık koyar (kalın: görsel eninin oranı)."""
    a = im.getchannel('A'); bulanik = lambda r: np.asarray(a.filter(ImageFilter.GaussianBlur(r * im.width)), dtype=np.float32) / 255  # noqa: E731
    o = np.maximum(np.clip(bulanik(kalin) * 3.2, 0, 1), bulanik(0.013) * hale)
    alt = Image.fromarray((np.dstack([np.broadcast_to(np.array(renk, dtype=np.float32) / 255, (*o.shape, 3)), o]) * 255 + 0.5).astype(np.uint8), 'RGBA')
    alt.alpha_composite(im)
    return alt


def capa(im):
    """Kılavuz çizgisinin değeceği nokta (yüzde): parçanın ağırlık merkezine yakın, kenarından uzak bir yer."""
    a = np.asarray(im.getchannel('A').resize((250, 250), Image.LANCZOS)) > 110; ys, xs = np.nonzero(a); cy, cx = ys.mean(), xs.mean()
    ic, kat = a.copy(), np.zeros(a.shape)
    while ic.any():
        kat += ic; ic = ic & np.roll(ic, 1, 0) & np.roll(ic, -1, 0) & np.roll(ic, 1, 1) & np.roll(ic, -1, 1)
    puan = np.where(a, np.minimum(kat, 7) * 1.6 - np.hypot(*(np.indices(a.shape) - np.array([cy, cx])[:, None, None])) * 0.5, -1e9); y, x = np.unravel_index(puan.argmax(), puan.shape)
    return [round(float(x) / 2.5, 1), round(float(y) / 2.5, 1)], int(a.sum())


def yer_bas(ad, im, enler, kalite=54):
    for en in enler:
        k = kucult(im, en) if en != im.width else im; y = HEDEF / f'{ad}-{en}'
        k.save(f'{y}.avif', quality=kalite, speed=4); k.save(f'{y}.webp', quality=80, method=6)
    return {'w': enler[-1], 'h': enler[-1], 'widths': enler}


def yer_haritasi(acik, klasor):
    man = json.loads((HEDEF / 'manifest.json').read_text()); yer = {}; N = 1200
    ac = lambda f: kucult(Image.open(f).convert('RGBA'), N)  # noqa: E731
    taban = soluk(kucult(golge_ayir(Image.open(acik / 'poster-acik.png').convert('RGBA'), Image.open(acik / 'maske-acik.png')), N)); man['yer-taban'] = yer_bas('yer-taban', taban, YER_EN)
    ham = {f.stem[4:]: ac(f) for f in sorted(klasor.glob('yer-*.png'))}
    for ad in ('isitma', 'sicak-su'):
        im = taban.copy(); im.alpha_composite(cizgili(ham.pop(ad), (11, 37, 69), 0.0016, 0.16)); man[f'yer-{ad}'] = yer_bas(f'yer-{ad}', im, YER_EN)
    for ad, im in ham.items():
        nokta, alan = capa(im); yer[ad] = [*nokta, alan]; man[f'yer-{ad}'] = yer_bas(f'yer-{ad}', cizgili(im), YER_EN)
    genel = taban.copy()
    for ad in sorted(GENEL, key=lambda a: -yer[a][2]):  # büyük parça altta
        genel.alpha_composite(cizgili(ham[ad], (255, 255, 255), 0.0022, 0.2))
    man['yer-genel'] = yer_bas('yer-genel', genel, [480, 800, 1200])
    (HEDEF / 'manifest.json').write_text(json.dumps(man, ensure_ascii=False, indent=1) + '\n'); (KOK / 'src/assets/3d/yerler.json').write_text(json.dumps(yer) + '\n')
    print(len(yer), 'parça')


def main():
    if sys.argv[1] == 'yer':
        return yer_haritasi(Path(sys.argv[2]), Path(sys.argv[3]))
    kaynak = Path(sys.argv[1]); secim = set(sys.argv[2:])
    yol = HEDEF / 'manifest.json'; man = json.loads(yol.read_text())
    # sahneler.py: bilgi merkezi, arıza ve hizmet sayfalarının çizimleri; ad klasördeki dosyadan gelir
    IS.update({ad: (ad, [480, 800, 1200] if ad.startswith('sahne-hizmet-') else [400, 800], 58) for ad in (f.stem[7:] for f in sorted(kaynak.glob('poster-sahne-*.png')))})
    is_ = [(kaynak_dosya(kaynak, ad), ad, *b) for ad, b in IS.items() if (not secim or ad in secim) and kaynak_dosya(kaynak, ad).exists()]
    with ProcessPoolExecutor(3) as h:
        for cikis, kayit, boyut in h.map(isle, *zip(*is_)):
            man[cikis] = kayit
            print(cikis, *boyut, sep=' · ')
    yol.write_text(json.dumps(man, ensure_ascii=False, indent=1) + '\n')


if __name__ == '__main__':
    main()
