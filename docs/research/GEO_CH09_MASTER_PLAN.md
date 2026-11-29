# GEO CH.9 MASTER PLAN — Areas: Heron's Formula and the Plane Region (RUN 138)

Book: Geometry (book 5, mathematics shelf). Chapter 9, slug `areas-in-geometry`, three lessons, unit review NOT planned (census = exactly the three plannedLessons lines in book.ts).

## Reference ground (amendment 9 — books AND internet both)

1. **NCERT Mathematics class 9, chapter 12 "Heron's Formula"** (the real book; fetched to `temporary-references/ncert9-ch12-heron.pdf`, text extracted): Heron of Alexandria ~10–75 CE, Metrica Book I; the s(s−a)(s−b)(s−c) form with s = semiperimeter; the right-triangle cross-check (24-32-40 park → 384 m² both ways); worked examples (two sides 8, 11 + perimeter 32; park 120-80-50 with the 42 m wall; ratio 3 : 5 : 7 with perimeter 300 → 1500√3; the 240-200-360 field split; the rally two-triangle sweep); exercise archetypes (equilateral signal board side a, perimeter 180 cm; the 122-22-120 advertisement wall; the flywheel/roof shapes). We re-author every number; study-never-reproduce.
2. **Wikipedia "Heron's formula"** (internet): the factored form 16K² = (a+b+c)(−a+b+c)(a−b+c)(a+b−c); Brahmagupta's cyclic-quadrilateral generalization K = √((s−a)(s−b)(s−c)(s−d)) as the honest door (not proved here); the formula's reduction to elementary algebra.
3. **The library's sibling books**: geometry chs 1–8 (postulates, congruence, Pythagoras lesson `geo-pythagoras-proved-the-theorem-earned`, the parallelogram family `geo-parallelograms-and-their-family-tree`, circle theorems ch.7 — sector/segment ground); foundation-mathematics ch-08 and advanced-algebra ch-03 carry earlier sector appearances (cross-checked for consistency of the (θ/360)·πr² machine); advanced-algebra ch.3 banked the surd-craft habits this chapter's irrational areas exercise.

## Chapter arc

- **9.1 Areas of Rectangles, Parallelograms and Triangles** (geo901): area as a proved quantity — the unit-square axiom, additivity and congruence-invariance as the area postulates; rectangle = base × height; parallelogram by the cut-and-slide dissection; triangle = half the parallelogram (both diagonals); the altitude discipline (the foot may fall OUTSIDE — the obtuse case); common-base/same-parallels equality; witnesses: 3-4-5 right → K = 6; the 24-32-40 park → 384 both ways; the 13-14-15 triangle with altitude foot 5/9 and h = 12 → K = 84 (the bridge to 9.2).
- **9.2 Heron's Formula, Derived** (geo902): history honest (Heron ~10–75 CE Alexandria, Metrica Book I, the possible Archimedes attribution named as scholarship, not folklore); the formula K = √(s(s−a)(s−b)(s−c)); the FULL algebra of AL — the altitude AD to foot L on BC, the two-Pythagoras system solved for x and h, K = ½·a·h, then the factorisation into the s-form (the surd craft banked in advanced-algebra carries the expansion); the factored form 16K² = (a+b+c)(−a+b+c)(a−b+c)(a+b−c); witnesses incl. 13-14-15 → 84 (also via the hidden 5-12-13 in the foot split), 3-4-5 → 6, 5-12-13 → 30, 5-5-6 → 12, 8-15-17 → 60, 9-10-17 → 36, 4-13-15 → 24, equilateral side 6 → 9√3 ≈ 15.5884573, 11-12-13 → 6√105 ≈ 61.4817046, the ratio 3:5:7 p=300 → 1500√3 ≈ 2598.0762101; Brahmagupta's door; when Heron BEATS the altitude route (no height given) and when the altitude route beats Heron (right triangles).
- **9.3 Sectors, Segments and Combinations of Figures** (geo903): the circle's regions — sector area (θ/360)πr², arc length (θ/360)·2πr, the O-centred triangle ½r²·sinθ, segment = sector − triangle; the π story and THE LIMIT — the shelf's first limit honestly: inscribed regular n-gon area → πr² and perimeter → 2πr as n doubles (Archimedes' 96-gon, 3 10/71 < π < 3 1/7); combination figures — L-shapes, rect+semicircle windows, garden-with-paths rosters, triangle-on-square composites — each area an ADDITIVITY argument, the aptitude-exam scope completed.

## Figure plan (amendments 10–11; SVG law per FIGURE_VERIFICATION_PROTOCOL)

Per lesson ≥4 body figures + ≥3 solution figures, all code-computed SVG in the site design system, true-to-scale, dark-mode safe, aria-labelled. 9.1: unit-square tiling; cut-and-slide dissection (parallelogram → rectangle); the two-diagonal triangle halves; the obtuse altitude outside the base. 9.2: the AL altitude construction with the foot split; the Heron s-diagram (s−a, s−b, s−c as the tangent-length picture); the hidden 5-12-13 in 13-14-15; the witness table as a chart-figure. 9.3: sector with arc/chord/radius labels; segment = sector − triangle shading; the n-gon doubling picture (6→12→24 inscribed); a composite figure roster (L-shape grid). Solution figures: area machines, the AL algebra walk, segment computations, composite splits.

## Pinned-number discipline

scripts/pin_check_geo138.py computes and pins EVERY number before prose (see the script's PIN REGISTER). Quiz keys [3,2,0,1,4] / [4,1,0,2,3] / [1,4,3,0,2] (32014 / 41023 / 14302) — pairwise distinct and distinct from all 37 shipped keys (33 ch.1–7 quizzes + 24013/41230/30124/12403).

## Seats

- geo901 → part-geo901.ts (9.1), palette c91 blue family (mid #2563eb)
- geo902 → part-geo902.ts (9.2), palette c92 rose family (mid #e11d48)
- geo903 → part-geo903.ts (9.3), palette c93 violet family (mid #7c3aed)

Assemble with scripts/assemble_run138.py → ch-09.ts; verify scripts/verify-book5-ch09.ts; book.ts swap (ch.9 complete, plannedLessons [], STATUS refresh, ch.10 next).
