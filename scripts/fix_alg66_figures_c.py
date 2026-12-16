#!/usr/bin/env python3
"""fix_alg66_figures_c.py — round 2 of the figure pass:
  F15 the four-approaches cap 4 ('the ordered steps at last') shifted right
      clear of the enlarged (r=10) badge circle — capX = cx + 12 for i=3
  F16 the review's clash graph: Chemistry is 69px against a 68px interior
      in its r=34 circle — Biology/Chemistry circles r 34->37, all six
      edges re-trimmed and both tinted triangles re-pulled (offline
      recomputed: B/C trim 37, M/P trim 30; pull B/C at 37, M/P at 30)
"""
import sys

ROOT = "/home/z/my-project"
WIP = f"{ROOT}/docs/research/algo-ch01-wip"
CH01 = f"{ROOT}/src/data/library/books/computer-science/algorithms/ch-01.ts"


def apply(path: str, edits: list, label: str) -> None:
    with open(path, encoding="utf-8") as f:
        src = f.read()
    for old, new in edits:
        n = src.count(old)
        if n != 1:
            print(f"ABORT [{label}] in {path.split('/')[-1]}: expected 1, found {n} of:\n{old[:140]}")
            sys.exit(1)
        src = src.replace(old, new)
    with open(path, "w", encoding="utf-8") as f:
        f.write(src)
    print(f"OK   [{label}] {path.split('/')[-1]}: {len(edits)} edits")


F15 = [
    (
        """    if (caps[i] !== '') {
      s += `<text x="${cx}" y="262" text-anchor="middle" font-size="12" fill="#64748b">${caps[i]}</text>`
    }""",
        """    if (caps[i] !== '') {
      const capX = i === 3 ? cx + 12 : cx
      s += `<text x="${capX}" y="262" text-anchor="middle" font-size="12" fill="#64748b">${caps[i]}</text>`
    }""",
    ),
]
apply(f"{WIP}/part-alg13-a.ts", F15, "F15")
apply(CH01, F15, "F15")

F16 = [
    ('<circle cx="200" cy="230" r="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>',
     '<circle cx="200" cy="230" r="37" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'),
    ('<circle cx="430" cy="230" r="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>',
     '<circle cx="430" cy="230" r="37" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'),
    ('<polygon points="233.34,223.33 409.6,202.8 542.85,122.77" fill="#2563eb" opacity="0.12"/>',
     '<polygon points="236.28,222.74 407.8,200.4 542.85,122.77" fill="#2563eb" opacity="0.12"/>'),
    ('<polygon points="233.34,236.67 409.6,257.2 542.85,337.23" fill="#7c3aed" opacity="0.12"/>',
     '<polygon points="236.28,237.26 407.8,259.6 542.85,337.23" fill="#7c3aed" opacity="0.12"/>'),
    ('<line x1="234" y1="230" x2="396" y2="230" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="237" y1="230" x2="393" y2="230" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="232.34" y1="219.51" x2="541.46" y2="119.26" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="235.19" y1="218.59" x2="541.46" y2="119.26" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="232.34" y1="240.49" x2="541.46" y2="340.74" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="235.19" y1="241.41" x2="541.46" y2="340.74" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="455.82" y1="207.87" x2="547.22" y2="129.52" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="458.09" y1="205.92" x2="547.22" y2="129.52" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="455.82" y1="252.13" x2="547.22" y2="330.48" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="458.09" y1="254.08" x2="547.22" y2="330.48" stroke="#334155" stroke-width="1.5"/>'),
]
apply(f"{WIP}/part-alg1R-c.ts", F16, "F16")
apply(CH01, F16, "F16")

print("\nF15-F16 APPLIED.")
