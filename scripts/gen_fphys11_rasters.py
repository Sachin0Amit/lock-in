#!/usr/bin/env python3
"""gen_fphys11_rasters.py — CHEMISTRY RUN 30 raster rider (the gen_fphys10_rasters
pattern verbatim). Five scene rasters per the SPEC_CORE raster plan — one per
seat, matching each part's opening scene (the alt/caption the parts reference)
— NO text/labels/numbers inside any image, converted to webp q88 under
public/figures/physical-chemistry/. The NO-WATERMARK GATE (z-ai vision strict
at native resolution) runs after generation via wm-gate-fphys11.sh."""
import os, subprocess, sys

ROOT = "/home/z/my-project/lock-in"
OUT = os.path.join(ROOT, "public/figures/physical-chemistry")
os.makedirs(OUT, exist_ok=True)

SLOTS = [
    ("fphys-11-1-flask.webp",
     "A glass conical flask of pale yellow-green liquid on a dark wooden laboratory bench with a narrow shaft of warm sunlight entering through a window and passing through the liquid, the beam visible as a bright shaft with dust motes floating inside it, warm dark background, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-11-2-counter.webp",
     "A small glass cuvette of bright glowing green liquid held in a black metal holder facing a round dark detector window on a black optics bench, faint green light pooling on the table surface, dramatic dark laboratory, shallow depth of field, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-11-3-glowstairs.webp",
     "Plastic glow-in-the-dark stars and a crescent moon stuck on a child's bedroom ceiling glowing soft green in a dark room after the lamp was switched off, deep night shadows, warm cozy mood, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-11-4-sky.webp",
     "A vast clear deep blue sky above a snow-capped mountain range seen from a high altitude, the deep blue of the zenith fading to pale turquoise at the horizon, thin wispy cirrus clouds, crisp bright daylight, wide composition, photorealistic, no people, no text, no labels, no numbers, no watermark",
     "1344x768"),
    ("fphys-11-5-eye.webp",
     "An extreme macro close-up of a human eye with a warm amber-brown iris and crisp dark eyelashes, a tiny bright window of daylight reflected in the pupil, soft warm light, high detail, photorealistic, no text, no labels, no numbers, no watermark",
     "1344x768"),
]


def gen(name, prompt, size):
    png = f"/tmp/fphys11-{name}.png"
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
            print(f"OK {name} {w}x{h} ({os.path.getsize(dst)} bytes)")
        except Exception as e:
            print(f"FAIL {name}: {e}")
