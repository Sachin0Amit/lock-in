#!/usr/bin/env python3
"""Insert the five Pass-C solution figures into ch-01.ts (fm-rounding-and-estimating).
Locates each target question by its unique q: string, finds the end of its
solution: [...] array via balanced-bracket scan, and inserts the figures field."""
import json

SRC = "src/data/library/books/mathematics/foundation-mathematics/ch-01.ts"
FIGS = json.load(open("/tmp/fig/fm13-solution-figures.json"))

TARGETS = [
    # (unique q-needle, fig key)
    ("Round $6{,}749$ to the nearest ten, hundred and thousand.", "l1q1"),
    ("A school must transport $1{,}293$ students.", "l2q1"),
    ("A shop bill reads ₹249, ₹375, ₹89 and ₹1,299.", "l4q2"),
    ("Four quantities are each rounded to the nearest hundred before being added.", "l5q1"),
    ("The ten possible final digits 0–9 are rounded to the nearest ten", "l6q1"),
]

src = open(SRC).read()
IND = " " * 18  # question-level key indent

def find_q_end(text, start):
    """From `start` (index just after the q-needle), find the end of the
    question object's solution array: scan for 'solution', then balance
    brackets to the array's closing '],' at question level."""
    si = text.index("solution", start)
    ob = text.index("[", si)
    depth = 0
    i = ob
    in_str = None
    while i < len(text):
        c = text[i]
        if in_str:
            if c == "\\":
                i += 2
                continue
            if c == in_str:
                in_str = None
        elif c in "'\"`":
            in_str = c
        elif c in "[{(":
            depth += 1
        elif c in "]})":
            depth -= 1
            if depth == 0:
                return i  # index of the closing ']'
        i += 1
    raise ValueError("unbalanced")

for needle, key in TARGETS:
    qi = src.index(needle)
    close = find_q_end(src, qi)
    # closing ']' then expect optional whitespace + ','
    after = src[close + 1:]
    cap = FIGS[key]["caption"].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
    svg = FIGS[key]["svg"].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
    # svg strings contain no backticks/dollar-braces by construction; keep safe anyway
    block = (
        ",\n" + IND + "figures: [\n" + IND + "  {\n"
        + IND + "    caption:\n" + IND + "      '" + cap.replace("'", "\\'") + "',\n"
        + IND + "    svg: `" + svg + "`,\n"
        + IND + "  },\n" + IND + "],"
    )
    # insert after the closing bracket, preserving any trailing comma handling:
    # we replace '],' with ']' + block + ',' — the original comma follows close.
    src = src[:close + 1] + block + src[close + 1:]
    print(f"inserted {key} after q at {qi} (solution close at {close})")

open(SRC, "w").write(src)
print("WROTE", SRC)
