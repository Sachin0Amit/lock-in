#!/usr/bin/env python3
"""gen_fphys1_rasters.py — CHEMISTRY RUN 13: the ch.1 raster pipeline
(instrument (b), z-ai image generation — alive per the pointer; the RUN 12
precedent). Six scene rasters, NO text/labels inside any image (labels live in
the SVG/HTML beside them), converted to webp under
public/figures/physical-chemistry/. The NO-WATERMARK GATE is applied AFTER
generation: orchestrator native-resolution + corner-zoom inspection, then the
z-ai vision strict sweep.
"""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

# slot filename -> (prompt, size)
SLOTS = [
    ("fphys-1-1-steam.webp",
     "A stainless steel pressure cooker on a warm home kitchen stove releasing a plume of white steam from its valve, soft golden window light, shallow depth of field, photorealistic food-photography style, no text, no labels, no watermark",
     "864x1152"),
    ("fphys-1-2-mountain.webp",
     "A single green mountain with several distinct switchback hiking trails starting from different sides of the base but all climbing to the same grassy summit, clear morning light, wide landscape view, photorealistic, no people, no text, no labels, no watermark",
     "1344x768"),
    ("fphys-1-3-inkdrop.webp",
     "A dark blue drop of ink just released into a tall clear glass of water, elegant swirling diffusion clouds spreading through the liquid, side lighting against a dark background, macro photography, photorealistic, no text, no labels, no watermark",
     "864x1152"),
    ("fphys-1-4-rust.webp",
     "Extreme macro photograph of vivid orange rust spreading across an old weathered iron chain link, textured flaking corrosion against deep grey metal, dramatic side light, photorealistic, no text, no labels, no watermark",
     "1152x864"),
    ("fphys-1-5-calorimeter.webp",
     "A simple school laboratory bench with an insulated white foam cup standing open, a glass thermometer leaning inside it and a glass stirring rod beside it, clean bright science-classroom lighting, shallow depth of field, photorealistic, no people, no text, no labels, no watermark",
     "1152x864"),
    ("fphys-1R-tea.webp",
     "A steaming ceramic cup of tea cooling on a wooden windowsill in soft early morning light, gentle wisps of steam rising, blurred garden outside the window, warm cozy photorealistic still-life, no text, no labels, no watermark",
     "1152x864"),
]

def gen(name, prompt, size):
    png = "/tmp/fphys-raster.png"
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
        r2 = subprocess.run(["convert", png, "-quality", "88", dst], capture_output=True, text=True)
        if r2.returncode != 0:
            raise RuntimeError("convert failed: " + r2.stderr[:200])
        from PIL import Image
        return Image.open(dst).size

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
