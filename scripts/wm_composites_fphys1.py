#!/usr/bin/env python3
"""Corner-zoom composites for the fphys ch.1 NO-WATERMARK GATE (orchestrator pass)."""
from PIL import Image
import os

OUT = "public/figures/physical-chemistry"
S = 340

def corners(path):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    def box(x, y):
        x1 = max(0, min(x, w - S)); y1 = max(0, min(y, h - S))
        return (x1, y1, x1 + S, y1 + S)
    return [im.crop(box(0, 0)), im.crop(box(w - S, 0)), im.crop(box(0, h - S)),
            im.crop(box(w - S, h - S)), im.crop(box(w // 2 - S // 2, h // 2 - S // 2))]

groups = {
    "A": ["fphys-1-1-steam.webp", "fphys-1-2-mountain.webp", "fphys-1-3-inkdrop.webp"],
    "B": ["fphys-1-4-rust.webp", "fphys-1-5-calorimeter.webp", "fphys-1R-tea.webp"],
}
for group, fl in groups.items():
    grid = Image.new("RGB", (S * 5, 370 * len(fl)), "white")
    y = 0
    for f in fl:
        for i, c in enumerate(corners(os.path.join(OUT, f))):
            grid.paste(c, (i * S, y))
        y += 370
    grid.save(f"/tmp/fphys-wm-{group}.jpg", quality=85)
    print(group, grid.size)
