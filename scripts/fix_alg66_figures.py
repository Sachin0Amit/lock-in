#!/usr/bin/env python3
"""fix_alg66_figures.py — CS RUN 66 close chain, the 33-SVG figure pass.

Fixes the 144 DOM-audit findings at the part sources (plus the ch-01.ts
twins — the byte-pass-through law). Every replacement is asserted to
occur EXACTLY ONCE in each target file; any mismatch aborts the run.

Fix inventory (class -> fix):
  F1  definition census checkmark tips grazing the l2 descender band
      (5x TEXT/PATH)  -> name/l1/l2 raised 251/271/287 -> 247/266/281
  F2  shelf hunt narrow rows: count labels colliding with midpoint
      diamonds (2x TEXT/PATH) -> rows rebuilt right of a merged look
      label lane: rect x 110->160, counts x 118->84, halving widths
      768/384/192/96/48 -> 704/352/176/88/44, glosses re-homed
  F3  halving ladder, same class (2x TEXT/PATH) -> same rebuild
      (rect x 120->170, counts x 128->84)
  F4  courier maps: node labels vs center-to-center edges (72x
      TEXT/LINE, the occlusion class) -> edges trimmed to the r=13
      node rims (visually identical: the opaque circles covered them)
  F5  four-approaches head pills under-width (TEXT/RECT) + the four
      right-rail badge digits grazing their circles (TEXT/CIRCLE)
      -> pill 6.9+14 -> 8.8+16; badges r 8 -> 10
  F6  decompose grid: the amber pill straddling the dashed band's top
      border (TEXT/RECT) -> pill inset INSIDE the band (y 101->115)
  F7  funnel head pills under-width (2x TEXT/RECT) -> 6.9+14 -> 8.2+16
  F8  pattern gallery: titles wider than their pills AND panel 2
      (2x TEXT/RECT x2 svgs) -> titles shortened to the prose names
      without the numbers ('HALVING PATTERN' etc.), pill 6.9+14->8.8+16
  F9  objects shelf title pill under-width (TEXT/RECT)
      -> 7.4+16 -> 9.2+18
  F10 clash graph: Chemistry wider than its r=32 circle (TEXT/CIRCLE)
      + the center-to-center edges / under-circle triangle corners
      (occlusion class) -> r 32->38 + seg() rim-trim + pull() rims
      on the tinted triangles + top SLOT chips raised 84->72
  F11 trap walk: hour-8 gate label grazing the h=9 gridline top +
      REFUSED badges 4px wider than their pills + the 'hour' axis
      label clipped at the viewBox edge -> label raised 64->58,
      pills x 838 w 58 -> x 832 w 70, 'hour' moved 878->850
  F12 ordering explosion pill under-width (TEXT/RECT)
      -> 7.2+16 -> 8.8+18
  F13 flowchart: the i=i+1 box physically overlapping the OUTPUT
      parallelogram (the TEXT/RECT catch exposed a shape overlap)
      -> box narrowed/moved to [215,315], text re-centred, its three
      arrows re-homed (no-arrow x 330->300, yes-arrow 243->213,
      loop-back 310->265)
  F14 the review's clash graph: same occlusion class as F10
      -> static rim-trim of the 6 edges + rim-pull of the 2 tinted
      triangles (computed offline, hard-coded)

Run: cd /home/z/my-project && python3 scripts/fix_alg66_figures.py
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
            print(f"ABORT [{label}] in {path.split('/')[-1]}: expected 1 occurrence, found {n} of:\n{old[:120]}")
            sys.exit(1)
        src = src.replace(old, new)
    with open(path, "w", encoding="utf-8") as f:
        f.write(src)
    print(f"OK   [{label}] {path.split('/')[-1]}: {len(edits)} edits")


# ---------------------------------------------------------------- F1 + F2 (part-alg11-a + ch-01)
F12 = [
    # F1 — raise the three tollgate text lines clear of the checkmark tips
    (
        '<text x="${cx}" y="251" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${gates[i].name}</text>',
        '<text x="${cx}" y="247" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${gates[i].name}</text>',
    ),
    (
        '<text x="${cx}" y="271" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l1}</text>',
        '<text x="${cx}" y="266" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l1}</text>',
    ),
    (
        '<text x="${cx}" y="287" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l2}</text>',
        '<text x="${cx}" y="281" text-anchor="middle" font-size="12" fill="#64748b">${gates[i].l2}</text>',
    ),
    # F2 — shelf hunt rows rebuilt: rects right of the merged label lane,
    # counts at x=84, diamonds at the new midpoints, glosses re-homed
    (
        """    { y: 272, w: 768, count: '16 titles', dia: 494, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 298, w: 384, count: '8 titles', dia: 302, glossAnchor: 'start', glossX: 502, gloss: 'one look: 8 → 4' },
    { y: 324, w: 192, count: '4 titles', dia: 206, glossAnchor: 'start', glossX: 310, gloss: 'one look: 4 → 2' },
    { y: 350, w: 96, count: '2 titles', dia: 158, glossAnchor: 'start', glossX: 214, gloss: 'one look: 2 → 1' },
    { y: 376, w: 48, count: '1 title', dia: 134, glossAnchor: 'start', glossX: 166, gloss: 'the fifth look examines the last title' },""",
        """    { y: 272, w: 704, count: '16 titles', dia: 512, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 298, w: 352, count: '8 titles', dia: 336, glossAnchor: 'start', glossX: 520, gloss: 'one look: 8 → 4' },
    { y: 324, w: 176, count: '4 titles', dia: 248, glossAnchor: 'start', glossX: 344, gloss: 'one look: 4 → 2' },
    { y: 350, w: 88, count: '2 titles', dia: 204, glossAnchor: 'start', glossX: 256, gloss: 'one look: 2 → 1' },
    { y: 376, w: 44, count: '1 title', dia: 182, glossAnchor: 'start', glossX: 212, gloss: 'the fifth look examines the last title' },""",
    ),
    ('halving += `<rect x="110" y="${r.y}" width="${r.w}" height="16" rx="3"',
     'halving += `<rect x="160" y="${r.y}" width="${r.w}" height="16" rx="3"'),
    ('halving += `<text x="118" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`',
     'halving += `<text x="84" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`'),
]
apply(f"{WIP}/part-alg11-a.ts", F12, "F1+F2")
apply(CH01, F12, "F1+F2")

# ---------------------------------------------------------------- F3 (part-alg11-c + ch-01)
F3 = [
    (
        """    { y: 48, w: 736, count: '16 titles', dia: 488, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 84, w: 368, count: '8 titles', dia: 304, glossAnchor: 'start', glossX: 496, gloss: 'one look: 8 → 4' },
    { y: 120, w: 184, count: '4 titles', dia: 212, glossAnchor: 'start', glossX: 312, gloss: 'one look: 4 → 2' },
    { y: 156, w: 92, count: '2 titles', dia: 166, glossAnchor: 'start', glossX: 220, gloss: 'one look: 2 → 1' },
    { y: 192, w: 46, count: '1 title', dia: 143, glossAnchor: 'start', glossX: 174, gloss: 'the fifth look examines the last title' },""",
        """    { y: 48, w: 704, count: '16 titles', dia: 522, glossAnchor: 'end', glossX: 848, gloss: 'one look: 16 → 8' },
    { y: 84, w: 352, count: '8 titles', dia: 346, glossAnchor: 'start', glossX: 530, gloss: 'one look: 8 → 4' },
    { y: 120, w: 176, count: '4 titles', dia: 258, glossAnchor: 'start', glossX: 354, gloss: 'one look: 4 → 2' },
    { y: 156, w: 88, count: '2 titles', dia: 214, glossAnchor: 'start', glossX: 266, gloss: 'one look: 2 → 1' },
    { y: 192, w: 44, count: '1 title', dia: 192, glossAnchor: 'start', glossX: 222, gloss: 'the fifth look examines the last title' },""",
    ),
    ('ladder += `<rect x="120" y="${r.y}" width="${r.w}" height="16" rx="3"',
     'ladder += `<rect x="170" y="${r.y}" width="${r.w}" height="16" rx="3"'),
    ('ladder += `<text x="128" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`',
     'ladder += `<text x="84" y="${r.y + 12}" text-anchor="start" font-size="12" fill="#1e293b">${r.count}</text>`'),
]
apply(f"{WIP}/part-alg11-c.ts", F3, "F3")
apply(CH01, F3, "F3")

# ---------------------------------------------------------------- F4 (part-alg12-c + ch-01) — rim-trim
F4 = [
    (
        """  const edge = (x1: number, y1: number, x2: number, y2: number, color: string): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"/>`""",
        """  const R = 13
  const edge = (x1: number, y1: number, x2: number, y2: number, color: string): string => {
    const d = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / d
    const uy = (y2 - y1) / d
    return `<line x1="${x1 + ux * R}" y1="${y1 + uy * R}" x2="${x2 - ux * R}" y2="${y2 - uy * R}" stroke="${color}" stroke-width="2"/>`
  }""",
    ),
]
apply(f"{WIP}/part-alg12-c.ts", F4, "F4")
apply(CH01, F4, "F4")

