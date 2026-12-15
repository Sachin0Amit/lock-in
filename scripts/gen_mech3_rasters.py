#!/usr/bin/env python3
"""gen_mech3_rasters.py — PHYSICS RUN 19: the mechanics ch.3 raster pipeline
(instrument (b), z-ai image generation — the RUN 16 gen_mech2_rasters.py
precedent). TWO scene rasters, NO text/labels inside any image (labels live
in the SVG/HTML beside them), converted to webp under public/figures/mechanics/.
The NO-WATERMARK GATE is applied AFTER generation: orchestrator
native-resolution + corner-zoom inspection, then the z-ai vision strict sweep.
Slots: mech3-3-friction (seat 3.3's tyre-friction budget anchor, the braking
register) and mech3-4-banked (seat 3.4's banked-curve design-speed anchor).
"""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/mechanics")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("mech3-3-friction.webp",
     "A close-up low-angle photograph of a car tyre on dry asphalt gripping hard during an emergency stop, "
     "the front tyres visibly compressed against the road with faint dark skid marks curving away behind, "
     "warm late-afternoon side light, shallow depth of field, photorealistic, no people, no text, no labels, no watermark",
     "1344x768"),
    ("mech3-4-banked.webp",
     "A steeply banked racetrack curve photographed from track level, the asphalt surface visibly leaning steeply "
     "into the turn like a tilted bowl, red-and-white kerbing along the edge, grandstands blurred in the distance, "
     "bright clear daylight, photorealistic, no people, no text, no labels, no watermark",
     "1344x768"),
]

def gen(name, prompt, size):
    png = "/tmp/mech3-raster.png"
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
