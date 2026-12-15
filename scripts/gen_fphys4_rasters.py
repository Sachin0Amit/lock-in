#!/usr/bin/env python3
"""gen_fphys4_rasters.py — CHEMISTRY RUN 17 (rider: the ch.4 raster pipeline).
Seven scene rasters matching the prose already banked in the part files, NO
text/labels inside any image (labels live in the SVG/HTML beside them),
converted to webp under public/figures/physical-chemistry/. The NO-WATERMARK
GATE runs after generation: orchestrator native-resolution + corner-zoom
composites, then the z-ai vision strict sweep (wm_composites_fphys4.py)."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-4-1-flask.webp",
     "A single stoppered conical flask of clear colourless liquid standing on a clean laboratory bench beside a small rack of empty glass beakers, soft neutral daylight from a laboratory window, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-4-2-indicator.webp",
     "A wooden rack of small glass vials filled with pH indicator solutions showing a smooth gradient of colours from red through orange green and teal to deep blue, arranged in a row on a laboratory bench in soft daylight, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-4-3-buffer.webp",
     "Two glass beakers holding pale straw-coloured buffer solutions on a white laboratory bench with a graduated glass pipette delivering a drop into one beaker, a small bottle of clear titrant beside them, soft laboratory lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-4-4-carbonate.webp",
     "A tall clear glass of sparkling water with active streams of tiny carbon dioxide bubbles rising through the liquid toward the bright surface, condensation droplets on the outside of the glass, bright daylight on a simple table, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-4-5-kettle.webp",
     "The limescale-crusted heating element of an old electric kettle removed from its base, thick white mineral deposits coating the metal coil, resting on a kitchen counter beside a scale-spotted glass kettle, warm household lighting, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-4-6-salts.webp",
     "Coarse white salt crystals dissolving in a clear glass beaker of water with a laboratory pH meter probe immersed in the liquid and a glass stirring rod, soft laboratory lighting on a white bench, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-4-7-ladder.webp",
     "A laboratory fume hood shelf holding a neat row of clear glass reagent bottles of gradually increasing size filled with colourless liquids, soft even lighting inside the fume hood, slight reflections on the glass, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1152x864"),
]


def gen(name, prompt, size):
    png = f"/tmp/fphys4-{name}.png"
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
