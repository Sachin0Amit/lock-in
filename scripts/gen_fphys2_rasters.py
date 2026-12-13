#!/usr/bin/env python3
"""gen_fphys2_rasters.py — CHEMISTRY RUN 14: the ch.2 raster pipeline
(instrument (b), z-ai image generation). Four scene rasters, NO text/labels
inside any image (labels live in the SVG/HTML beside them), converted to webp
under public/figures/physical-chemistry/. The NO-WATERMARK GATE runs after
generation: orchestrator native-resolution + corner-zoom composites, then the
z-ai vision strict sweep."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-2-1-mix.webp",
     "Two tall glass graduated cylinders standing on a laboratory bench, one filled with clear water and one with clear colorless liquid, and beside them a round glass mixing flask whose combined clear liquid settles visibly lower than the two cylinder levels added together, soft neutral laboratory lighting, shallow depth of field, photorealistic, no text, no labels, no watermark",
     "1152x864"),
    ("fphys-2-2-waterfall.webp",
     "A tall slender waterfall pouring from a high mossy rocky ledge into a deep clear green pool below, morning light catching the falling water, wide landscape view, photorealistic, no people, no text, no labels, no watermark",
     "1344x768"),
    ("fphys-2-3-still.webp",
     "A small copper and glass distillation apparatus on a warm wooden bench, a heated round-bottom flask with gentle steam, a slanted glass condenser leading to a receiving flask catching clear droplets, warm amber laboratory lighting, photorealistic, no text, no labels, no watermark",
     "1344x768"),
    ("fphys-2-4-dryice.webp",
     "A chunk of white dry ice on a dark slate surface releasing dense white fog that cascades downward over the edge like a slow waterfall of mist, dramatic side lighting against a dark background, macro photography, photorealistic, no text, no labels, no watermark",
     "1152x864"),
]

def gen(name, prompt, size):
    png = "/tmp/fphys2-raster.png"
    r = subprocess.run(["z-ai", "image", "-p", prompt, "-o", png, "-s", size],
                       capture_output=True, text=True, timeout=300)
    if r.returncode != 0 or not os.path.exists(png):
        raise RuntimeError(f"{name}: z-ai image failed: {r.stderr[-300:] or r.stdout[-300:]}")
    dst = os.path.join(OUT, name)
    from PIL import Image
    im = Image.open(png)
    im.save(dst, "WEBP", quality=88, method=6)
    return im.size

if __name__ == "__main__":
    only = sys.argv[1:] if len(sys.argv) > 1 else None
    for name, prompt, size in SLOTS:
        if only and name not in only:
            continue
        dst = os.path.join(OUT, name)
        if os.path.exists(dst):
            print(f"SKIP {name} (exists)")
            continue
        w, h = gen(name, prompt, size)
        print(f"OK {name} {w}x{h} {os.path.getsize(dst)//1024} KB")
