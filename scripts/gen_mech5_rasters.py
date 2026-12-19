#!/usr/bin/env python3
"""gen_mech5_rasters.py — PHYSICS RUN 23: the mechanics ch.5 raster pipeline
(instrument (b), z-ai image generation — the RUN 20 gen_mech4_rasters.py
precedent). TWO scene rasters, NO text/labels inside any image (labels live
in the SVG/HTML beside them), converted to webp under public/figures/mechanics/.
The NO-WATERMARK GATE is applied AFTER generation: orchestrator
native-resolution + corner-zoom inspection, then the z-ai vision strict sweep.
Slots: mech5-1-crate (seat 5.1's angled-pull anchor, World A1's crate scene)
and mech5-6-paddle (seat 5.6's Joule-paddle anchor, World H1's apparatus).
"""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/mechanics")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("mech5-1-crate.webp",
     "A photorealistic photograph of a warehouse worker pulling a large wooden crate across a "
     "smooth polished concrete floor by a rope held at a clear upward angle toward the worker's "
     "waist, the rope taut and visibly angled, the crate sliding slightly blurred with motion, "
     "clean industrial daylight from a high window, wide shot showing the rope angle clearly, "
     "no faces visible, no text, no labels, no watermark, no logos",
     "1344x768"),
    ("mech5-6-paddle.webp",
     "A photorealistic photograph of a nineteenth-century physics laboratory apparatus on a dark "
     "wooden workbench: a brass paddle wheel inside a copper vessel of water, insulated with "
     "twine wrapping, connected by fine cords over low-friction pulleys to a heavy lead falling "
     "weight, warm window light, brass and wood tones, museum-quality historical instrument, "
     "no people, no text, no labels, no watermark, no logos",
     "1344x768"),
]

def gen(name, prompt, size):
    png = "/tmp/mech5-raster.png"
    if os.path.exists(png):
        os.remove(png)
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
