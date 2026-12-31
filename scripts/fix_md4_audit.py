#!/usr/bin/env python3
"""fix_md4_audit.py — ENG RUN 58's amendment-16 at-source fixes for machine-design
ch.4's 20 audit overlap flags (the e2e-md4.sh audit pass; the RUN 56 precedent:
audit flags are ridden down AT SOURCE, never by patching the built tree).

Flag classes fixed:
  CLIP/rect   — the background plates authored with bottoms below the viewBox
                bottom (8 figures: mdMF1, mdMF3, mdMS1, mdNF2, mdNF4, mdNF5,
                mdOF1, mdPF6) — plate heights shrunk so the bottom sits >= 6
                units inside the viewBox.
  TEXT/RECT   — a footer or detail text crossing a rect border (mdMF1's P vs
                the plate top, mdMF4's footer vs the plate bottom, mdMF6's
                footer vs the torque pill, mdNF3's detail texts vs the plate's
                right edge, mdOF3's footer vs the plate bottom, mdPF3's
                tau_max vs the note box, mdPF6's footer vs the plate bottom).
  TEXT/POLYLINE — mdMF3's step labels drawn BEFORE the census polylines (the
                halo law needs the geometry first) — labels re-pushed after.
  TEXT/POLYGON, TEXT/CIRCLE — mdPF3's tau' label vs the resultant arrowhead,
                the title vs the zoom circle — label moved below the arrowhead,
                zoom circle radius 130 -> 122.
  TEXT/TEXT   — mdPF6's walk-point label vs the ceiling label — the dot label
                re-seated below-right of the dot.

Every edit is context-anchored and asserted to apply exactly once (the read-
flip law: blind replaces are forbidden). Idempotent: re-running is a no-op.

Run:  cd /home/z/my-project/lock-in && python3 scripts/fix_md4_audit.py
"""

import os

WIP = "/home/z/my-project/lock-in/docs/research/md-ch04-wip"


def edit(src: str, old: str, new: str, tag: str) -> str:
    n = src.count(old)
    if n == 1:
        return src.replace(old, new, 1)
    if n == 0 and new in src:
        return src  # already applied (idempotent re-run)
    assert False, f"{tag}: expected exactly 1 occurrence, found {n}\n---\n{old[:160]}"


