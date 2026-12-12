# COORDINATE GEOMETRY — CHAPTER 2 MASTER PLAN (RUN 150, maths lane)

Straight Lines (slug `straight-lines`), the SECOND chapter of book 6 of the
Mathematics shelf. Five planned lessons (book.ts plannedLessons — the plan calls
NO separate unit-review seat, the ch.1 precedent: the last lesson carries the
chapter synthesis). Whole-chapter swarm, one authoring agent per lesson. The
chapter closes COMPLETE in this single run (the 2026-11-24 cadence).

## Lesson map (ids, numbers, titles, hosts)

| # | id | number | title | hosts (TOC_FOLD_LEDGER) |
|---|----|--------|-------|--------------------------|
| 2.1 | cg-line-slope-and-the-forms-of-its-equation | 2.1 | Slope and the Forms of a Line’s Equation | fold m3-02 "Straight Lines" — chapter-umbrella mode (the lesson opens the arc; the chapter summary names it) |
| 2.2 | cg-angles-distances-and-concurrency | 2.2 | Angles, Distances and Concurrency | — |
| 2.3 | cg-the-family-of-lines | 2.3 | The Family of Lines | — |
| 2.4 | cg-shifting-the-axes-to-the-origin | 2.4 | Shifting the Axes: Transformation to Origin | — |
| 2.5 | cg-rotation-of-axes-and-the-invariants | 2.5 | Rotation of Axes and the Invariants | — (the chapter-synthesis close) |

Prefix `cg-` verified unused for all five ids. Quiz keys pinned by the library
census (the last FIVE free distinct-digit keys of the whole library, verified
live this fire — after them the pool goes to repeated-digit tuples):

| lesson | quiz key | tuple |
|--------|----------|-------|
| 2.1 | 32042 | [3,2,0,4,2] |
| 2.2 | 42311 | [4,2,3,1,1] |
| 2.3 | 40113 | [4,0,1,1,3] |
| 2.4 | 43104 | [4,3,1,0,4] |
| 2.5 | 43121 | [4,3,1,2,1] |

RE-KEYED at RUN 151 (2026-12-11): the exam-gap lane's statistics ch.3 shipped the four original tuples
(32041/42310/43012/43102) in its RUN 10 close and RESERVED 43120 for its ch.4 — a genuine cross-lane
split-brain collision (both lanes verified FREE against different remote states mid-fire). FIRST-SHIPPED-
STANDS: their shipped keys stand; this chapter re-keyed to near-original repeated-digit tuples (the
honest cs-lane fallback class), verified library-free against the merged 395-key census, pairwise distinct.
cg203's reserve moved 43012 -> 40113.

Pairwise distinct; all five verified FREE against the whole shipped library
(391 distinct shipped keys; the ch.1 keys 43010/40410/42112/23122/14123/13431
are in the bank and untouched).

## Reference ground (v9.2 amendment 9 — books AND internet, logged in SOURCE_LOG)

1. **Cengage M3 'Coordinate Geometry', chapter 2 'Straight Lines' (the REAL
   BOOK)** — Drive id `1wifONnO0kG7i_PHnTklqf7kTGwRfupNk`, 67-page scan
   downloaded per scripts/download_drive_file.sh to
   docs/research/cg-ch02-wip/m3-02.pdf (47 MB), rendered at 100 DPI and
   vision-extracted in SIX batches (ex-1..ex-6, consolidated as
   docs/research/cg-ch02-wip/ref-m3-02.txt): the full theory ground — all
   equation forms (point-slope, two-point, intercept, slope-intercept, normal,
   symmetric/parametric), the distance machine (area double-computation
   derivation), parallel distance, foot of perpendicular and image of a point
   (the λ-machinery), angle bisectors (acute/obtuse identification, the
   a₁a₂+b₁b₂ sign shortcut), position of a point / division of plane / strips,
   concurrency (determinant + linear-combination conditions), family of lines
   (L₁+λL₂, fixed-point extraction, the centroid property), 71 catalogued
   Illustration archetypes, exercise census (82 single-correct, 30
   multiple-correct, 27 comprehension in 9 passages, 8 matrix-match, 7
   numerical). SOURCE_LOG row `cg-ch02-cengage-m3-02`. STUDY-NEVER-REPRODUCE
   absolute: structures and concepts inform; every roster, witness, figure,
   exercise and quiz item is OUR OWN.
2. **The banked m3-01 ground (ch.1's real-book pass, SOURCE_LOG row
   cg-ch01-cengage-m3-01)** — the shift-of-origin machine and the
   rotation-of-axes formula inventory were vision-extracted there; seats 2.4
   and 2.5 re-derive OUR OWN from those structures (the m3-01 extracts were
   recycled at the ch.1 close per the storage law; the SOURCE_LOG row carries
   the inventory).
