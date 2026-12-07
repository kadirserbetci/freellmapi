#!/usr/bin/env python3
"""Kombi 7/24 Ankara dükkân tabelaları (vektör SVG, yazılar eğriye dönüştürülmüş).

Kullanım: python3 scripts/tabela.py   → out/tabela/*.svg  (ardından: node scripts/tabela-cikti.cjs)

- Ana tabela 400×100 cm (4:1). Aynı oranda büyütülüp küçültülebilir (ör. 300×75, 480×120, 500×125).
- Bayrak tabela 60×60 cm, çift yüz (iki yüz aynı).
- Birim: 1 SVG birimi = 1 cm. Baskı dosyalarında her kenarda 2 cm taşma payı vardır.
- Logo: sitenin resmî dosyası (kombi724ankara/public/brand/logo-*-dark.svg) olduğu gibi, yalnızca orantılı ölçeklenerek kullanılır.
- Renkler ve yazı tipi (Archivo) sitenin kendisinden gelir. Fiyat, "yetkili servis" ifadesi ve üretici logosu yoktur.
"""
import os, re
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(os.path.dirname(ROOT), 'kombi724ankara')
OUT = os.path.join(ROOT, 'out', 'tabela')
os.makedirs(OUT, exist_ok=True)

NAVY, NAVY_2, EMBER, ON_NAVY, WHITE, STEEL, WA = '#0B2545', '#13335C', '#E03400', '#FF7A45', '#FFFFFF', '#B9C5D8', '#1FA855'
TEL, SITE_ADI = '0535 721 21 90', 'kombi724ankara.com'
HIZMETLER = ['Kombi bakımı', 'Arıza tespiti ve tamir', 'Petek temizliği', 'Kombi revizyonu']
TASMA = 2  # cm


class Dizgi:
    """Archivo değişken fontundan istenen kalınlık/genişlikte kontur üretir (logo.py ile aynı yöntem)."""
    def __init__(self, wght, wdth):
        self.fontlar = [instancer.instantiateVariableFont(TTFont(os.path.join(SITE, 'src/assets/fonts', f)), {'wght': wght, 'wdth': wdth})
                        for f in ('archivo-tr-latin.woff2', 'archivo-tr-ext.woff2')]
        self.upm = self.fontlar[0]['head'].unitsPerEm

    def _glif(self, ch):
        for t in self.fontlar:
            g = t.getBestCmap().get(ord(ch))
            if g: return t, g
        raise KeyError(ch)

    def genislik(self, metin, boy, aralik=0):
        return sum(self._glif(c)[0]['hmtx'][self._glif(c)[1]][0] for c in metin) * boy / self.upm + aralik * (len(metin) - 1)

    def yol(self, metin, boy, x, y, aralik=0):
        s, d, px = boy / self.upm, [], x
        for ch in metin:
            t, g = self._glif(ch)
            gs = t.getGlyphSet(); pen = SVGPathPen(gs)
            gs[g].draw(TransformPen(pen, (s, 0, 0, -s, px, y)))
            d.append(pen.getCommands()); px += t['hmtx'][g][0] * s + aralik
        return ' '.join(d)


KALIN, YARI, NORMAL = Dizgi(800, 112), Dizgi(700, 100), Dizgi(500, 100)
CAP = 0.715  # Archivo büyük harf yüksekliği / punto


def logo(ad):
    """Resmî logo dosyası: (iç gövde, genişlik, yükseklik)."""
    svg = open(os.path.join(SITE, 'public/brand', ad), encoding='utf8').read()
    w, h = map(float, re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', svg).groups())
    return re.sub(r'^<svg[^>]*>|</svg>\s*$', '', svg.strip()), w, h


def ikon_telefon(cx, cy, r, zemin, cizgi):
    s = r * 1.15 / 24
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{zemin}"/>'
            f'<g transform="translate({cx - 12 * s} {cy - 12 * s}) scale({s})" fill="none" stroke="{cizgi}" stroke-width="2.1" stroke-linejoin="round">'
            '<path d="M5.2 3.5h3l1.6 4.1-2 1.3a11.3 11.3 0 0 0 5.3 5.3l1.3-2 4.1 1.6v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2Z"/></g>')


