#!/usr/bin/env python3
""""KOMBİ BEYAZ EŞYA ANKARA" branda tabela: kasaya gerdirilen baskılı branda (frontlit), koyu lacivert zemin.

Kullanım: npm run tabela-branda            → 400×100 cm (varsayılan)
          python3 scripts/tabela-branda.py 500 120   → başka ölçü (görünen yüz, cm)
          (ardından node scripts/tabela-cikti.cjs out/tabela-branda → PDF/PNG)

Ölçü ve germe payı:
- Verilen ölçü kasanın GÖRÜNEN yüzüdür. Baskı dosyasında her kenara 5 cm germe payı eklenir;
  bu pay kasanın arkasına sarılır, zemin rengi oraya kadar uzanır, yazı içermez.
- Kontrol görselinde kırmızı çizgi kasa kenarı (katlama yeri), mavi kesik çizgi 5 cm güvenli alandır.
- Ölçü değişince yerleşim yeniden hesaplanır (isim, telefon ve site boyu genişliğe göre sığdırılır).

Güneşe dayanıklılık:
- Zemin koyu lacivert; turuncu (en hızlı solan renk) yalnızca harf kenarlarında, simgede ve ince çizgilerde.
- Beyaz alanlar brandanın kendi beyazıdır (mürekkep yok, solmaz).
- Fotoğraf ve renk geçişi yok; düz renk, solvent/UV mürekkep, frontlit branda.

Metin: KOMBİ / BEYAZ EŞYA / ANKARA; telefon yeşil ve büyük (telefon simgesi yok), yanında WhatsApp logosu;
KOMBI724ANKARA.COM tıklanan bir düğme olarak; bantta BAKIM · TAMİRAT · REVİZYON · PETEK TEMİZLİĞİ.
"Beyaz eşya" yalnızca dükkân tabelası içindir; kombi724ankara.com sitesine girmez.
"""
import importlib.util, json, math, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabela as T
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.areaPen import AreaPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