def main():
    # ---------------- part-md401.ts ----------------
    p = os.path.join(WIP, "part-md401.ts")
    src = open(p, encoding="utf-8").read()

    # MF1: plate top 38 -> 34 clears the 'P' label bbox; height 300 -> 290
    # keeps the bottom at 324 (<= 330 - 1.5 CLIP margin).
    src = edit(src, "mdMPlate(50, 38, 800, 300, '#f1f4f0'))\n  // the preloaded state (left)",
               "mdMPlate(50, 34, 800, 290, '#f1f4f0'))\n  // the preloaded state (left)", "MF1 plate")
    # MF1: the 'P' label re-seated below the plate's top border.
    src = edit(src, "g.push(mdMTxt(745, 48, 'P', 12, c772.red))",
               "g.push(mdMTxt(745, 54, 'P', 12, c772.red))", "MF1 P label")
    # MF3: plate height 300 -> 292 (bottom 330, inside vb 336).
    src = edit(src, "mdMPlate(50, 38, 800, 300, '#f1f4f0'))\n  const steps:",
               "mdMPlate(50, 38, 800, 292, '#f1f4f0'))\n  const steps:", "MF3 plate")
    # MF3: the step labels must be painted AFTER the census polylines (the
    # halo law) — bars in the loop, labels re-pushed after the lines.
    src = edit(src, """    g.push(mdMRect(x - 16, 280 - hB, 14, hB, '#d8e5d8', c772.teal, 1.6))
    g.push(mdMRect(x + 2, 280 - hC, 14, hC, '#e7ddd0', c772.amber, 1.6))
    g.push(mdMHalo(x, 296, label, 10.5, c772.ink))
  }
  g.push(mdMArrow(90, 280, 90, 70, c772.mid, 1.6))
  g.push(mdMTxt(84, 62, 'N', 10.5, c772.mid))
  g.push(mdMPoly([[104, 279], [270, 265], [440, 251], [610, 237]], c772.teal, 2.2))
  g.push(mdMPoly([[104, 279], [270, 289], [440, 299], [610, 309]], c772.amber, 2.2))""",
               """    g.push(mdMRect(x - 16, 280 - hB, 14, hB, '#d8e5d8', c772.teal, 1.6))
    g.push(mdMRect(x + 2, 280 - hC, 14, hC, '#e7ddd0', c772.amber, 1.6))
  }
  g.push(mdMArrow(90, 280, 90, 70, c772.mid, 1.6))
  g.push(mdMTxt(84, 62, 'N', 10.5, c772.mid))
  g.push(mdMPoly([[104, 279], [270, 265], [440, 251], [610, 237]], c772.teal, 2.2))
  g.push(mdMPoly([[104, 279], [270, 289], [440, 299], [610, 309]], c772.amber, 2.2))
  for (const [x, label] of steps) {
    g.push(mdMHalo(x, 296, label, 10.5, c772.ink))
  }""", "MF3 label order")
    # MF6: the torque pill re-seated above the footer text.
    src = edit(src, "g.push(mdMPill(400, 316, 'T = K*F_i*d = 0.2*37,935*12 = 91.044 N.m', 11))",
               "g.push(mdMPill(400, 306, 'T = K*F_i*d = 0.2*37,935*12 = 91.044 N.m', 11))", "MF6 pill")
    # MS1: plate height 220 -> 212 (bottom 246, inside vb 252). Context: the
    # AMPLITUDE LAW title above; MS2 shares the identical plate line.
    src = edit(src, "mdMPlate(30, 34, 800, 220, '#f1f4f0'))\n  g.push(mdMRect(70, 70, 300, 36, '#fbeaea', c772.red, 1.6))",
               "mdMPlate(30, 34, 800, 212, '#f1f4f0'))\n  g.push(mdMRect(70, 70, 300, 36, '#fbeaea', c772.red, 1.6))", "MS1 plate")
    open(p, "w", encoding="utf-8").write(src)
    print("part-md401.ts: 6 fixes")

    # ---------------- part-md402.ts ----------------
    p = os.path.join(WIP, "part-md402.ts")
    src = open(p, encoding="utf-8").read()
    # NF2: plate 260 -> 240 (bottom 278, inside vb 284).
    src = edit(src, "mdNPlate(50, 38, 800, 260, '#f1f4f0'))\n  // tearing",
               "mdNPlate(50, 38, 800, 240, '#f1f4f0'))\n  // tearing", "NF2 plate")
    # NF3: the detail texts re-seated inside the plate's right edge (x 690 -> 660).
    src = edit(src, "g.push(mdNTxt(690, y + 25, detail, 10.5, c782.mid, 'start'))",
               "g.push(mdNTxt(660, y + 25, detail, 10.5, c782.mid, 'start'))", "NF3 details")
    # NF4: plate 280 -> 258 (bottom 296, inside vb 302).
    src = edit(src, "mdNPlate(50, 38, 800, 280, '#f1f4f0'))\n  // main plates",
               "mdNPlate(50, 38, 800, 258, '#f1f4f0'))\n  // main plates", "NF4 plate")
    # NF5: plate 270 -> 260 (bottom 298, inside vb 304).
    src = edit(src, "mdNPlate(50, 38, 800, 270, '#f1f4f0'))\n  // lap census",
               "mdNPlate(50, 38, 800, 260, '#f1f4f0'))\n  // lap census", "NF5 plate")
    open(p, "w", encoding="utf-8").write(src)
    print("part-md402.ts: 4 fixes")

    # ---------------- part-md403.ts ----------------
    p = os.path.join(WIP, "part-md403.ts")
    src = open(p, encoding="utf-8").read()
    # OF1: plate 280 -> 252 (bottom 290, inside vb 296).
    src = edit(src, "mdOPlate(50, 38, 800, 280, '#f1f4f0'))\n  // plate edges",
               "mdOPlate(50, 38, 800, 252, '#f1f4f0'))\n  // plate edges", "OF1 plate")
    # OF3: plate 260 -> 254 — the footers at y 306/330 now sit below the plate
    # (bottom 292), clearing the bottom-border collision.
    src = edit(src, "mdOPlate(50, 38, 800, 260, '#f1f4f0'))\n  // top plate over bottom plate",
               "mdOPlate(50, 38, 800, 254, '#f1f4f0'))\n  // top plate over bottom plate", "OF3 plate")
    # OF5: the three walk labels re-seated right of the column rect (x 640 -> 660;
    # the column's right border at 600 no longer crosses their bboxes).
    for tag, old, new in [
        ("OF5 L1", "g.push(mdOTxt(640, 168, '96,000/(5.656*96)', 11, c792.mid))",
                   "g.push(mdOTxt(660, 168, '96,000/(5.656*96)', 11, c792.mid))"),
        ("OF5 L2", "g.push(mdOTxt(640, 190, '= 176.803395 mm total', 11, c792.mid))",
                   "g.push(mdOTxt(660, 190, '= 176.803395 mm total', 11, c792.mid))"),
        ("OF5 L3", "g.push(mdOTxt(640, 212, '88.401697 per side', 11, c792.mid))",
                   "g.push(mdOTxt(660, 212, '88.401697 per side', 11, c792.mid))"),
    ]:
        src = edit(src, old, new, tag)
    open(p, "w", encoding="utf-8").write(src)
    print("part-md403.ts: 5 fixes")

    # ---------------- part-md404.ts ----------------
    p = os.path.join(WIP, "part-md404.ts")
    src = open(p, encoding="utf-8").read()
    # PF3: the zoom circle 130 -> 122 — its top (y 28) clears the title bbox.
    src = edit(src, "g.push(mdPCirc(330, 150, 130, '#f7fafc', c802.sep, 1.2))",
               "g.push(mdPCirc(330, 150, 122, '#f7fafc', c802.sep, 1.2))", "PF3 circle")
    # PF3: the tau' label re-seated below the resultant arrowhead (y 244 -> 268).
    src = edit(src, 'g.push(mdPHalo(344, 244, "tau\' = 23.573786 (down)", 11, c802.tealInk, \'start\'))',
               'g.push(mdPHalo(344, 268, "tau\' = 23.573786 (down)", 11, c802.tealInk, \'start\'))', "PF3 tau' label")
    # PF3: the note box re-seated (bottom 228) clear of the tau_max label (top 240).
    src = edit(src, "g.push(mdPRect(600, 90, 200, 150, '#eef2ee', c802.teal, 1.6, 8))",
               "g.push(mdPRect(600, 84, 200, 144, '#eef2ee', c802.teal, 1.6, 8))", "PF3 note box")
    # PF6: the walk-point label re-seated below-right of its dot (clears the
    # ceiling label's bbox).
    src = edit(src, "g.push(mdPHalo(x96 - 8, y96 - 12, '29,434.230747 -> 96.0', 11, c802.red, 'end'))",
               "g.push(mdPHalo(x96, y96 + 22, '29,434.230747 -> 96.0', 11, c802.red))", "PF6 dot label")
    # PF6: plate 250 -> 238 (bottom 276) — the footer at y 288 sits below.
    src = edit(src, "mdPPlate(50, 38, 800, 250, '#f1f4f0'))\n  g.push(mdPArrow(120, 230, 120, 60, c802.mid, 1.8))\n  g.push(mdPArrow(120, 230, 760, 230, c802.mid, 1.8))\n  g.push(mdPHalo(104, 70, 'tau_max', 11, c802.mid))",
               "mdPPlate(50, 38, 800, 238, '#f1f4f0'))\n  g.push(mdPArrow(120, 230, 120, 60, c802.mid, 1.8))\n  g.push(mdPArrow(120, 230, 760, 230, c802.mid, 1.8))\n  g.push(mdPHalo(104, 70, 'tau_max', 11, c802.mid))", "PF6 plate")
    open(p, "w", encoding="utf-8").write(src)
    print("part-md404.ts: 5 fixes")


if __name__ == "__main__":
    main()