# WhatsApp simgesi sitenin kendi simge dosyasından okunur.
WA_YOL = re.search(r"S\('whatsapp', '<path[^>]* d=\"([^\"]+)\"", open(os.path.join(SITE, 'src/templates/icons.mjs'), encoding='utf8').read()).group(1)


def ikon_wa(x, y, boy, renk):
    s = boy / 24
    return f'<path transform="translate({x} {y}) scale({s})" fill="{renk}" d="{WA_YOL}"/>'


def yaz(ad, w, h, govde, tasma=True):
    """Baskı SVG'si: 1 birim = 1 cm; taşma payı kadar dışa uzanan zemin."""
    t = TASMA if tasma else 0
    govde = re.sub(r'-?\d+\.\d{3,}', lambda m: f'{float(m.group()):.2f}'.rstrip('0').rstrip('.'), govde)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-t} {-t} {w + 2 * t} {h + 2 * t}" '
           f'width="{w + 2 * t}cm" height="{h + 2 * t}cm">{govde}</svg>\n')
    open(os.path.join(OUT, ad), 'w', encoding='utf8').write(svg)
    return svg


def ana_tabela(W=400, H=100):
    BANT = 20                           # alt turuncu bant
    UST = H - BANT
    KENAR = 12                          # güvenli kenar boşluğu
    lg, lw, lh = logo('logo-yatay-dark.svg')
    LH = 41                             # logo yüksekliği (cm)
    ls = LH / lh
    LW = lw * ls
    lx, ly = KENAR, (UST - LH) / 2
    ayirici_x = lx + LW + 11
    # Sağ blok: telefon (en büyük öğe) + WhatsApp ve site satırı
    bx = ayirici_x + 11
    sag = W - KENAR - bx
    r = 7.2                             # telefon dairesi yarıçapı
    tel_boy = 1
    for boy in [x / 10 for x in range(300, 80, -2)]:
        if 2 * r + 3.2 + KALIN.genislik(TEL, boy) <= sag:
            tel_boy = boy; break
    alt_boy = 7.6
    blok_h = tel_boy * CAP + 6.5 + alt_boy * CAP
    tel_y = (UST - blok_h) / 2 + tel_boy * CAP
    tx = bx + 2 * r + 3.2
    alt_y = tel_y + 6.5 + alt_boy * CAP
    wa_boy = alt_boy * 1.05
    wa_metin_x = bx + wa_boy + 2
    wa_w = YARI.genislik('WhatsApp', alt_boy)
    site_w = YARI.genislik(SITE_ADI, alt_boy)
    site_x = W - KENAR - site_w
    # Hizmet bandı: hizmetler arasında turuncu zemin üzerinde beyaz nokta
    hb = 9.2
    nokta_ara = 8
    toplam = sum(YARI.genislik(h, hb) for h in HIZMETLER) + nokta_ara * 2 * (len(HIZMETLER) - 1)
    while toplam > W - 2 * KENAR:
        hb -= 0.2
        toplam = sum(YARI.genislik(h, hb) for h in HIZMETLER) + nokta_ara * 2 * (len(HIZMETLER) - 1)
    hx, hy = (W - toplam) / 2, UST + BANT / 2 + hb * CAP / 2
    bant = []
    for i, h in enumerate(HIZMETLER):
        bant.append(f'<path fill="{WHITE}" d="{YARI.yol(h, hb, hx, hy)}"/>')
        hx += YARI.genislik(h, hb)
        if i < len(HIZMETLER) - 1:
            bant.append(f'<circle cx="{hx + nokta_ara}" cy="{UST + BANT / 2}" r="1.1" fill="{WHITE}"/>')
            hx += nokta_ara * 2
    t = TASMA
    govde = (
        f'<rect x="{-t}" y="{-t}" width="{W + 2 * t}" height="{UST + t}" fill="{NAVY}"/>'
        f'<rect x="{-t}" y="{UST}" width="{W + 2 * t}" height="{BANT + t}" fill="{EMBER}"/>'
        f'<g transform="translate({lx} {ly}) scale({ls})">{lg}</g>'
        f'<rect x="{ayirici_x - 0.3}" y="{UST * 0.2}" width="0.6" height="{UST * 0.6}" rx="0.3" fill="{NAVY_2}"/>'
        + ikon_telefon(bx + r, tel_y - tel_boy * CAP / 2, r, EMBER, WHITE)
        + f'<path fill="{WHITE}" d="{KALIN.yol(TEL, tel_boy, tx, tel_y)}"/>'
        + ikon_wa(bx + (2 * r - wa_boy) / 2, alt_y - alt_boy * CAP / 2 - wa_boy / 2, wa_boy, WA)
        + f'<path fill="{STEEL}" d="{YARI.yol("WhatsApp", alt_boy, bx + 2 * r + 3.2, alt_y)}"/>'
        + f'<path fill="{ON_NAVY}" d="{YARI.yol(SITE_ADI, alt_boy, site_x, alt_y)}"/>'
        + ''.join(bant))
    assert bx + 2 * r + 3.2 + wa_w + 6 < site_x, 'WhatsApp ve site adresi çakışıyor'
    print(f'ana tabela {W}×{H} cm: logo {LW:.0f}×{LH} cm, telefon puntosu {tel_boy} cm (büyük harf {tel_boy * CAP:.1f} cm), hizmet puntosu {hb:.1f} cm')
    return W, H, govde


