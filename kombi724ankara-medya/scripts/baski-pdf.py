"""Kartvizit boyutlu sticker / magnet için matbaaya hazır PDF.

Kullanım: uv run --no-project --with reportlab python scripts/baski-pdf.py <600dpi.png> <cikti.pdf> [baslik]

- Sayfa 91×61 mm: 85×55 mm kart + her kenarda 3 mm taşma payı.
- Görsel, sayfanın tamamına yerleşir (600 dpi).
- Kesim hattı: 85×55 mm, 3 mm yuvarlak köşe, "CutContour" adlı spot renkte (%100 macenta),
  0,25 pt kalınlıkta ve üst baskı (overprint) açık. Sticker ve magnet kesim makineleri bu rengi
  bıçak yolu olarak okur; baskıda görünmez.
"""

import sys

from reportlab.lib.colors import CMYKColorSep
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

TASMA = 3 * mm
KART_W, KART_H = 85 * mm, 55 * mm
KOSE = 3 * mm

kaynak, hedef = sys.argv[1], sys.argv[2]
baslik = sys.argv[3] if len(sys.argv) > 3 else "Kartvizit"

sayfa = (KART_W + 2 * TASMA, KART_H + 2 * TASMA)
c = canvas.Canvas(hedef, pagesize=sayfa)
c.setTitle(baslik)
c.setAuthor("Kombi Beyaz Eşya Ankara")
c.drawImage(kaynak, 0, 0, width=sayfa[0], height=sayfa[1])

kesim = CMYKColorSep(0, 1, 0, 0, spotName="CutContour", density=1)
c.setStrokeColor(kesim)
c.setStrokeOverprint(True)
c.setLineWidth(0.25)
c.roundRect(TASMA, TASMA, KART_W, KART_H, KOSE, stroke=1, fill=0)
c.showPage()
c.save()
print(f"{hedef}: {sayfa[0] / mm:.0f}×{sayfa[1] / mm:.0f} mm, kesim hattı {KART_W / mm:.0f}×{KART_H / mm:.0f} mm, köşe {KOSE / mm:.0f} mm")
