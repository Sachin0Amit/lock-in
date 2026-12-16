#!/usr/bin/env python3
"""gen_mech4_rasters.py — PHYSICS RUN 20: the mechanics ch.4 raster pipeline
(instrument (b), z-ai image generation — the RUN 19 gen_mech3_rasters.py
precedent). TWO scene rasters, NO text/labels inside any image (labels live
in the SVG/HTML beside them), converted to webp under public/figures/mechanics/.
The NO-WATERMARK GATE is applied AFTER generation: orchestrator
native-resolution + corner-zoom inspection, then the z-ai vision strict sweep.
Slots: mech4-3-loop (seat 4.3's vertical-circle anchor, the coaster loop scene)
and mech4-4-rotor (seat 4.4's rotating-frame anchor, the Rotor ride scene).
"""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/mechanics")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("mech4-3-loop.webp",
     "A photorealistic photograph of a roller-coaster train racing through the top of a tall "
     "vertical loop, seen from trackside at the loop's base looking up, the curved steel rails "
     "forming a perfect circle against a clear blue sky, the riders' car inverted at the crown, "
     "bright morning light, no people faces visible, no text, no labels, no watermark, no logos",
     "1344x768"),
    ("mech4-4-rotor.webp",
     "A photorealistic photograph of a fairground Rotor ride spinning at night, the large "
     "cylindrical drum blurred with motion, riders pinned against the drum's inner wall around "
     "the full circle, warm carnival lights streaking around the rim, no readable signage, "
     "no text, no labels, no watermark, no logos",
     "1344x768"),
]

def gen(name, prompt, size):
    png = "/tmp/mech4-raster.png"
    r = subprocess.run(["z-ai", "image", "-p", prompt, "-o", png, "-s", size],
                       capture_output=True, text=True, timeout=300)
    if r.returncode != 0 or not os.path.exists(png):
        raise RuntimeError(f"{name}: z-ai image failed: {r.stderr[-300:] or r.stdout[-300:]}")
    dst = os.path.join(OUT, name)
    try:
        from PIL import Image
        im = Image.open(png)
        im.save(dst, "WEBP", quality=88, method=6)
        return im.size
    except Exception:
        import shutil
        shutil.copy(png, dst)
        return ("raw", "raw")
    finally:
        if os.path.exists(png):
            os.remove(png)

if __name__ == "__main__":
    for name, prompt, size in SLOTS:
        try:
            sz = gen(name, prompt, size)
            dst = os.path.join(OUT, name)
            print(f"{name}: OK {sz} ({os.path.getsize(dst):,} bytes)")
        except Exception as e:
            print(f"{name}: FAIL {e}")
            sys.exit(1)
