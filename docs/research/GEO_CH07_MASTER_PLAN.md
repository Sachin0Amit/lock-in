# GEO_CH07_MASTER_PLAN — 'The Circle: Chords, Angles and Tangents' (RUN 135)

## Census (reconciled run 135)
`book.ts` ch.7 plannedLessons carry exactly EIGHT clean lines (no TOC-scan
leaks — checked against the survey vault; each line maps surveyed TOC topics):
1. Chords and Arcs: the First Circle Theorems (geo701)
2. Angles in a Circle: Centre, Circumference, Segment (geo702)
3. Tangents and the Alternate Segment Theorem (geo703)
4. Cyclic Quadrilaterals (geo704)
5. Power of a Point (geo705)
6. Ptolemy's Theorem (geo706)
7. Common Tangents and Centres of Similitude (geo707)
8. The Nine-Point Circle and Euler's Line (geo708)
No unit-review seat (the ch.5/ch.6 precedent). Ch.7 closes the book census to
chapters 1-7 complete, 8-12 planned. Lesson ids: `geo-chords-and-arcs-…`,
`geo-angles-in-a-circle-…`, `geo-tangents-and-the-alternate-segment-theorem`,
`geo-cyclic-quadrilaterals`, `geo-power-of-a-point`, `geo-ptolemy-s-theorem`,
`geo-common-tangents-and-centres-of-similitude`,
`geo-the-nine-point-circle-and-euler-s-line`.

## Reference ground (v9.2 amendment 9 — books AND internet, >=2 independent, >=1 real book)
- REAL BOOK (banked Drive): the M1 Trigonometry 'Properties of Triangles'
  chapter (DRIVE_TOC_SURVEY 5.17-5.34: circumcircle/circumcentre properties,
  incircle + length-of-tangent-from-vertices, orthocentre/pedal triangle,
  excentres, radii of inscribed/circumscribed circles of a regular polygon) —
  the triangle-centre + tangent-length registers for geo704/705/707/708;
  cross-reference M3 Coordinate Geometry '4. Circle' (4.1-4.50) for the
  coordinate re-read only (our book stays synthetic).
- REAL BOOK (official PDF): NCERT Grade 9 'Circles' (Ganita Manjari series,
  ncert.nic.in/textbook/pdf/iemh105.pdf — chord theorems, Theorem 9
  central = 2 x circumference, cyclic quadrilaterals) + the NCERT class IX
  exemplar CIRCLES unit (ncert.nic.in/pdf/publication/exemplarproblem/
  classIX/mathematics/ieep210.pdf — chord/distance drill items).
- INTERNET: alternate-segment statements (byjus.com/maths/alternate-segment-
  theorem + brilliant.org/wiki/alternate-segment-theorem-2), Ptolemy's theorem
  (artofproblemsolving.com/wiki Ptolemy + brilliant.org/wiki/ptolemys-theorem),
  power of a point (the intersecting-chords/secants/tangent products — AoPS
  Intro-to-Geometry ch.13 register).
- SIBLING GROUND: our own ch.6 (the angle census, the polygon limit ladder the
  geo603 F10 figure built — 'the circle is the limit the polygon ladder climbs
  toward'), ch.3 congruence, ch.5 rigid motions.
All URLs + ids logged in SOURCE_LOG.md under `geo-ncert9-circles-ground-135`,
`geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`.

## Verify-first
`scripts/pin_check_geo135.py` — 65/65 ALL GREEN before any prose (the pinned
witness systems per lesson: 701 the 3-4-5 chord/distance + 73.7397953°/
106.2602047° central angles + arc 2π; 702 the 110→55 + Thales + same/opposite
segment + hexagon 30°/square 45°; 703 the 3-4-5 tangent + kite + tangent-angle
engine + alternate segment 50°; 704 Brahmagupta 4√105 ≈ 40.9878031 + rectangle
R 2.5; 705 the 3·4 = 2·6 = 12 products + signed power −16/+144; 706 the golden
identity φ² = 1 + φ via the pentagon + rectangle 25 = 16 + 9 + the
sin-addition derivation; 707 the 4√6/2√21 tangent segments + 15/5 and
7.5/2.5 similitude divisions + the 4/3/2/1/0 census; 708 the A(0,0) B(6,0)
C(2,4) engine — H(2,2), O(3,1), G(8/3,4/3), Euler 1:2, N(2.5,1.5), radius
√10/2, all nine points at distance² 2.5 exactly).

## Seats (one agent per lesson, staged per amendment 5, 40-minute windows)
- geo701 — quiz [1,3,0,4,2], palette c71 sky, helpers geo71
- geo702 — quiz [4,1,3,0,2], palette c72 violet, helpers geo72
- geo703 — quiz [2,0,4,1,3], palette c73 rose, helpers geo73
- geo704 — quiz [0,2,1,3,4], palette c74 lime, helpers geo74
- geo705 — quiz [3,4,2,1,0], palette c75 fuchsia, helpers geo75
- geo706 — quiz [1,0,3,2,4], palette c76 cyan, helpers geo76
- geo707 — quiz [2,3,0,4,1], palette c77 orange, helpers geo77
- geo708 — quiz [4,2,1,0,3], palette c78 slate, helpers geo78
Wave plan: wave 1 = 701/702/703 (the NCERT-canon core), wave 2 = 704/705/706,
wave 3 = 707/708. Per-lesson contract as spec-geo601.md: ~10-11k words (floor
8000), >=9 body figures + >=3 solution figures (code-computed SVG, true to
scale, U+2212 minus, no TeX in SVG, >=3px label clearance nudge law), 15
exercises L1-L6 with full step solutions (>=3 solution figures), 5-MCQ quiz
with the pinned key, >=6 terms, formula block, prerequisites + sources wired.

## Assembly + gates
`scripts/assemble_run135.py` (the assemble_run131.py pattern): build
`src/data/library/books/mathematics/geometry/ch-07.ts` from the eight parts,
rebuild `scripts/verify-book5-ch07.ts` (per-lesson harness sections + the
CLOSED 8-of-8 Z census: ids/numbers/titles verbatim from plannedLessons,
floors >= 8000, quiz keys pairwise distinct, book census ch.1-7 complete),
swap `book.ts` (import chapter7, plannedLessons -> lessons [], STATUS refresh).
Gates: verifier ALL GREEN; pin_check_geo135.py 65/65; lane-scoped tsc 0 (the
full-repo tsc OOMs at the 4GB sandbox cap — run 135 honesty note); lib:pack +
check; E2E geo-7x grid (gen-geo134-e2e.py pattern, live-DOM calibrated); VLM
light+dark sweep (sweep_vlm_geo135.sh pattern). COMMIT IMMEDIATELY on ALL
GREEN (the run-132 law), then ledgers + PAT push.
