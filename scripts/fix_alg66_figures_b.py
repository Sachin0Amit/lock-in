#!/usr/bin/env python3
"""fix_alg66_figures_b.py — continuation: F11-F14 (the trap walk lives in
part-alg14-C, not -b; F1-F10 already applied by fix_alg66_figures.py)."""
import sys

ROOT = "/home/z/my-project"
WIP = f"{ROOT}/docs/research/algo-ch01-wip"
CH01 = f"{ROOT}/src/data/library/books/computer-science/algorithms/ch-01.ts"


def apply(path: str, edits: list, label: str) -> None:
    with open(path, encoding="utf-8") as f:
        src = f.read()
    changed = 0
    for old, new in edits:
        if new in src and old not in src:
            print(f"SKIP (already applied) [{label}]: {old[:60]}")
            continue
        n = src.count(old)
        if n != 1:
            print(f"ABORT [{label}] in {path.split('/')[-1]}: expected 1 occurrence, found {n} of:\n{old[:140]}")
            sys.exit(1)
        src = src.replace(old, new)
        changed += 1
    with open(path, "w", encoding="utf-8") as f:
        f.write(src)
    print(f"OK   [{label}] {path.split('/')[-1]}: {changed} edits")


# F11 — trap walk (part-alg14-c + ch-01)
F11 = [
    ('<text x="${x(8) + 10}" y="64" font-size="12" fill="#d97706">the hour-8 gate</text>',
     '<text x="${x(8) + 10}" y="58" font-size="12" fill="#d97706">the hour-8 gate</text>'),
    ("<rect x=\"838\" y=\"${y - 1}\" width=\"58\" height=\"18\" rx=\"9\" fill=\"${r.taken ? '#059669' : '#dc2626'}\"/>",
     "<rect x=\"832\" y=\"${y - 1}\" width=\"70\" height=\"18\" rx=\"9\" fill=\"${r.taken ? '#059669' : '#dc2626'}\"/>"),
    ('<text x="878" y="394" font-size="12" fill="#64748b">hour</text>',
     '<text x="850" y="394" font-size="12" fill="#64748b">hour</text>'),
]
apply(f"{WIP}/part-alg14-c.ts", F11, "F11")
apply(CH01, F11, "F11")

# F12 — ordering explosion (part-alg14-c + ch-01)
F12c = [
    ('const w = label.length * 7.2 + 16', 'const w = label.length * 8.8 + 18'),
]
apply(f"{WIP}/part-alg14-c.ts", F12c, "F12")
apply(CH01, F12c, "F12")

# F13 — flowchart (part-alg15-a + ch-01)
F13 = [
    ('<polyline points="288,446 330,446 330,553" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>',
     '<polyline points="288,446 300,446 300,553" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>'),
    ('<polyline points="200,554 200,574 243,574" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>',
     '<polyline points="200,554 200,574 213,574" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>'),
    ('<rect x="245" y="556" width="130" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>',
     '<rect x="215" y="556" width="100" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'),
    ('<text x="310" y="578" text-anchor="middle" font-size="12" fill="#1e293b">i = i + 1</text>',
     '<text x="265" y="578" text-anchor="middle" font-size="12" fill="#1e293b">i = i + 1</text>'),
    ('<polyline points="310,592 310,614 48,614 48,322 106,322" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>',
     '<polyline points="265,592 265,614 48,614 48,322 106,322" fill="none" stroke="#64748b" stroke-width="1.5" marker-end="url(#a15fcArrow)"/>'),
]
apply(f"{WIP}/part-alg15-a.ts", F13, "F13")
apply(CH01, F13, "F13")

# F14 — the review's clash graph (part-alg1R-c + ch-01), rim-trim + rim-pull (offline-computed)
F14 = [
    ('<polygon points="200,230 430,230 570,110" fill="#2563eb" opacity="0.12"/>',
     '<polygon points="233.34,223.33 409.6,202.8 542.85,122.77" fill="#2563eb" opacity="0.12"/>'),
    ('<polygon points="200,230 430,230 570,350" fill="#7c3aed" opacity="0.12"/>',
     '<polygon points="233.34,236.67 409.6,257.2 542.85,337.23" fill="#7c3aed" opacity="0.12"/>'),
    ('<line x1="200" y1="230" x2="430" y2="230" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="234" y1="230" x2="396" y2="230" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="200" y1="230" x2="570" y2="110" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="232.34" y1="219.51" x2="541.46" y2="119.26" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="200" y1="230" x2="570" y2="350" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="232.34" y1="240.49" x2="541.46" y2="340.74" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="430" y1="230" x2="570" y2="110" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="455.82" y1="207.87" x2="547.22" y2="129.52" stroke="#334155" stroke-width="1.5"/>'),
    ('<line x1="430" y1="230" x2="570" y2="350" stroke="#334155" stroke-width="1.5"/>',
     '<line x1="455.82" y1="252.13" x2="547.22" y2="330.48" stroke="#334155" stroke-width="1.5"/>'),
]
apply(f"{WIP}/part-alg1R-c.ts", F14, "F14")
apply(CH01, F14, "F14")

print("\nF11-F14 APPLIED. All 14 fixes now in place.")
