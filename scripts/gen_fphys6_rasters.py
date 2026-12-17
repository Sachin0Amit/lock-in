#!/usr/bin/env python3
"""gen_fphys6_rasters.py — CHEMISTRY RUN 20 (rider: the ch.6 raster pipeline).
Seven scene rasters matching the SPEC_CORE raster plan (banked for the seats
that ride RUN 21), NO text/labels inside any image (labels live in the SVG/
HTML beside them), converted to webp under public/figures/physical-chemistry/.
The NO-WATERMARK GATE runs after generation: orchestrator native-resolution +
corner-zoom composites, then the z-ai vision strict sweep."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-6-1-race.webp",
     "Six sprinters bursting from a starting line on a red running track at dawn, bodies leaning forward in mid-stride, motion energy in their poses, empty stadium stands behind, low golden light, shallow depth of field, photorealistic, no people in the stands, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-6-2-clock.webp",
     "An hourglass with falling sand standing on a laboratory bench beside a row of five identical glass flasks holding the same pale violet liquid fading gradually from rich violet on the left to almost clear on the right, soft window light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-6-3-tungsten.webp",
     "A thick coiled metal filament glowing bright orange-white inside a dark glass tube held in a laboratory clamp stand on a dark bench, faint heat shimmer around the filament, deep shadows, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-6-4-sugar.webp",
     "White sugar cubes and a sugar spoon beside a tall glass of clear tea being stirred with a long glass rod on a wooden table, a polarimeter tube instrument softly out of focus in the background, warm kitchen laboratory light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-6-5-matches.webp",
     "A row of ten wooden matchsticks laid on a warm grey stone slab, the leftmost three already burnt with charred black heads and thin smoke wisps, the rest untouched with red heads, dramatic side lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-6-6-chain.webp",
     "Hundreds of white dominoes toppled in branching Y-shaped lines across a polished concrete floor, two branches still standing at the far edge mid-fall, dramatic top-down side light with long shadows, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-6-7-catalyst.webp",
     "A square platinum wire gauze mesh glowing dull cherry-red held by steel tongs above a laboratory burner flame, the mesh glowing from catalytic warmth while the flame beneath burns quietly, dark laboratory background, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
]


def gen(name, prompt, size):
    png = f"/tmp/fphys6-{name}.png"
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
