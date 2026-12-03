"""600 dpi PNG'yi aynı fiziksel ölçüde tek sayfalık PDF'e çevirir (91×61 mm, taşma payı dahil)."""
import sys
from PIL import Image

kaynak, hedef = sys.argv[1], sys.argv[2]
im = Image.open(kaynak).convert("RGB")
im.save(hedef, "PDF", resolution=600.0)
w, h = im.size
print(f"{hedef}: {w}×{h} px, {w / 600 * 25.4:.1f}×{h / 600 * 25.4:.1f} mm")