_spec = importlib.util.spec_from_file_location('kbe', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tabela-kbe.py'))
KBE = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(KBE)   # sembol(), wa_rozet(), cizgi_ikon()

T.OUT = os.path.join(T.ROOT, 'out', 'tabela-branda')
os.makedirs(T.OUT, exist_ok=True)
T.TASMA = 5   # germe payı (cm), kasanın arkasına sarılır

ZEMIN, DERIN, BEYAZ, TURUNCU, YESIL, GOLGE = '#0B2545', '#061830', '#FFFFFF', '#E03400', '#25D366', '#02101F'
BASLIK = T.Dizgi(800, 125)
YAZI = T.Dizgi(700, 100)
KALIN = T.KALIN
CAP = T.CAP
TEL = T.TEL
SITE = 'KOMBI724ANKARA.COM'          # alan adı: Latin büyük I
HIZMET = ['BAKIM', 'TAMİRAT', 'REVİZYON', 'PETEK TEMİZLİĞİ']
KURE = '<circle cx="12" cy="12" r="9"/><path d="M3.4 9h17.2M3.4 15h17.2M12 3c-2.6 2.6-3.8 5.6-3.8 9s1.2 6.4 3.8 9M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9"/>'
IMLEC = 'M0 0V19.2L4.6 14.9 7.7 22 11.1 20.5 8 13.6H14.2Z'   # fare oku, ucu (0,0)


def yol_ayri(dz, metin, boy, x, y, aralik=0):
    """Harf konturlarını dış kontur ve iç boşluk (A, B, 0 gibi harflerin içi) olarak ayırır."""
    s, px, dis, delik = boy / dz.upm, x, [], []
    for ch in metin:
        t, g = dz._glif(ch)
        gs = t.getGlyphSet()
        rec = DecomposingRecordingPen(gs); gs[g].draw(rec)
        konturlar, cur = [], []
        for op, args in rec.value:
            cur.append((op, args))
            if op in ('closePath', 'endPath'):
                konturlar.append(cur); cur = []
        alan = []
        for k in konturlar:
            ap = AreaPen(gs)
            for op, args in k: getattr(ap, op)(*args)
            alan.append(ap.value)
        if konturlar:
            isaret = alan[max(range(len(alan)), key=lambda i: abs(alan[i]))] > 0
            for k, a in zip(konturlar, alan):
                pen = SVGPathPen(gs); tp = TransformPen(pen, (s, 0, 0, -s, px, y))
                for op, args in k: getattr(tp, op)(*args)
                (dis if (a > 0) == isaret else delik).append(pen.getCommands())
        px += t['hmtx'][g][0] * s + aralik
    return ' '.join(dis), ' '.join(delik)


def cerceveli(dz, metin, boy, x, y, aralik, dolgu, halkalar, golge_k=0.0, zemin=ZEMIN):
    """Kenarı renkli halkalarla çevrili harfler. halkalar: [(renk, kalınlık cm)], içten dışa.
    Harflerin içi (A, B, 0...) zemin rengiyle temiz bırakılır, uzaktan okunurluk bozulmaz."""
    dis, delik = yol_ayri(dz, metin, boy, x, y, aralik)
    tum = (dis + ' ' + delik).strip()
    top = sum(k for _, k in halkalar)
    g = []
    if golge_k:
        g.append(f'<path d="{tum}" transform="translate({golge_k} {golge_k})" fill="{GOLGE}" stroke="{GOLGE}" '
                 f'stroke-width="{2 * top:.2f}" stroke-linejoin="round"/>')
    acc = top
    for renk, k in reversed(halkalar):
        g.append(f'<path d="{tum}" fill="{renk}" stroke="{renk}" stroke-width="{2 * acc:.2f}" stroke-linejoin="round"/>')
        acc -= k
    g.append(f'<path d="{tum}" fill="{dolgu}"/>')
    if delik:
        g.append(f'<path d="{delik}" fill="{zemin}"/>')
    return ''.join(g)


def branda(W=400, H=100):
    o = H / 100                                  # dikey ölçek (tasarım 100 cm yükseklik için)
    K = 7 * o                                    # kenar boşluğu (kasa dudağı + nefes)
    BANT_Y = 74 * o
    t = T.TASMA
    k = []                                       # (kimlik, svg, merkez x, merkez y)
    k.append(('zemin', f'<rect x="{-t}" y="{-t}" width="{W + 2 * t}" height="{BANT_Y + t}" fill="{ZEMIN}"/>', W / 2, BANT_Y / 2))
    k.append(('bant', f'<rect x="{-t}" y="{BANT_Y}" width="{W + 2 * t}" height="{H - BANT_Y + t}" fill="{DERIN}"/>'
              f'<rect x="{-t}" y="{BANT_Y}" width="{W + 2 * t}" height="{1.1 * o}" fill="{TURUNCU}"/>', W / 2, (BANT_Y + H) / 2))
    UC = BANT_Y / 2 + 0.5 * o                    # üst alanın dikey ortası
    # --- Sol: resmî sembol (görünür kısmı 64 birimlik kutuda x 6.5–57.5, y 8–54) ---
    SB = 64 * o
    sv = SB / 64
    sx, sy = K - 6.5 * sv, UC - 31 * sv
    k.append(('sembol', KBE.sembol(sx, sy, SB, BEYAZ), K + 25.5 * sv, UC))
    # --- İsim: üç satır, beyaz harf + turuncu ve beyaz kenar + gölge ---
    halka = [(TURUNCU, 1.0 * o), (BEYAZ, 0.55 * o)]
    halka_ank = [(BEYAZ, 1.0 * o), (TURUNCU, 0.55 * o)]
    hk = sum(x for _, x in halka)
    ix = K + 51 * sv + 6 * o + hk
    # --- Sağ: telefon (yeşil, büyük) + WhatsApp; altında site düğmesi ---
    tel_halka = [(BEYAZ, 0.6 * o)]
    best = None
    for b in [v / 10 for v in range(int(19 * o * 10), int(11 * o * 10), -1)]:       # isim puntosu
        ia = 1.0 * o
        iw = BASLIK.genislik('BEYAZ EŞYA', b, ia)
        if 3 * b * CAP + 2 * 6.2 * o > BANT_Y - 13 * o:
            continue
        kalan = W - K - (ix + iw + hk + 12 * o)
        for tb in [v / 10 for v in range(int(22 * o * 10), int(12 * o * 10), -1)]:  # telefon puntosu
            tc = tb * CAP
            r = tc * 0.62
            if 2 * r + 1.5 * o + 3.5 * o + KALIN.genislik(TEL, tb, 0.25 * o) + 0.6 * o <= kalan:
                if tc >= b * CAP * 1.12:          # telefon isimden belirgin büyük
                    best = (b, tb); break
        if best:
            break
    assert best, 'isim ve telefon bu ölçüye sığmadı'
    b, tb = best
    bc, tc = b * CAP, tb * CAP
    adim = bc + 6.2 * o
    y1 = UC - (3 * bc + 2 * 6.2 * o) / 2 + bc
    for i, metin in enumerate(['KOMBİ', 'BEYAZ EŞYA', 'ANKARA']):
        yy = y1 + i * adim
        if metin == 'ANKARA':
            svg = cerceveli(BASLIK, metin, b, ix, yy, 1.0 * o, TURUNCU, halka_ank, 1.1 * o)
        else:
            svg = cerceveli(BASLIK, metin, b, ix, yy, 1.0 * o, BEYAZ, halka, 1.1 * o)
        k.append((f'isim-{i + 1}', svg, ix + BASLIK.genislik(metin, b, 1.0 * o) / 2, yy - bc / 2))
    isim_son = ix + BASLIK.genislik('BEYAZ EŞYA', b, 1.0 * o) + hk
    # Telefon satırı (sağa yaslı)
    r = tc * 0.62
    tw = KALIN.genislik(TEL, tb, 0.25 * o)
    tx = W - K - 0.6 * o - tw
    rcx = tx - 3.5 * o - r
    sag_sol = rcx - r - 1.5 * o                  # sağ sütunun sol kenarı
    blok_h = tc + 9 * o + 17 * o                 # telefon + boşluk + düğme
    ty = UC - blok_h / 2 + tc - 1.5 * o
    k.append(('whatsapp', KBE.wa_rozet(rcx, ty - tc / 2, r), rcx, ty - tc / 2))
    k.append(('telefon', cerceveli(KALIN, TEL, tb, tx, ty, 0.25 * o, YESIL, tel_halka, 0.9 * o), tx + tw / 2, ty - tc / 2))
    # Site düğmesi: beyaz yüz, turuncu "basılma" kenarı, küre simgesi, büyük harf adres
    dx, dy = sag_sol, ty + 9 * o
    dw, dh = W - K - dx, 15 * o
    derin = 2.0 * o
    sb = 12 * o
    while True:
        sw = YAZI.genislik(SITE, sb, 0.3 * o)
        if 4 * o + dh * 0.62 + 3 * o + sw + 18 * o <= dw: break
        sb -= 0.1
    sc = sb * CAP
    ik = dh * 0.62
    ix0 = dx + 4 * o
    k.append(('site-kenar', f'<rect x="{dx}" y="{dy + derin}" width="{dw}" height="{dh}" rx="{3.2 * o}" fill="{TURUNCU}"/>', dx + dw / 2, dy + dh / 2))
    k.append(('site', f'<rect x="{dx}" y="{dy}" width="{dw}" height="{dh}" rx="{3.2 * o}" fill="{BEYAZ}"/>'
              + KBE.cizgi_ikon(KURE, ix0 + ik / 2, dy + dh / 2, ik, ZEMIN, 2.1)
              + f'<path fill="{ZEMIN}" d="{YAZI.yol(SITE, sb, ix0 + ik + 3 * o, dy + dh / 2 + sc / 2, aralik=0.3 * o)}"/>', dx + dw / 2, dy + dh / 2))
    # Fare oku düğmenin sağ ucuna tıklıyor; ucun çevresinde tıklama ışınları
    ux, uy = dx + dw - 10 * o, dy + dh * 0.62
    ims = 15 * o / 22
    isinlar = ''.join(
        f'<path d="M{ux + 3.4 * o * math.cos(math.radians(a)):.2f} {uy + 3.4 * o * math.sin(math.radians(a)):.2f}'
        f'L{ux + 7.2 * o * math.cos(math.radians(a)):.2f} {uy + 7.2 * o * math.sin(math.radians(a)):.2f}" '
        f'stroke="{TURUNCU}" stroke-width="{1.3 * o}" stroke-linecap="round"/>' for a in (180, 225, 270))
    k.append(('tik', isinlar, ux, uy))
    k.append(('imlec', f'<path transform="translate({ux} {uy}) scale({ims})" d="{IMLEC}" fill="{BEYAZ}" stroke="{ZEMIN}" '
              f'stroke-width="{1.5 / ims * o:.2f}" stroke-linejoin="round"/>', ux + 5 * o, uy + 8 * o))
    assert uy + 22 * ims < BANT_Y - 1 * o, 'fare oku banda taşıyor'
    assert isim_son + 8 * o < sag_sol, 'isim ile telefon çakışıyor'
    # --- Alt bant: hizmetler, turuncu noktalarla ---
    hb, ara = 13 * o, 0.45 * o
    nr = 1.5 * o
    bosluk = lambda b_: b_ * 0.9
    toplam = lambda b_: sum(YAZI.genislik(h, b_, ara) for h in HIZMET) + (len(HIZMET) - 1) * (2 * bosluk(b_) + 2 * nr)
    while toplam(hb) > W - 2 * K - 10 * o or hb * CAP > 9 * o:
        hb -= 0.1
    hx = (W - toplam(hb)) / 2
    hy = (BANT_Y + 1.1 * o + H) / 2
    g = []
    for i, h in enumerate(HIZMET):
        g.append(f'<path fill="{BEYAZ}" d="{YAZI.yol(h, hb, hx, hy + hb * CAP / 2, aralik=ara)}"/>')
        hx += YAZI.genislik(h, hb, ara)
        if i < len(HIZMET) - 1:
            g.append(f'<circle cx="{hx + bosluk(hb) + nr}" cy="{hy}" r="{nr}" fill="{TURUNCU}"/>')
            hx += 2 * bosluk(hb) + 2 * nr
    k.append(('hizmetler', ''.join(g), W / 2, hy))
    print(f'branda {W}×{H} cm (+{t} cm germe payı): isim büyük harf {bc:.1f} cm, telefon {tc:.1f} cm, '
          f'site {sc:.1f} cm, hizmetler {hb * CAP:.1f} cm')
    return W, H, k


if __name__ == '__main__':
    W, H = (float(sys.argv[1]), float(sys.argv[2])) if len(sys.argv) > 2 else (400, 100)
    W, H = int(W) if W == int(W) else W, int(H) if H == int(H) else H
    w, h, kat = branda(W, H)
    g = KBE.birlestir(kat)
    ad = f'branda-{w}x{h}'
    T.yaz(f'{ad}-baski.svg', w, h, g)
    T.kesim_kontrol(f'{ad}-kontrol.svg', w, h, g)
    T.yaz(f'{ad}-onizleme.svg', w, h, g, tasma=False)
    cw, ch, cg = T.cephe((w, h, g), None)
    T.yaz(f'{ad}-cephe-onizleme.svg', cw, ch, cg, tasma=False)
    sayi = lambda m: re.sub(r'-?\d+\.\d{3,}', lambda x: f'{float(x.group()):.2f}', m)
    veri = {'w': w, 'h': h, 'katmanlar': [{'id': i, 'svg': sayi(s), 'cx': round(cx, 2), 'cy': round(cy, 2)} for i, s, cx, cy in kat]}
    json.dump(veri, open(os.path.join(T.ROOT, 'src', 'tabela', 'branda-katmanlar.json'), 'w', encoding='utf8'), ensure_ascii=False)
