#!/usr/bin/env python3
"""measure_pf3_census.py — per-lesson source census of foundation-physics
ch-03.ts (KaTeX $-pairs, svg figure blocks, table blocks, image blocks)
to calibrate the RUN-6 e2e battery floors (85%-of-measured law)."""
import re

SRC = "/home/z/my-project/lock-in/src/data/library/books/physics/foundation-physics/ch-03.ts"
text = open(SRC, encoding="utf-8").read()

SLUGS = [
    "pf-position-distance-displacement",
    "pf-speed-velocity-acceleration",
    "pf-motion-graphs-read-honestly",
    "pf-three-equations-uniform-acceleration",
    "pf-classic-one-dimensional-problems",
    "pf-vector-operations-plane",
]

# split the file at lesson id boundaries
positions = []
for s in SLUGS:
    m = re.search(r"id: '%s'" % re.escape(s), text)
    positions.append((m.start(), s))
positions.append((len(text), "END"))

for (start, slug), (end, _) in zip(positions, positions[1:]):
    block = text[start:end]
    # count $...$ pairs inside string literals (doubled $$ excluded is hard;
    # count unescaped-$ occurrences halved)
    dollars = block.count("$")
    katex_pairs = dollars // 2
    svgs = len(re.findall(r"kind: 'svg'", block))
    tables = len(re.findall(r"kind: 'table'", block))
    images = len(re.findall(r"kind: 'image'", block))
    words = len(re.findall(r"[A-Za-z]+", block))
    print(f"{slug}: $-pairs~{katex_pairs} svg={svgs} table={tables} image={images} words~{words}")
