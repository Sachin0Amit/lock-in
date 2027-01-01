#!/usr/bin/env python3
"""gen_fphys9_rasters.py — CHEMISTRY RUN 27 raster rider (the gen_fphys7_rasters
pattern verbatim). Ten scene rasters per the SPEC_CORE raster plan — one per
seat, matching each part's opening scene (the alt/caption the banked parts
already reference) — NO text/labels/numbers inside any image, converted to
webp q88 under public/figures/physical-chemistry/. The NO-WATERMARK GATE
(z-ai vision strict at native resolution) runs after generation."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-9-1-fog.webp",
     "A cold glass bottle lifted from a refrigerator on a warm kitchen counter, fine fog beads blooming across its glass surface in soft morning light, condensation droplets catching the light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-2-charcoal.webp",
     "A shallow white ceramic dish of black activated charcoal granules standing on a kitchen shelf in front of an open refrigerator door glowing softly, charcoal pieces rough and porous, moody domestic light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-3-milk.webp",
     "A tall glass of milk on a dark kitchen table with a torch beam shining through it, the beam glowing softly inside the milky liquid, scattered light catching tiny droplets, dramatic dark background, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-4-splash.webp",
     "A play-park ball pit photographed from above, dozens of colourful rubber balls caught mid-bounce with faint motion streaks, one child's hand reaching in from the edge, bright cheerful playground light, shallow depth of field, photorealistic, no faces, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-5-sponge.webp",
     "A bone-dry yellow kitchen sponge standing on a sink edge beside the same kind of sponge soaked through and dripping water, side-by-side comparison composition, clean bright kitchen light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-6-soap.webp",
     "A bar of simple pale soap beside a white ceramic sink filled with fluffy white suds, water droplets on the counter, soft window light, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-7-dew.webp",
     "A green lawn at dawn beaded with dozens of round shining dew drops clinging tightly to the grass blades, each drop glowing in the first golden sunlight, macro composition, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-8-raindrops.webp",
     "Large round raindrops resting on a dark window glass with a blurred grey rainy street beyond, each drop bulging like a tiny lens and holding its round shape against gravity, droplets merging into streaks, moody daylight, macro composition, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-9-haber.webp",
     "An industrial ammonia plant at dusk, tall steel reactors and tangled silver pipes and cylindrical towers glowing with warm work lights, faint steam rising, dramatic blue-hour sky, wide composition, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-9-10-crowd.webp",
     "A wide city plaza crowded with people moving at many different paces seen from an elevated angle, a few standing nearly still at the edges, a dense crowd strolling through the middle, a few fast walkers streaming far ahead, long late-afternoon shadows, photorealistic, no readable faces, no text, no labels, no numbers, no watermark",
     "1344x768"),
]


def gen(name, prompt, size):
    png = f"/tmp/fphys9-{name}.png"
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
