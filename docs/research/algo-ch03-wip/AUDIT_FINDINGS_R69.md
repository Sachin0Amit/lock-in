# CS RUN 69 figure-audit findings digest (audit-svg-overlaps-expanded, prod standalone, 2026-12-22)

Detector semantics (scripts/audit-svg-overlaps.page.js):
- TEXT/TEXT — two text glyph bboxes intersect > 1.5px in both axes.
- TEXT/RECT — a rect BORDER enters a text bbox (+1px pad): a label spilling out of / sitting on a box edge. A text fully INSIDE a rect with clearance is NOT flagged.
- TEXT/PATH — sampled path geometry enters a text bbox (+1px pad).
- TEXT/CIRCLE — circle circumference enters a text bbox (unless the circle fully encloses that single text).
- CLIP/text — text escapes the viewBox by > 1.5px (visually cut).
- W/H fields are undefined in this capture; read the viewBox from each builder's source.

## Seat 3.1 — part-alg31-a.ts (svg0, svg1), part-alg31-c.ts (svg3, svg4)

svg0 «The three-step divide-and-conquer funnel…» (builder alg31ThreeStepFunnelSvg, part-a) — 20 issues:
  - TEXT/TEXT "directly when small" vs "n/4" [4.9,11.7]
  - TEXT/TEXT "n/4" vs "a subproblems of size n/b" [21.3,12.6]
  - TEXT/RECT "solve recursively,"
  - TEXT/RECT "directly when small"
  - TEXT/RECT "③ COMBINE" (×2)
  - +14 more of the same classes (the left label column x=120 vs the funnel's left nodes; the right frame-text column x=655 vs the right nodes; the combine path/label region)
  Root cause: three text columns crowd the funnel. Rebuild with generous separation.

svg1 «The mergesort recursion tree at n equal 16…» (builder alg31MergesortTreeSvg, part-a) — 4 issues:
  - CLIP/text "level 1: 2 × 8 = 16", "level 2: 4 × 4 = 16", "level 3: 8 × 2 = 16", "leaves: 16 × 1 = 16" (labels start x=836, ~130px wide → past the 940 viewBox).

svg3 «The level-sum ladder for the mergesort tree…» (builder alg31LevelSumLadderSvg, part-c) — 1 issue:
  - TEXT/RECT "= 16 · lg 16 + 16 — the Θ(n lg n) verdict"

svg4 «The divide-and-conquer checklist as three ca…» (builder alg31ChecklistCardSvg, part-c) — 1 issue:
  - TEXT/RECT "the split's savings"

(svg2 level-count ladder: 0 issues — do not touch.)

## Seat 3.2 — part-alg32-a.ts (svg0), part-alg32-b.ts (svg1)

svg0 «The tree ledger for the recurrence 4T of n over 2…» (builder alg32TreeLedgerSvg, part-a) — 12 issues:
  - TEXT/TEXT "16 nodes × 4" vs "the internal ledger: 240" [39.9,8.6]
  - TEXT/TEXT "128" vs "the leaves dominate:" [26.1,9.7]
  - TEXT/RECT "the leaf bank 256 exceeds all internal work"
  - TEXT/RECT "the leaves dominate:" (×3)
  - TEXT/RECT "256 = 16² = the leaf census nˡᵍ ᵃ"
  - +6 more of the same classes (right-side annotation column overlapping the tree's right nodes/labels).

svg1 «The three cases of the master method as thre…» (builder alg32ThreeCasesSvg, part-b) — 1 issue:
  - TEXT/PATH "CASE 3 — f above, regular" (the label crosses a sampled path).

(svg2 substitution ladder, svg3 watershed panel: 0 issues — do not touch.)

## Seat 3.3 — part-alg33-a.ts (svg1), part-alg33-c.ts (svg2, svg3+svg4 same builder)

svg1 «The decision tree of binary search on the six-key register…» (builder alg33DecisionTreeSvg, part-a) — 4 issues:
  - TEXT/TEXT "between 55 and 91" vs "above 91 — range emptied" [4.6,11.5]
  - TEXT/RECT "the shared first look — index 2"
  - TEXT/RECT "above 91 — range emptied" (×2)
  (Note: the node() sub-labels sit at y+33 inside 40-tall rects — only 7px clearance; the two bottom-right annotations collide.)

svg2 «The lower-bound panel…» (builder alg33BoundPanelSvg, part-c) — 3 issues:
  - TEXT/TEXT "6" vs "the key can sit in any of six cells — s…" [8,11.8]
  - TEXT/RECT "the key can sit in any of six cells — six outcomes"
  - TEXT/RECT "within one look of lg(n+1)'s floor at every registe…"

svg3 + svg4 «The failed hunt for the absent key 50…» (builder alg33AbsentKeySvg, part-c; the SAME builder mounts twice — in the figure block and in TWO exercise solutions; fix once, all three mount clean) — 1 issue each:
  - CLIP/text "47 < 50 → lo = 4 > hi = 3 — EMPTY" (clipped past the right edge)

(svg0 live-range ladder: 0 issues — do not touch.)

## Seat 3.4 — part-alg34-a.ts (svg0), part-alg34-b.ts (svg1 in BOTH part-a and part-b copies), part-alg34-c.ts (svg2)

svg0 «The delta register: sixteen daily net-checko…» (builder alg34DeltaRegisterSvg, part-a) — 8 issues:
  - TEXT/RECT ×8 on bare value labels: "6", "9", "-4", "10", "12", "12", +2 more — bar value labels crossing rect borders (the shaded best-window band edge or bar rect edges).

svg1 «The Strassen panel…» (builder alg34StrassenPanelSvg — DECLARED TWICE, in part-alg34-a.ts AND part-alg34-b.ts under the module-scope law; the assembler strips the part-b copy. If you edit the panel, apply the IDENTICAL edit to BOTH copies so they stay verbatim-equal.) — 4 issues:
  - CLIP/text "C₁₁ = 77−16−24−21 = 16", "C₁₂ = −12+24 = 12", "C₂₁ = 30−16 = 14", "C₂₂ = 77−30−12−7 = 28" (the recombination column starts x=680, ~162px wide → past the 780 viewBox).

svg2 «The delta-strip panel for the closest-pair divide census…» (builder alg34DeltaStripSvg, part-c) — 7 issues:
  - TEXT/TEXT "(8, 0)" vs "closest pair: distance √2 = 1.4142" [30.3,10.9]
  - TEXT/RECT "the δ/2-strip: |x − 7| < δ = 1.414" vs rect#0
  - TEXT/CIRCLE "the split line x = 7" vs circle#4
  - TEXT/RECT "(6, 11)" vs rect#0
  - TEXT/RECT "closest pair: distance √2 = 1.4142" vs rect#0
  - CLIP/text "strip points (amber): (6, 11) and (8, 0) — their y-gap 11 ≥ δ, so the window rule compares them with NO pair at all" (x=400 + 632px → past the edge)
  - CLIP/text "the best crossing pair (6, 11)–(11, 10) costs √26 = 5.099 — safely above δ, the halves' census stands"

## THE LAWS every fix must honor
1. DLD palette ONLY: #1e293b #334155 #64748b #94a3b8 #e2e8f0 #2563eb #059669 #7c3aed #d97706 #dc2626 #ffffff.
2. NO nested `<g transform>` groups — absolute coordinates only (the getBBox local-frame law).
3. No `$`, `\frac`, `\angle`, `^` inside SVG text; no HTML entities in SVG text.
4. Every SVG keeps viewBox="0 0 W H" + role="img" + aria-label="…" (honest aria).
5. Change ONLY geometry/labels/layout — never the numbers, facts, or content. Every pinned value stays exact.
6. Text must clear every rect border by ≥2px on every side (or sit fully outside), never overlap another text's bbox, never cross a path/circle, never escape the viewBox.
7. A text inside a filled box is fine IF it clears the border (e.g. centered in a 40-tall rect: font ≤ 13, y = rect.y + 24..26 for one line).
8. Do NOT touch any other builder, any block content, or any other file.
