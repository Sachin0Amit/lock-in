#!/usr/bin/env python3
"""gen_fphys7_rasters.py — CHEMISTRY RUN 23 raster pipeline (orchestrator-side
fallback; the seat agents generate their own rasters first, this script fills
any gap). Eleven scene rasters per the SPEC_CORE raster plan, NO text/labels
inside any image, converted to webp q88 under public/figures/physical-chemistry/.
The NO-WATERMARK GATE runs after generation (native + vision strict sweep)."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-7-1-lattice.webp",
     "A single perfect cube-shaped halite salt crystal held delicately by steel laboratory tweezers against a dark laboratory bench, sharp crystal faces catching cool light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-2-oranges.webp",
     "A wooden crate filled with identical oranges packed in neat offset layers seen from above, each orange resting in the hollow between four oranges below, warm market light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-3-bricks.webp",
     "A close-up of a neat red brick wall with exactly one brick missing leaving a dark gap and one brick tilted slightly out of line, sharp mortar lines, overcast daylight, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-4-wafer.webp",
     "A white-gloved hand holding a shiny circular silicon wafer tilted to catch rainbow light reflections in a bright cleanroom with soft blue-white lighting, shallow depth of field, photorealistic, no readable text on the wafer, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-5-marbles.webp",
     "Large glossy blue marbles packed tightly in a single layer on a dark tray with several small shiny steel ball bearings resting in the curved gaps between the marbles, studio macro lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-6-amethyst.webp",
     "An amethyst geode cut open and lined with hexagonal prism quartz crystals of varying heights catching soft purple light, deep violet tones, museum display setting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-7-fluorite.webp",
     "A violet fluorite crystal cluster resting on dark wet stone under a soft beam of light, translucent purple cube-like crystals glowing from within, dark moody laboratory background, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-8-balance.webp",
     "A precision laboratory analytical balance with its glass doors open weighing a small polished silver metal cube on the clean pan, soft laboratory lighting, shallow depth of field, photorealistic, no people, no readable text on the display, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-9-gold.webp",
     "A black laboratory rack holding three small glass vials filled with ruby-red, deep purple and pale gold nanoparticle liquids, a beaker of clear yellow liquid beside them, dark laboratory background with rim lighting, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-10-stairs.webp",
     "Wide white stone steps carved into a pale rock face climbing upward toward a bright sunlit plateau, long morning shadows across the steps, minimal composition, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-7-11-carbon.webp",
     "A rough uncut grey diamond crystal beside a thick shiny graphite pencil streak drawn on dark slate stone, dramatic side lighting, macro composition, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
]


def gen(name, prompt, size):
    png = f"/tmp/fphys7-{name}.png"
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
        try:
            w, h = gen(name, prompt, size)
            print(f"GEN {name} {w}x{h}")
        except Exception as e:
            print(f"FAIL {name}: {e}")
    print("done")
