#!/usr/bin/env python3
"""repair_helpers_fphys9.py — RUN 27: repair the helper insertion order in the
three patched parts. The t9*P no-halo variants were inserted between each
t9* declaration and its body; this swaps the block back into legal order:
decl(t9x) -> body(halo) -> decl(t9xp) -> body(plain)."""
import re

PARTS = [
    ("docs/research/fphys-ch09-wip/part-fphys901.ts", "a", "A"),
    ("docs/research/fphys-ch09-wip/part-fphys907.ts", "g", "G"),
    ("docs/research/fphys-ch09-wip/part-fphys909.ts", "i", "I"),
]

DECL = re.compile(
    r"^export const t9([a-zA-Z])(p?) = \(x: number, y: number, s: string, size = 13, color = f9([A-Z])\.ink, anchor = 'middle', weight = '600'\): string =>$"
)
BODY = re.compile(r"^  `<text [^`]+`$")

for path, fl, F in PARTS:
    lines = open(path, encoding="utf-8").read().split("\n")
    out = []
    i = 0
    repaired = False
    while i < len(lines):
        m = DECL.match(lines[i]) if i < len(lines) else None
        if (m and m.group(1) == fl and m.group(2) == "" and m.group(3) == F
                and i + 3 < len(lines)
                and DECL.match(lines[i + 1]) and DECL.match(lines[i + 1]).group(1) == fl
                and DECL.match(lines[i + 1]).group(2) == "p"
                and BODY.match(lines[i + 2]) and BODY.match(lines[i + 3])
                and "stroke=" in lines[i + 3] and "stroke=" not in lines[i + 2]):
            # broken order: decl(t9x), decl(t9xp), body(plain), body(halo)
            out.append(lines[i])          # decl(t9x)
            out.append(lines[i + 3])      # body(halo)
            out.append(lines[i + 1])      # decl(t9xp)
            out.append(lines[i + 2])      # body(plain)
            i += 4
            repaired = True
        else:
            out.append(lines[i])
            i += 1
    assert repaired, f"no broken block found in {path}"
    open(path, "w", encoding="utf-8").write("\n".join(out))
    print(f"repaired {path}")

# final sanity: every t9x declaration is directly followed by its backtick body
for path, fl, F in PARTS:
    lines = open(path, encoding="utf-8").read().split("\n")
    for idx, ln in enumerate(lines):
        if DECL.match(ln):
            assert idx + 1 < len(lines) and (BODY.match(lines[idx + 1]) or lines[idx + 1].startswith("  `<text")), \
                f"{path}: decl at line {idx + 1} not followed by a body"
    print(f"sanity OK {path}")
print("all repaired")
