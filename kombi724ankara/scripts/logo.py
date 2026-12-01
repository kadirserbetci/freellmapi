#!/usr/bin/env python3
"""Kombi 7/24 Ankara logo seti üretici.

Sembol: basınç göstergesi yayı (kor turuncusu) + alev (beyaz/lacivert), lacivert karo.
Yazı: Archivo (OFL) geniş/kalın kesimden glif konturlarına dönüştürülür; SVG'ler font gerektirmez.

Çıktı: public/brand/*.svg  (yatay, dikey, sembol; açık ve koyu zemin)
Kullanım: python3 scripts/logo.py
"""
import re, math, os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'brand')
os.makedirs(OUT, exist_ok=True)

NAVY, EMBER, WHITE = '#0B2545', '#D2401C', '#FFFFFF'
FONT_LAT = os.path.join(ROOT, 'src/assets/fonts/archivo-tr-latin.woff2')
FONT_EXT = os.path.join(ROOT, 'src/assets/fonts/archivo-tr-ext.woff2')


def arc(cx, cy, r, a1, a2):
    p = lambda a: (cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a)))
    (x1, y1), (x2, y2) = p(a1), p(a2)
    large = 1 if (a2 - a1) % 360 > 180 else 0
    return f"M{x1:.2f} {y1:.2f}A{r} {r} 0 {large} 1 {x2:.2f} {y2:.2f}"


FLAME = ("M32 13.5C36.8 20.6 44 25.8 44 35.2C44 42.2 38.6 47.8 32 47.8C25.4 47.8 20 42.2 20 35.2"
         "C20 29.4 23.6 25.6 26.4 21.8C27 25.8 28.6 28 30.8 29.2C30.1 23.8 30.4 18.8 32 13.5Z"
         "M32 30.6C34.6 33.8 36.6 36.2 36.6 39C36.6 41.7 34.5 43.7 32 43.7C29.5 43.7 27.4 41.7 27.4 39"
         "C27.4 36.5 29.4 34 32 30.6Z")
ARC = arc(32, 33.5, 23, 135, 405)


def symbol(mode='tile'):
    """64x64 sembol grubu. mode: tile (lacivert karo), light (açık zemin), dark (koyu zemin)."""
    if mode == 'tile':
        return (f'<rect width="64" height="64" rx="15" fill="{NAVY}"/>'
                f'<path d="{ARC}" fill="none" stroke="{EMBER}" stroke-width="4.6" stroke-linecap="round"/>'
                f'<path fill="{WHITE}" fill-rule="evenodd" d="{FLAME}"/>')
    flame = NAVY if mode == 'light' else WHITE
    return (f'<path d="{ARC}" fill="none" stroke="{EMBER}" stroke-width="5" stroke-linecap="round"/>'
            f'<path fill="{flame}" fill-rule="evenodd" d="{FLAME}"/>')


class Typesetter:
    def __init__(self, wght, wdth):
        self.fonts = []
        for f in (FONT_LAT, FONT_EXT):
            t = TTFont(f)
            t = instancer.instantiateVariableFont(t, {'wght': wght, 'wdth': wdth})
            self.fonts.append(t)
        self.upm = self.fonts[0]['head'].unitsPerEm

    def glyph(self, ch):
        for t in self.fonts:
            cmap = t.getBestCmap()
            if ord(ch) in cmap:
                return t, cmap[ord(ch)]
        raise KeyError(ch)

    def path(self, text, size, x=0, y=0, tracking=0):
        """Metni SVG yol verisine çevirir; (d, genişlik) döner. y = taban çizgisi."""
        s = size / self.upm
        d, pen_x = [], x
        for ch in text:
            t, gname = self.glyph(ch)
            gs = t.getGlyphSet()
            sp = SVGPathPen(gs)
            tp = TransformPen(sp, (s, 0, 0, -s, pen_x, y))
            gs[gname].draw(tp)
            d.append(sp.getCommands())
            pen_x += t['hmtx'][gname][0] * s + tracking
        return ' '.join(d), pen_x - x - tracking


bold = Typesetter(800, 125)
semi = Typesetter(600, 112)
reg = Typesetter(500, 100)


