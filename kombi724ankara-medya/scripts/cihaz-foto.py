"""Kartvizitteki beş cihaz için yapay zekâ ile ürün fotoğrafı adayları üretir ve dekupe eder.

Kullanım:
  CLOUDFLARE_ACCOUNT_ID=... python3 -I scripts/cihaz-foto.py [--aday 3] [--sadece kombi,firin] [--dekupe]

- Sağlayıcı: Cloudflare Workers AI, FLUX.2 klein (günlük ücretsiz kota; 00:00 UTC'de yenilenir).
  Token, ortamın ağ gizli anahtarıdır; istekte "proxy-injected" yer tutucusu gönderilir.
- Adaylar: out/cihaz-foto/adaylar/<id>-<k>.jpg   Dekupe: out/cihaz-foto/dekupe/<id>-<k>.png
- Seçilen dekupe dosya public/kartvizit/foto/<id>.png olarak kopyalanır ve Kartvizit.tsx içindeki
  CIHAZ_FOTOLARI'na eklenir.
- İstemler marka, logo ve yazı içermeyen, aynı stüdyo ışığında, açık gri fonda ürün çekimi ister.
"""

import base64
import json
import os
import random
import subprocess
import sys
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
ADAY = KOK / "out/cihaz-foto/adaylar"
DEKUPE = KOK / "out/cihaz-foto/dekupe"
MODEL = "@cf/black-forest-labs/flux-2-klein-4b"

ORTAK = (
    "Professional e-commerce studio product photograph. The product is centered, shown complete with generous empty margin "
    "on every side, three-quarter front view. Plain light grey seamless studio backdrop, soft large softbox light from the "
    "upper left, gentle soft contact shadow on the floor, crisp focus, true-to-life materials, photorealistic, high detail. "
    "Absolutely no text, no letters, no numbers, no logos, no brand names, no labels, no stickers anywhere on the product."
)
ISTEMLER = {
    "kombi": "A modern wall-hung gas combi boiler, glossy white rounded enclosure, a small dark control panel with a round "
    "knob and a softly glowing display on the lower front, short copper and chrome pipes with valves underneath. " + ORTAK,
    "camasir": "A modern white front-loading washing machine, round glass door with a polished chrome ring, slim control "
    "panel with a chrome program knob and a small dark display, white body. " + ORTAK,
    "bulasik": "A modern freestanding dishwasher in white with a stainless steel door frame, door fully open, lower rack "
    "pulled out holding clean white plates and a few colourful bowls, upper rack with drinking glasses. " + ORTAK,
    "firin": "A modern built-in electric oven, black tempered glass door with a stainless steel handle, stainless steel "
    "control strip with two round knobs and a small dark display, oven light on with a warm golden glow inside showing a "
    "roasted chicken on a tray behind the glass. " + ORTAK,
    "supurge": "A modern bagless canister vacuum cleaner with a glossy orange-red and white body, large rear wheels, a "
    "flexible black ribbed hose, a polished chrome telescopic wand and a floor brush resting on the floor. " + ORTAK,
}


def uret(hesap: str, istem: str) -> bytes:
    seed = str(random.randrange(10**9))
    cmd = [
        "curl", "-sS", "-m", "180", "-X", "POST",
        f"https://api.cloudflare.com/client/v4/accounts/{hesap}/ai/run/{MODEL}",
        "-H", "Authorization: Bearer proxy-injected",
        "--form-string", f"prompt={istem}",
        "--form-string", "width=1024", "--form-string", "height=1024",
        "--form-string", f"seed={seed}",
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(r.stderr.strip()[:300])
    if "4006" in r.stdout or "daily free allocation" in r.stdout:
        raise SystemExit("Cloudflare günlük ücretsiz kotası doldu (00:00 UTC'de yenilenir).")
    d = json.loads(r.stdout)
    b64 = (d.get("result") or {}).get("image")
    if not b64:
        raise RuntimeError(r.stdout[:300])
    return base64.b64decode(b64)


def main() -> None:
    argv = sys.argv[1:]
    aday_sayisi = int(argv[argv.index("--aday") + 1]) if "--aday" in argv else 3
    sadece = argv[argv.index("--sadece") + 1].split(",") if "--sadece" in argv else list(ISTEMLER)
    hesap = os.environ.get("CLOUDFLARE_ACCOUNT_ID")
    ADAY.mkdir(parents=True, exist_ok=True)
    if "--dekupe" not in argv or "--uret" in argv:
        if not hesap:
            sys.exit("CLOUDFLARE_ACCOUNT_ID gerekli.")
        for cid in sadece:
            for k in range(1, aday_sayisi + 1):
                hedef = ADAY / f"{cid}-{k}.jpg"
                if hedef.exists():
                    continue
                try:
                    hedef.write_bytes(uret(hesap, ISTEMLER[cid]))
                    print(f"✓ {hedef.name} ({hedef.stat().st_size // 1024} KB)", flush=True)
                except RuntimeError as e:
                    print(f"✗ {cid}-{k}: {e}", flush=True)
    if "--dekupe" in argv:
        DEKUPE.mkdir(parents=True, exist_ok=True)
        for f in sorted(ADAY.glob("*.jpg")):
            if f.stem.split("-")[0] not in sadece:
                continue
            cikti = DEKUPE / f"{f.stem}.png"
            subprocess.run(
                ["uv", "run", "--quiet", "--no-project", "--with", "opencv-python-headless", "--with", "pymatting",
                 "--with", "pillow", "python", "-I", str(KOK / "scripts/dekupaj.py"), str(f), str(cikti), "--yukseklik", "520"],
                check=False, stderr=subprocess.DEVNULL,
            )


if __name__ == "__main__":
    main()