# ---------------------------------------------------------------- F5 (part-alg13-a + ch-01)
F5 = [
    ('const w = label.length * 6.9 + 14', 'const w = label.length * 8.8 + 16'),
    ('<circle cx="783" cy="${cy}" r="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>',
     '<circle cx="783" cy="${cy}" r="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>'),
]
apply(f"{WIP}/part-alg13-a.ts", F5, "F5")
apply(CH01, F5, "F5")

# ---------------------------------------------------------------- F6 + F7 (part-alg13-b + ch-01)
F67 = [
    # F6 — the amber pill inset inside the band, clear of its top border
    ('s += `<rect x="${400 - bw / 2}" y="101" width="${bw}" height="22" rx="11" fill="#d97706"/>`',
     's += `<rect x="${400 - bw / 2}" y="115" width="${bw}" height="22" rx="11" fill="#d97706"/>`'),
    ('s += `<text x="400" y="116" text-anchor="middle" font-size="12" fill="#ffffff">${bl}</text>`',
     's += `<text x="400" y="131" text-anchor="middle" font-size="12" fill="#ffffff">${bl}</text>`'),
    # F7 — the two funnel head pills re-widthed
    ('const lw = lt.length * 6.9 + 14', 'const lw = lt.length * 8.2 + 16'),
    ('const rw = rt.length * 6.9 + 14', 'const rw = rt.length * 8.2 + 16'),
]
apply(f"{WIP}/part-alg13-b.ts", F67, "F6+F7")
apply(CH01, F67, "F6+F7")