def write(name, w, h, body):
    body = re.sub(r'-?\d+\.\d+', lambda m: (f'{float(m.group()):.2f}').rstrip('0').rstrip('.'), body)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="Kombi 7/24 Ankara">{body}</svg>\n'
    open(os.path.join(OUT, name), 'w').write(svg)
    return svg


def horizontal(theme):
    ink = NAVY if theme == 'light' else WHITE
    sub = '#5A6B85' if theme == 'light' else '#B9C5D8'
    d1, w1 = bold.path('KOMBİ 7/24', 30, 82, 37)
    d2, w2 = semi.path('ANKARA', 14.5, 82, 58, tracking=4.2)
    dash_x = 82 + w2 + 10
    d3, w3 = reg.path('Profesyonel Teknik Servis', 12.5, dash_x + 18, 57.4)
    width = max(82 + w1, dash_x + 18 + w3) + 4
    body = (f'<g transform="translate(0 2) scale(1.03)">{symbol("tile")}</g>'
            f'<path fill="{ink}" d="{d1}"/>'
            f'<path fill="{EMBER}" d="{d2}"/>'
            f'<rect x="{dash_x:.1f}" y="51" width="10" height="2.4" rx="1.2" fill="{sub}"/>'
            f'<path fill="{sub}" d="{d3}"/>')
    return write(f'logo-yatay-{theme}.svg', width, 70, body)


def compact(theme):
    """Header için sadeleştirilmiş yatay logo (slogan yok)."""
    ink = NAVY if theme == 'light' else WHITE
    d1, w1 = bold.path('KOMBİ 7/24', 30, 80, 35)
    d2, w2 = semi.path('ANKARA', 14.5, 80, 57, tracking=4.2)
    width = 80 + max(w1, w2) + 4
    body = (f'{symbol("tile")}<path fill="{ink}" d="{d1}"/><path fill="{EMBER}" d="{d2}"/>')
    return write(f'logo-kompakt-{theme}.svg', width, 64, body)


def vertical(theme):
    ink = NAVY if theme == 'light' else WHITE
    sub = '#5A6B85' if theme == 'light' else '#B9C5D8'
    d1, w1 = bold.path('KOMBİ 7/24', 34, 0, 0)
    d2, w2 = semi.path('ANKARA', 16, 0, 0, tracking=6)
    d3, w3 = reg.path('Profesyonel Teknik Servis', 13, 0, 0)
    W = max(w1, w2, w3) + 24
    cx = W / 2
    d1, _ = bold.path('KOMBİ 7/24', 34, cx - w1 / 2, 148)
    d2, _ = semi.path('ANKARA', 16, cx - w2 / 2, 174, tracking=6)
    d3, _ = reg.path('Profesyonel Teknik Servis', 13, cx - w3 / 2, 198)
    body = (f'<g transform="translate({cx - 48:.1f} 8) scale(1.5)">{symbol("tile")}</g>'
            f'<path fill="{ink}" d="{d1}"/><path fill="{EMBER}" d="{d2}"/><path fill="{sub}" d="{d3}"/>')
    return write(f'logo-dikey-{theme}.svg', W, 210, body)


for th in ('light', 'dark'):
    horizontal(th); vertical(th); compact(th)
write('sembol.svg', 64, 64, symbol('tile'))
write('sembol-acik-zemin.svg', 64, 64, symbol('light'))
write('sembol-koyu-zemin.svg', 64, 64, symbol('dark'))
write('favicon.svg', 64, 64, symbol('tile'))
# Maskelenebilir uygulama simgesi: güvenli alan için sembol %70
write('uygulama-simgesi-maskable.svg', 512, 512,
      f'<rect width="512" height="512" fill="{NAVY}"/><g transform="translate(76 70) scale(5.6)">'
      f'<path d="{ARC}" fill="none" stroke="{EMBER}" stroke-width="4.6" stroke-linecap="round"/><path fill="{WHITE}" fill-rule="evenodd" d="{FLAME}"/></g>')
print('Logo dosyaları:', sorted(os.listdir(OUT)))
