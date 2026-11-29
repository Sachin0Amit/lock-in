#!/usr/bin/env python3
"""Replace the svg template literal inside each of the five inserted solution
figure blocks with the regenerated (fixed) version from the JSON."""
import json, re

SRC = "src/data/library/books/mathematics/foundation-mathematics/ch-01.ts"
FIGS = json.load(open("/tmp/fig/fm13-solution-figures.json"))

# caption prefix needles (unique starts) -> fig key
NEEDLES = [
    ("The three-way ladder for 6,749", "l1q1"),
    ("The capacity bracket, drawn on a zoomed axis", "l2q1"),
    ("The wallet ladder for the ₹249", "l4q2"),
    ("The worst case, lived out strip by strip", "l5q1"),
    ("Round-half-to-even, tie by tie", "l6q1"),
]

src = open(SRC).read()
for needle, key in NEEDLES:
    ci = src.index(needle)
    ob = src.index("svg: `", ci)
    close = src.index("`,\n", ob)  # end of the svg template literal
    new_svg = FIGS[key]["svg"].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
    src = src[:ob] + "svg: `" + new_svg + src[close:]
    print(f"replaced {key} (caption at {ci})")

open(SRC, "w").write(src)
print("WROTE", SRC)
