#!/usr/bin/env python3
"""gen_fphys3_rasters.py — CHEMISTRY RUN 16 (rider 2a): the ch.3 raster pipeline
(instrument (b), z-ai image generation). Four scene rasters matching the prose
already banked in the part files, NO text/labels inside any image (labels live
in the SVG/HTML beside them), converted to webp under
public/figures/physical-chemistry/. The NO-WATERMARK GATE runs after
generation: orchestrator native-resolution + corner-zoom composites, then the
z-ai vision strict sweep (wm_composites_fphys3.py)."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-3-1-reactor.webp",
     "A sealed bench-scale stainless steel reactor vessel clamped inside a heated aluminium block on a laboratory frame, thin feed and product tubing running to small clear flow meters whose floating balls rest at identical heights, a small round glass sample window on the reactor showing a pale uniform mixture inside, soft neutral laboratory lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-3-2-bench.webp",
     "A chemistry laboratory bench with several glass flasks and beakers mid-reaction, one tall beaker holding a solution deepening from amber toward rich brown as it settles, gentle swirling liquid surface, scattered glass stirring rods and a white ceramic tile, soft daylight from a laboratory window, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-3-3-field.webp",
     "A laboratory bench holding a sealed thick-walled glass vessel filled with deep brown nitrogen dioxide gas fading to paler gas at one end, beside it a large glass syringe with a metal piston, a coiled warm water jacket around part of the vessel, and a small glass dish of fine grey iron filings, warm side lighting on a dark bench surface, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-3-4-furnace.webp",
     "A row of industrial ammonia synthesis plant converters glowing orange-hot in a dim factory hall, tall steel furnace shells with inspection portholes radiating heat, pipes and valves catching the orange glow, steam drifting, dramatic industrial lighting, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1152x864"),
]

def gen(name, prompt, size):
    png = "/tmp/fphys3-raster.png"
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
