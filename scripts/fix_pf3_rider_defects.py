#!/usr/bin/env python3
"""fix_pf3_rider_defects.py — PHYSICS RUN 6 rider-2 defect fixes (VLM sweep
verdicts 33-f0 + 36-f4, plus the amendment-15 superscript class the 2026-12-03
retrofit missed in ch.3's plain fields):

(1) m/s2 -> m/s2-superscript (U+00B2) in every plain-text field of
    ch-03.ts and the wip part mirrors (302/303/304/305) — KaTeX \\text{m/s}^2
    forms untouched (the 'm/s2' literal never occurs inside them).
(2) 33-f0: the '+2 m/s2' slope label ended at x=100/114 spanning over the
    y-axis and the tick '4' -> relocated to (160, 200) anchor end (the white
    channel between the axis and the ramp line; line at y=200 sits at x=172,
    10px clear; axis 36px clear).
(3) 36-f4: the '53.13 deg' angle label at (96,156) anchor start crossed the
    vertical 4 m north line at x=110 -> relocated inside the angle wedge at
    (104, 163) anchor end as '53.13°' (wedge form; >=6px clear of the green
    resultant line, the orange north line and the east arrow).
Files kept in sync: assembled ch-03.ts + docs/research/pf-ch03-wip parts.
"""
import re

REPO = "/home/z/my-project/lock-in"
CH03 = f"{REPO}/src/data/library/books/physics/foundation-physics/ch-03.ts"
PARTS = [f"{REPO}/docs/research/pf-ch03-wip/part-pf30{n}.ts" for n in (2, 3, 4, 5)]
PART6 = f"{REPO}/docs/research/pf-ch03-wip/part-pf306.ts"

def fix_superscript(path):
    t = open(path, encoding="utf-8").read()
    n = t.count("m/s2")
    t = t.replace("m/s2", "m/s\u00b2")
    open(path, "w", encoding="utf-8").write(t)
    return n

def sub_once(path, old, new):
    t = open(path, encoding="utf-8").read()
    if old not in t:
        print(f"  WARN: pattern not found in {path}: {old[:60]}")
        return False
    t = t.replace(old, new)
    open(path, "w", encoding="utf-8").write(t)
    return True

total = 0
for p in [CH03] + PARTS:
    n = fix_superscript(p)
    total += n
    print(f"superscript: {p.split('/')[-1]}: {n} replaced")

# (2) slope label — part has x=100, assembled has the deep-audit x=114; both -> (160, 200)
ok1 = sub_once(PARTS[1], "pf3CTxt(100, 240, '+2 m/s\u00b2', 10.5, cC.tealInk, 'end'),",
               "pf3CTxt(160, 200, '+2 m/s\u00b2', 10.5, cC.tealInk, 'end'),")
ok2 = sub_once(CH03, "pf3CTxt(114, 240, '+2 m/s\u00b2', 10.5, cC.tealInk, 'end'),",
               "pf3CTxt(160, 200, '+2 m/s\u00b2', 10.5, cC.tealInk, 'end'),")
print("slope label:", "OK" if (ok1 or ok2) else "CHECK", ok1, ok2)

# (3) 53.13 deg label — both part and assembled have (96, 156) start
old = "pf3FTxt(96, 156, '53.13 deg', 11, cF.ink, 'start')"
new = "pf3FTxt(104, 163, '53.13\u00b0', 11, cF.ink, 'end')"
ok3 = sub_once(PART6, old, new)
ok4 = sub_once(CH03, old, new)
print("angle label:", "OK" if (ok3 and ok4) else "CHECK", ok3, ok4)

# verify no plain m/s2 remains anywhere
for p in [CH03] + PARTS + [PART6]:
    t = open(p, encoding="utf-8").read()
    assert "m/s2" not in t, p
print("total superscript conversions:", total)