# ---------------------------------------------------------------- F8 (part-alg13-c + ch-01)
F8 = [
    (
        """  const titles = [
    '1 · THE HALVING PATTERN',
    '2 · THE RUNNING-BEST PATTERN',
    '3 · THE SORTED-RUN PATTERN',
  ]""",
        """  const titles = [
    'HALVING PATTERN',
    'RUNNING-BEST PATTERN',
    'SORTED-RUN PATTERN',
  ]""",
    ),
    ('const tw = titles[i].length * 6.9 + 14', 'const tw = titles[i].length * 8.8 + 16'),
]
apply(f"{WIP}/part-alg13-c.ts", F8, "F8")
apply(CH01, F8, "F8")

# ---------------------------------------------------------------- F9 (part-alg14-a + ch-01)
F9 = [
    ('const tw = p.title.length * 7.4 + 16', 'const tw = p.title.length * 9.2 + 18'),
]
apply(f"{WIP}/part-alg14-a.ts", F9, "F9")
apply(CH01, F9, "F9")

# ---------------------------------------------------------------- F10 (part-alg14-b + ch-01) — clash graph
F10a = [
    (
        """  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'""",
        """  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const VR = 38
  const seg = (A: [number, number], Z: [number, number], stroke: string, sw: number, dash = false): string => {
    const d = Math.hypot(Z[0] - A[0], Z[1] - A[1])
    const ux = (Z[0] - A[0]) / d
    const uy = (Z[1] - A[1]) / d
    return `<line x1="${A[0] + ux * VR}" y1="${A[1] + uy * VR}" x2="${Z[0] - ux * VR}" y2="${Z[1] - uy * VR}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 5"' : ''}/>`
  }
  const pull = (V: [number, number], G: [number, number]): string => {
    const d = Math.hypot(G[0] - V[0], G[1] - V[1])
    const ux = (G[0] - V[0]) / d
    const uy = (G[1] - V[1]) / d
    return `${V[0] + ux * VR},${V[1] + uy * VR}`
  }
  const G1: [number, number] = [(B[0] + C[0] + M[0]) / 3, (B[1] + C[1] + M[1]) / 3]
  const G2: [number, number] = [(B[0] + C[0] + P[0]) / 3, (B[1] + C[1] + P[1]) / 3]""",
    ),
    (
        """  s += `<polygon points="${B[0]},${B[1]} ${C[0]},${C[1]} ${M[0]},${M[1]}" fill="#059669" fill-opacity="0.12"/>`
  s += `<polygon points="${B[0]},${B[1]} ${C[0]},${C[1]} ${P[0]},${P[1]}" fill="#7c3aed" fill-opacity="0.12"/>`
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#059669" stroke-width="1.8"/>`
  s += `<line x1="${C[0]}" y1="${C[1]}" x2="${M[0]}" y2="${M[1]}" stroke="#059669" stroke-width="1.8"/>`
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#7c3aed" stroke-width="1.8"/>`
  s += `<line x1="${C[0]}" y1="${C[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#7c3aed" stroke-width="1.8"/>`
  s += `<line x1="${M[0]}" y1="${M[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="6 5"/>`
  s += `<line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#1e293b" stroke-width="2"/>`""",
        """  s += `<polygon points="${pull(B, G1)} ${pull(C, G1)} ${pull(M, G1)}" fill="#059669" fill-opacity="0.12"/>`
  s += `<polygon points="${pull(B, G2)} ${pull(C, G2)} ${pull(P, G2)}" fill="#7c3aed" fill-opacity="0.12"/>`
  s += seg(B, M, '#059669', 1.8)
  s += seg(C, M, '#059669', 1.8)
  s += seg(B, P, '#7c3aed', 1.8)
  s += seg(C, P, '#7c3aed', 1.8)
  s += seg(M, P, '#94a3b8', 1.4, true)
  s += seg(B, C, '#1e293b', 2)""",
    ),
    ('<circle cx="${v.c[0]}" cy="${v.c[1]}" r="32" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>',
     '<circle cx="${v.c[0]}" cy="${v.c[1]}" r="38" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>'),
    ("    { x: 250, y: 84, t: 'SLOT 1' },\n    { x: 510, y: 84, t: 'SLOT 2' },",
     "    { x: 250, y: 72, t: 'SLOT 1' },\n    { x: 510, y: 72, t: 'SLOT 2' },"),
]
apply(f"{WIP}/part-alg14-b.ts", F10a, "F10")
apply(CH01, F10a, "F10")

