#!/usr/bin/env python3
"""wm_composites_fphys3.py — NO-WATERMARK GATE, layer 1: build a two-panel
composite per raster (native-resolution downscale + a 4-corner zoom grid) for
orchestrator inspection (CHEMISTRY RUN 16, the wm_composites_fphys2.py pattern)."""
from PIL import Image
import os

ROOT = "/home/z/my-project/lock-in/public/figures/physical-chemistry"
FILES = ["fphys-3-1-reactor.webp", "fphys-3-2-bench.webp", "fphys-3-3-field.webp", "fphys-3-4-furnace.webp"]

for k, name in enumerate(FILES):
    path = os.path.join(ROOT, name)
    im = Image.open(path).convert("RGB")
    w, h = im.size
    # native downscale panel
    native = im.resize((768, int(768 * h / w)))
    # corner zooms: four crops of 1/3 size, upscaled
    cw, ch = w // 3, h // 3
    crops = [im.crop((0, 0, cw, ch)), im.crop((w - cw, 0, w, ch)),
             im.crop((0, h - ch, cw, h)), im.crop((w - cw, h - ch, w, h))]
    zoom = Image.new("RGB", (2 * cw, 2 * ch))
    zoom.paste(crops[0], (0, 0)); zoom.paste(crops[1], (cw, 0))
    zoom.paste(crops[2], (0, ch)); zoom.paste(crops[3], (cw, ch))
    zoom = zoom.resize((768, 768))
    # composite: native on top, zoom grid below
    comp = Image.new("RGB", (768, native.size[1] + 776), "white")
    comp.paste(native, (0, 0))
    comp.paste(zoom, (0, native.size[1] + 8))
    out = f"/tmp/fphys3-wm-{chr(65 + k)}.jpg"
    comp.save(out, quality=80)
    print(out, comp.size)
