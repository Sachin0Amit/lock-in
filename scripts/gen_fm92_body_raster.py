#!/usr/bin/env python3
"""gen_fm92_body_raster.py — figures lane run 38, PASS B embed.
Inserts a referencing para + kind:'image' block for the audited
isometric-diorama raster before the 'three families' heading. Idempotent."""
import sys

PATH = "src/data/library/books/mathematics/foundation-mathematics/ch-09.ts"
src = open(PATH, encoding="utf-8").read()

ANCHOR = "{ kind: 'heading', text: 'The three families: metre, gram, litre' },"
if "fm-9-2-decimal-counts.webp" in src:
    print("SKIP (raster already embedded)")
    sys.exit(0)
i = src.find(ANCHOR)
if i < 0:
    print("ANCHOR NOT FOUND"); sys.exit(1)
line_start = src.rfind("\n", 0, i) + 1
ind = src[line_start:i]
assert ind.strip() == "", f"unexpected indent {ind!r}"

block = (
    f"{ind}{{\n"
    f"{ind}  kind: 'para',\n"
    f"{ind}  text: 'The direction test is not only arithmetic; it is something you can pour. One jug stands for the whole quantity, and the same pour re-poured into a crowd of small cups: the smaller the chunk, the more of them the pour takes — the count climbs exactly as the chunk shrinks, which is the whole point-shift law in kitchenware. The picture below keeps the lesson honest on direction before the three families begin: convert onto one rail first, then let the chunk size set the count.',\n"
    f"{ind}}},\n"
    f"{ind}{{\n"
    f"{ind}  kind: 'image',\n"
    f"{ind}  src: '/figures/foundation-mathematics/fm-9-2-decimal-counts.webp',\n"
    f"{ind}  alt: 'An isometric miniature diorama on a cream background: one amber jug standing at the left, a small wooden table carrying a tidy arrangement of many small teal cups, and a plain balance scale at the right.',\n"
    f"{ind}  caption:\n"
    f"{ind}    'The direction test in kitchenware. One amber jug stands for the whole quantity; beside it the same pour spread across a crowd of small teal cups — the smaller the cup, the bigger the count; the bigger the chunk, the smaller the count. No numerals are drawn: the picture carries the law (smaller unit, bigger count) that the direction test above applies to every conversion this lesson makes.',\n"
    f"{ind}}},\n"
)
src = src[:i] + block + src[i:]
open(PATH, "w", encoding="utf-8").write(src)
print("INSERTED body raster + referencing para before 'three families' heading")
