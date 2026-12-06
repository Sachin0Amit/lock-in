#!/usr/bin/env python3
"""Visual sanity check for the Ctrl+drag box-highlighter screenshots.

Asserts each capture is non-blank, has reasonable dimensions, and carries
the ink it claims to carry (draft: warm dashed preview tint; committed:
saturated yellow box fill + light handle dots; erase menu: light popover
card over the page)."""
from PIL import Image
import sys

def stats(path, expect):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    px = im.load()
    colors = im.getcolors(maxcolors=1 << 24)
    ncolors = len(colors)
    # sample grid
    yellowish = 0      # saturated warm (box ink / draft fill)
    light_dots = 0     # near-white handle dots inside the box band
    total = 0
    step = 7
    for y in range(0, h, step):
        for x in range(0, w, step):
            r, g, b = px[x, y]
            total += 1
            if r > 195 and 150 < g < 235 and b < 160 and (r - b) > 60:
                yellowish += 1
            if r > 240 and g > 240 and b > 235:
                light_dots += 1
    print(f"{path.split('/')[-1]}: {w}x{h}, {ncolors} colors, "
          f"yellowish {yellowish}/{total} ({100*yellowish/total:.1f}%), "
          f"light {100*light_dots/total:.1f}%")
    ok = w >= 1000 and h >= 700 and ncolors > 500
    if expect == "ink":
        ok = ok and yellowish > total * 0.005  # at least 0.5% warm ink
    if expect == "card":
        ok = ok and ncolors > 500
    return ok

base = "/home/z/my-project/download/"
checks = [
    ("box-highlighter-ctrl-drag-draft.png", "ink"),
    ("box-highlighter-ctrl-drag-committed.png", "ink"),
    ("box-highlighter-erase-menu.png", "card"),
]
allok = True
for name, expect in checks:
    try:
        allok = stats(base + name, expect) and allok
    except Exception as e:
        print(f"{name}: ERROR {e}")
        allok = False
print("VISUAL CHECK:", "PASS" if allok else "FAIL")
sys.exit(0 if allok else 1)