3. **The library's own shipped siblings (in-repo books)** — geometry ch.12.3
   `geo-the-doorstep-figures-acquire-addresses` (the address machine;
   slope 4/3 vs −3/4 already proved there), elementary algebra ch.10
   (`al-the-coordinate-plane-and-linear-graphs`, `al-slope-the-steepness-theorem`
   — the slope-steepness theorem and the linear-graph ground), geometry's
   parallel-line angle work (ch.2 of the geometry book). Cross-reference,
   never duplicate.
4. **The web register** (SOURCE_LOG row `cg-ch02-web-ground`) — NCERT class 11
   'Straight Lines' chapter register (slope, angle between two lines, the
   forms, distance of a point from a line, shifting of origin), JEE Main 2026
   unit 4 (Straight Lines and Conic Sections — the banked syllabus audit of
   2026-11-10 in book.ts), OpenStax cross-checks.

## The spine world (engine-pinned, cross-seat coherent)

The base line L: **3x + 4y − 12 = 0** (the 3-4-5 triangle: √(3²+4²) = 5) —
every seat reuses it where natural: forms (all six readings of L), distances
(d from P(1,2) is 1/5; the foot (28/25, 54/25); the image (31/25, 58/25)),
families (the pencil through L ∩ L₂), shifts (origin to (2,3) → 3X+4Y+6=0),
rotations (intercept invariant 1/16 + 1/9 = 25/144). The witness triangle for
the centroid property: A(1,1), B(4,2), C(3,5), G(8/3, 8/3).

## Seat plan (figure floors, word floors, exercise ladder — the ch.1 laws)

Every seat: ≥ 8 body figures + ≥ 3 solution figures (all code-computed SVG,
palette c201..c205 teal-family rotations, badge law, no carets, U+2212 minus,
viewBox 760); countLessonWords ≥ 8600 REAL (aim 9,000–11,000); 15 exercises
L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 with steps-array solutions; 5-item quiz on the
pinned key; terms ≥ 8; formula cards 5–6; ≥ 2 tables; definitions formal
("X is said to be ... if ...") + symbolic Thus-lines; exam callout + the
no-duplication cross-references by lesson NAME.

Per-seat engine sections in scripts/pins_cg2.py:
- cg201: slope 4/3 and −2/3 witnesses; the line 4x−3y+2=0 through (1,2) with
  slope 4/3; intercept form x/6+y/4=1 → 2x+3y−12=0 → y=−(2/3)x+4; L's normal
  form p=12/√13 (3.3282011), cosα=2/√13 (0.5547002), sinα=3/√13 (0.8320503);
  parametric point (2,3)+5·(cos60°,sin60°) = (4.5, 7.3301270); ⟂-family
  through (1,2): 3x−2y+1=0.
- cg202: tanθ=1 (m₁=2, m₂=−3 → 45°); d((1,2),L)=1/5=0.2; d((3,4),3x−4y=8)=3;
  parallel distance 9/5=1.8 (3x+4y=12 vs 3x+4y=3); foot (28/25, 54/25) =
  (1.12, 2.16); image (31/25, 58/25) = (1.24, 2.32); side census L(3,4)=−15
  vs L(2,−6)=22 opposite, (1,2)/(2,3) same side for x+y−2=0; concurrency
  (3/5, 8/5) with the third line 3x+2y−5=0; amplitude 3cosθ+4sinθ ∈ [−5, 5].
- cg203: family (2x+3y−6)+λ(x−y+1)=0 all through I(3/5, 8/5); fixed point
  (−1,−1) for ax+by+(a+b)=0; centroid identity L(A)+L(B)+L(C)=3L(G) at
  G(8/3,8/3); farthest member from Q(4,3): λ=37/24 → 85x+35y−107=0 at
  distance 13√2/5 (3.6769553) = |IQ| exactly.
- cg204: shift origin to (2,3): (5,7)→(3,4), (−1,1)→(−3,−2); L → 3X+4Y+6=0;
  distance cross-check 6/5=1.2 both frames; constant-kill choice (0,3) →
  3X+4Y=0.
- cg205: rotate 30°: (4,2)→(4.4641016, −0.2679492); x−y=0 → Y=0 at 45°
  (old (2,2) reads (2.8284271, 0)); x+y=1 → X=0.7071068 at 45°; intercept
  invariant 1/16+1/9=25/144=0.1736111 with rotated intercepts 2.6097871 and
  6.1096635 (θ=30° on L).

## The whole-chapter cadence

One agent per seat (5 agents, one message), specs spec-cg201..205.md, staged
saves, harness per seat on the v-cg103 pattern (v-cg201.ts), then
assemble_run150.py → ch-02.ts + book.ts chapter2 swap + verify-book6-ch02.ts
on the verify-book6-ch01.ts pattern → the full gate battery (lint, tsc,
lib:pack/check, routes, e2e, VLM) → ledgers + push per chapter close.
