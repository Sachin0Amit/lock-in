#!/usr/bin/env python3
"""gen_fphys10_rasters.py — CHEMISTRY RUN 28 raster rider (the gen_fphys9_rasters
pattern verbatim). Six scene rasters per the SPEC_CORE raster plan — one per
seat, matching each part's opening scene (the alt/caption the banked parts
already reference) — NO text/labels/numbers inside any image, converted to
webp q88 under public/figures/physical-chemistry/. The NO-WATERMARK GATE
(z-ai vision strict at native resolution) runs after generation."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-10-1-prism.webp",
     "A triangular glass prism on a dark polished wooden desk splitting a single white sunbeam from a window into a vivid rainbow fan of colors spreading across the wood, dust motes in the beam, dramatic soft light, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-10-2-tubes.webp",
     "A neat row of five glass test tubes in a wooden rack on a laboratory bench, the same blue liquid filled to different depths and strengths from very pale to deep rich blue, clean bright laboratory light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-10-3-spring.webp",
     "Two polished steel balls joined by a bright coiled metal spring held by a laboratory clamp stand, the classic dumbbell physics model glowing in warm workshop light, macro composition, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-10-4-glow.webp",
     "A row of glass vials holding fluorescent liquid glowing bright yellow-green under an ultraviolet lamp on a dark laboratory shelf, purple-blue ultraviolet light pooling over the vials, dramatic dark background, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-10-5-lab.webp",
     "A modern chemistry instrument hall with a large superconducting magnet cylinder for nuclear magnetic resonance standing beside sleek spectrometer benches, warm work lights and soft shadows, wide composition, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-10-6-copper.webp",
     "Deep blue copper sulfate crystals piled in a clear glass dish beside a beaker of pale blue copper sulfate solution on a wooden laboratory bench in soft window light, sparkling crystal facets, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
]


def gen(name, prompt, size):
    png = f"/tmp/fphys10-{name}.png"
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
        print(f"OK {name} {w}x{h} ({os.path.getsize(dst)} bytes)")