# ---------------------------------------------------------------- F11 (part-alg14-b + ch-01) — trap walk
F11 = [
    ('<text x="${x(8) + 10}" y="64" font-size="12" fill="#d97706">the hour-8 gate</text>',
     '<text x="${x(8) + 10}" y="58" font-size="12" fill="#d97706">the hour-8 gate</text>'),
    ('<rect x="838" y="${y - 1}" width="58" height="18" rx="9" fill="${r.taken ? \'#059669\' : \'#dc2626\'}"/>',
     '<rect x="832" y="${y - 1}" width="70" height="18" rx="9" fill="${r.taken ? \'#059669\' : \'#dc2626\'}"/>'),
    ('<text x="878" y="394" font-size="12" fill="#64748b">hour</text>',
     '<text x="850" y="394" font-size="12" fill="#64748b">hour</text>'),
]
apply(f"{WIP}/part-alg14-b.ts", F11, "F11")
apply(CH01, F11, "F11")

# ---------------------------------------------------------------- F12 (part-alg14-c + ch-01)
F12c = [
    ('const w = label.length * 7.2 + 16', 'const w = label.length * 8.8 + 18'),
]
apply(f"{WIP}/part-alg14-c.ts", F12c, "F12")
apply(CH01, F12c, "F12")

# ---------------------------------------------------------------- F13 (part-alg15-a + ch-01) — flowchart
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

# ---------------------------------------------------------------- F14 (part-alg1R-c + ch-01) — the review's clash graph
# Rim-trim computed offline for B(200,230,r34) C(430,230,r34) M(570,110,r30) P(570,350,r30):
#   B-C  -> (234,230)-(396,230)          B-M -> (232.34,219.51)-(541.46,119.26)
#   B-P  -> (232.34,240.49)-(541.46,340.74)   C-M -> (455.82,207.87)-(547.22,129.52)
#   C-P  -> (455.82,252.13)-(547.22,330.48)    M-P -> (570,140)-(570,320)
# Triangle tints pulled to the rims along the centroid rays (G1=(400,190), G2=(400,270)):
#   T1 -> 233.34,223.33 409.6,202.8 542.85,122.77
#   T2 -> 233.34,236.67 409.6,257.2 542.85,337.23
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
    ('<circle cx="570" cy="350" r="30" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>',
     '<circle cx="570" cy="350" r="30" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>'),
]
apply(f"{WIP}/part-alg1R-c.ts", F14[:7], "F14")
apply(CH01, F14[:7], "F14")

print("\nALL 14 FIXES APPLIED to 10 part files + the ch-01.ts twin.")