def bayrak(S=60):
    BANT = 15
    lg, lw, lh = logo('logo-dikey-dark.svg')
    LH = 34
    ls = LH / lh
    LW = lw * ls
    tel_boy = 1
    for boy in [x / 10 for x in range(100, 30, -1)]:
        if KALIN.genislik(TEL, boy) <= S - 2 * 5:
            tel_boy = boy; break
    t = TASMA
    ty = S - BANT / 2 + tel_boy * CAP / 2
    govde = (f'<rect x="{-t}" y="{-t}" width="{S + 2 * t}" height="{S - BANT + t}" fill="{NAVY}"/>'
             f'<rect x="{-t}" y="{S - BANT}" width="{S + 2 * t}" height="{BANT + t}" fill="{EMBER}"/>'
             f'<g transform="translate({(S - LW) / 2} {(S - BANT - LH) / 2 + 0.5}) scale({ls})">{lg}</g>'
             f'<path fill="{WHITE}" d="{KALIN.yol(TEL, tel_boy, (S - KALIN.genislik(TEL, tel_boy)) / 2, ty)}"/>')
    print(f'bayrak tabela {S}×{S} cm: logo {LW:.1f}×{LH} cm, telefon puntosu {tel_boy} cm')
    return S, S, govde


def kesim_kontrol(ad, w, h, govde):
    """Kontrol görseli: kırmızı kesim çizgisi, mavi güvenli alan (kenarlardan 5 cm)."""
    g = 5
    ek = (f'<rect x="0" y="0" width="{w}" height="{h}" fill="none" stroke="#ff0033" stroke-width="0.25"/>'
          f'<rect x="{g}" y="{g}" width="{w - 2 * g}" height="{h - 2 * g}" fill="none" stroke="#2f7bff" stroke-width="0.2" stroke-dasharray="1 1"/>')
    return yaz(ad, w, h, govde + ek)


