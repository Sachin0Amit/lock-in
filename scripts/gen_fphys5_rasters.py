#!/usr/bin/env python3
"""gen_fphys5_rasters.py — CHEMISTRY RUN 18 (rider: the ch.5 raster pipeline).
Five scene rasters matching the prose already banked in the part files, NO
text/labels inside any image (labels live in the SVG/HTML beside them),
converted to webp under public/figures/physical-chemistry/. The NO-WATERMARK
GATE runs after generation: orchestrator native-resolution + corner-zoom
composites, then the z-ai vision strict sweep (wm_composites_fphys5.py)."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-5-1-cell.webp",
     "Two glass beakers side by side on a clean laboratory bench connected by an inverted U-shaped glass tube bridging between them, one beaker holding a pale blue liquid with a grey metal strip dipping into it and the other holding a nearly colourless liquid with a coppery metal strip, small bubbles clinging to the grey strip, soft neutral daylight from a laboratory window, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-5-2-emf.webp",
     "A classic analog voltmeter with a round dial and two wire leads ending in small alligator clips resting on a white laboratory bench beside a row of shiny metal electrode strips, soft laboratory lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers on the dial, no watermark",
     "1344x768"),
    ("fphys-5-3-nernst.webp",
     "A laboratory bench with a row of five identical glass cells each holding pale electrolyte liquid of gradually deepening colour from almost clear to rich teal, each cell fitted with a thin metal strip electrode, soft daylight, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-5-4-kohlrausch.webp",
     "A conductivity measurement setup on a dark laboratory bench: a slender glass conductivity cell holding clear liquid with two parallel platinum-black plates inside, connected by thin wires to a compact benchtop conductance bridge instrument, soft laboratory lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-5-5-battery.webp",
     "A row of three energy sources on a workbench: a cylindrical household dry cell, a compact car battery with two thick lead terminals, and a small stack of experimental fuel-cell plates with thin gas tubes, soft workshop lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
]


def gen(name, prompt, size):
    png = f"/tmp/fphys5-{name}.png"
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
        print(f"GEN {name} {w}x{h}")
    print("done")
