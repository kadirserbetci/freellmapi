#!/usr/bin/env python3
"""Saha fotoğraflarını web için hazırlar.

Kaynak: src/images-src/*.jpg (işletmenin kendi saha fotoğrafları)
Çıktı : src/assets/img/<ad>-<genişlik>.webp  (+ og için .jpg)

Her fotoğraf için kırpma kutusu, marka logosu / alakasız nesneler
kadraj dışında kalacak şekilde elle seçildi. Çalıştırmak için:
    python3 scripts/images.py
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "images-src"
OUT = ROOT / "src" / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

# ad: (kaynak, kırpma kutusu (sol, üst, sağ, alt) veya None, genişlikler)
JOBS = {
    # Açık kombi + elde tutulan cihaz; alt sağdaki matkap (marka logolu) kadraj dışı.
    "saha-kontrol": ("saha-kontrol.jpg", (40, 0, 1000, 1130), (420, 640, 960)),
    # Açık kombi iç aksamı; ön paneldeki model yazısı kadraj dışı.
    "saha-bakim": ("saha-bakim.jpg", (0, 40, 1000, 1000), (420, 640, 1000)),
    # Yanma odası ve eşanjör.
    "saha-ariza": ("saha-ariza.jpg", (0, 120, 1000, 1000), (420, 640, 1000)),
    # Fan ve yanma grubu; alttaki marka paneli kadraj dışı.
    "saha-revizyon": ("saha-revizyon.jpg", (180, 90, 900, 880), (420, 720)),
    # Makineli petek temizliği.
    "saha-petek": ("saha-petek.jpg", None, (480, 800, 1200, 1600)),
}


def prepare(img: Image.Image) -> Image.Image:
    img = ImageOps.exif_transpose(img).convert("RGB")
    img = ImageOps.autocontrast(img, cutoff=0.6)
    img = ImageEnhance.Color(img).enhance(0.92)
    img = ImageEnhance.Contrast(img).enhance(1.04)
    return img


def main() -> None:
    manifest = {}
    for name, (src, box, widths) in JOBS.items():
        img = prepare(Image.open(SRC / src))
        if box:
            img = img.crop(box)
        w0, h0 = img.size
        manifest[name] = {"w": w0, "h": h0, "widths": []}
        for w in widths:
            if w > w0:
                w = w0
            h = round(h0 * w / w0)
            out = img.resize((w, h), Image.LANCZOS)
            path = OUT / f"{name}-{w}.webp"
            out.save(path, "WEBP", quality=74, method=6)
            manifest[name]["widths"].append(w)
            print(f"{path.name:32} {w}x{h}  {path.stat().st_size // 1024} KB")
        # Sosyal paylaşım ve şema için tek bir JPEG
        jpg = img.copy()
        jpg.thumbnail((1200, 1200), Image.LANCZOS)
        jpg.save(OUT / f"{name}.jpg", "JPEG", quality=80, optimize=True, progressive=True)
    import json
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=1))


if __name__ == "__main__":
    main()
