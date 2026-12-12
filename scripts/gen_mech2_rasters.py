#!/usr/bin/env python3
"""gen_mech2_rasters.py — PHYSICS RUN 16: the mechanics ch.2 raster pipeline
(instrument (b), z-ai image generation — the chemistry RUN 12/13 precedent).
TWO scene rasters, NO text/labels inside any image (labels live in the
SVG/HTML beside them), converted to webp under public/figures/mechanics/.
The NO-WATERMARK GATE is applied AFTER generation: orchestrator
native-resolution + corner-zoom inspection, then the z-ai vision strict sweep.
Slots: mech2-1-waterarc (seat 2.1's real-world parabola anchor) and
mech2-4-ferry (seat 2.4's river-crossing register anchor).
"""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/mechanics")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("mech2-1-waterarc.webp",
     "A tall park fountain at dusk throwing a long graceful arc of water droplets that curves up and falls back to the pool, the full parabola of the stream visible against soft evening light, gentle backlit droplets sparkling, photorealistic, no people, no text, no labels, no watermark",
     "1344x768"),
    ("mech2-4-ferry.webp",
     "A small motor ferry crossing a wide brown river angled noticeably upstream against the current, its bow pointed well above the direct line to the far jetty, visible V-wake trailing behind, distant green banks, clear daylight, photorealistic aerial three-quarter view, no text, no labels, no watermark",
     "1344x768"),
]

def gen(name, prompt, size):
    png = "/tmp/mech2-raster.png"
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