def cephe(ana, bay):
    """Önizleme: dükkân cephesinde ana tabela + yandan görünen bayrak tabela (1 birim = 1 cm)."""
    W, H = 660, 430
    aw, ah, ag = ana
    bs, _, bg = bay if bay else (0, 0, '')
    sx, sy = (W - aw) / 2, 112           # ana tabelanın sol üst köşesi
    vitrin_y = sy + ah + 14
    kald = H - 40                        # kaldırım çizgisi
    pencere = ''.join(f'<rect x="{x}" y="10" width="120" height="70" rx="2" fill="url(#cam)" stroke="#c9c0b2" stroke-width="3"/>'
                      f'<rect x="{x + 58}" y="10" width="4" height="70" fill="#c9c0b2"/>' for x in (70, 270, 470))
    cam_bolme = ''.join(f'<rect x="{x}" y="{vitrin_y}" width="5" height="{kald - vitrin_y}" fill="#3c4552"/>' for x in (sx + 130, sx + 265))
    # Bayrak tabela: duvara dik durduğu için yandan, eğik görünür.
    bx, by = sx - 52, sy - 8
    bayrak_g = '' if not bs else (f'<rect x="{bx - 4}" y="{by + 18}" width="40" height="3" fill="#2a2f38"/>'
                f'<g transform="matrix(0.62 -0.16 0 1 {bx + 8} {by + 30})"><rect x="-2" y="-2" width="{bs + 4}" height="{bs + 4}" fill="#2a2f38"/>'
                f'<g transform="scale(1)">{bg}</g></g>')
    govde = (
        '<defs><linearGradient id="cam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b7089"/><stop offset=".55" stop-color="#2c3b4d"/><stop offset="1" stop-color="#3d5068"/></linearGradient>'
        '<linearGradient id="duvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece6dc"/><stop offset="1" stop-color="#ddd5c8"/></linearGradient>'
        '<linearGradient id="isik" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".18"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>'
        f'<rect width="{W}" height="{H}" fill="url(#duvar)"/>{pencere}'
        f'<rect x="0" y="96" width="{W}" height="6" fill="#cfc6b8"/>'
        f'<rect x="{sx - 30}" y="{sy - 12}" width="{aw + 60}" height="{kald - sy + 12}" fill="#2a2f38"/>'
        f'<rect x="{sx - 4}" y="{sy - 4}" width="{aw + 8}" height="{ah + 8}" fill="#1c2028"/>'
        f'<g transform="translate({sx} {sy})">{ag}</g>'
        f'<rect x="{sx}" y="{sy}" width="{aw}" height="{ah * 0.45}" fill="url(#isik)"/>'
        f'<rect x="{sx}" y="{vitrin_y}" width="{aw}" height="{kald - vitrin_y}" fill="url(#cam)"/>{cam_bolme}'
        f'<rect x="{sx + 300}" y="{vitrin_y + 6}" width="94" height="{kald - vitrin_y - 6}" fill="#22303f" stroke="#3c4552" stroke-width="4"/>'
        f'<rect x="{sx + 380}" y="{vitrin_y + 95}" width="4" height="26" rx="2" fill="#c9d3df"/>'
        f'<path d="M{sx + 20} {vitrin_y + 10}l60 0-90 150z" fill="#ffffff" opacity=".07"/>'
        f'{bayrak_g}'
        f'<rect x="0" y="{kald}" width="{W}" height="{H - kald}" fill="#a9a59f"/><rect x="0" y="{kald}" width="{W}" height="4" fill="#8d8983"/>')
    return W, H, govde


if __name__ == '__main__':
    w, h, g = ana_tabela()
    yaz('tabela-400x100-baski.svg', w, h, g)
    kesim_kontrol('tabela-400x100-kontrol.svg', w, h, g)
    yaz('tabela-400x100-onizleme.svg', w, h, g, tasma=False)
    s, _, gb = bayrak()
    yaz('bayrak-60x60-baski.svg', s, s, gb)
    kesim_kontrol('bayrak-60x60-kontrol.svg', s, s, gb)
    yaz('bayrak-60x60-onizleme.svg', s, s, gb, tasma=False)
    cw, ch, cg = cephe((w, h, g), (s, s, gb))
    yaz('cephe-onizleme.svg', cw, ch, cg, tasma=False)
