# GEO CH12 MASTER PLAN — "The Synthesis and the Doorstep" (book 5, GEOMETRY — the FINAL chapter)

**Status:** banked by MATHS RUN 146 (2026-12-05, the manual fire under the MANUAL-RUN LAW) — the
reference ground for the three lessons' `sources: ['geo-ch12-master-plan']` key. Every historical
claim below was verified against live web sources this run (SOURCE_LOG row `geo-ch12-master-plan`);
every number is pinned by `scripts/pin_check_geo146.py` (ALL GREEN before prose) and re-verified
against the shipped files by `scripts/verify-book5-ch12.ts`. STUDY-NEVER-REPRODUCE absolute: every
roster, witness, figure, exercise and quiz item is OUR OWN.

## Seat table (three seats, the whole-chapter cadence)

| seat | lesson | id | quiz key | prerequisites |
|------|--------|----|----------|---------------|
| 121 | 12.1 Competition Geometry: the Craft | geo-competition-geometry-the-craft | 31024 | geo-the-congruence-criteria-sas-asa-aas-sss-rhs, geo-the-similarity-criteria-aa-sas-sss, geo-pythagoras-proved-the-theorem-earned, geo-power-of-a-point |
| 122 | 12.2 The Book in One Page: the Theorem Map | geo-the-book-in-one-page-the-theorem-map | 24130 | geo-euclids-five-postulates-the-rules-of-the-game, geo-axioms-theorems-and-the-shape-of-a-proof, geo-equivalent-forms-of-the-parallel-postulate |
| 123 | 12.3 The Doorstep: Figures Acquire Addresses | geo-the-doorstep-figures-acquire-addresses | 04321 | geo-pythagoras-proved-the-theorem-earned, geo-the-midpoint-theorem-and-the-trapezium, geo-areas-of-rectangles-parallelograms-and-triangles |

Keys 31024/24130/04321 pairwise distinct AND disjoint from all 48 shipped geometry keys (asserted
in the engine). Equation tags 12.1–12.6 per lesson. Palettes c121 (violet-craft), c122 (teal-map),
c123 (amber-door) — hue-shifted per the BOOK_FORMAT vivid table.

## The reference ground (amendment 9: books AND internet, ≥2 independent sources, ≥1 real book)

**Seat 121 — Competition Geometry: the Craft.**
- Evan Chen, *Euclidean Geometry in Mathematical Olympiads* (MAA, 2016) — the real book: the
  auxiliary-line craft as a cornerstone (its ch. on constructing auxiliary lines/points), the
  standard-tool inventory (angle bisectors, midpoints, parallels, circumcircles), the "spot the
  structure" advice. STUDIED for structure + archetype level design only.
- Evan Chen's public advice page "Some Advice for Olympiad Geometry" (blog.evanchen.cc/geo-advice)
  — the craft vocabulary: identify the goal, list what you control, choose the auxiliary that
  creates the missing similar triangle or the missing cyclic quadrilateral.
- The library's own sibling chapters ARE the syllabus: ch.3 congruence + cevian theorems, ch.4
  similarity + Pythagoras, ch.7 the circle theorems incl. power of a point and Ptolemy, ch.8
  constructions, ch.9 areas. The seat is a synthesis in the house manner — worked problems at
  graded levels (L1..L6), every one OUR OWN, every witness engine-pinned.

**Seat 122 — The Book in One Page: the Theorem Map.**
- Euclid, *Elements* Book I (T. L. Heath edition; David E. Joyce's online edition at Clark
  University, aleph0.clarku.edu/~djoyce/elements) — the real book: 23 definitions + 5 postulates +
  5 common notions + 48 propositions; the dependency structure (props 47/48 the Pythagoras pair at
  the top of Book I's dependency graph); the concept-map study (Boxer & Clutter) as the map idea's
  precedent.
- The shipped book itself: the census is COMPUTED from the ch.1–11 exports by
  `scripts/census_geo146.ts` — 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259
  formula cards, 240 quiz items, 720 exercises, 126 prerequisite edges (56 within-chapter + 70
  cross-chapter), and the 11×11 chapter prerequisite matrix. The map figure is drawn from THIS
  matrix — a code-computed DAG, not a sketch.

**Seat 123 — The Doorstep: Figures Acquire Addresses.**
- René Descartes, *La Géométrie* (Leiden, 1637 — one of three essays appended to the *Discours de
  la méthode*) — the real book, via Britannica's "La Géométrie" entry, the Wikipedia article, and
  the jerrycards.com historical essay "Descartes, 1637: The Appendix That Gave Us x and y": the
  essay ran ~115 pages; it turned a geometric condition into an equation in two unknowns; the
  actual 1637 text has NO pair of perpendicular axes drawn across the page, no origin, no ordered
  pair (x, y), no negative coordinates, no quadrants in the modern picture — the modern Cartesian
  plane is a later consolidation. That honesty IS the lesson's historical spine.
- Pierre de Fermat's independent priority (*Ad locos planos et solidos*, written ~1636, circulated
  in manuscript, published 1679) — the standard history (Britannica/Wikipedia/diva-portal thesis).
- The address machine: every formula PROVED from the book's own tools — distance from Pythagoras
  (4.4), midpoint from the midline idea (6.2), collinearity/area from the shoelace (9.1 areas),
  the section formula, the centroid 2:1 division, slope and perpendicularity, the circle equation
  — with the handoff named: Coordinate Geometry ch.1 'The Coordinate System and the Locus Idea'
  (slug the-coordinate-system, its first planned lesson 'Axes, Quadrants and the Address of a
  Point') owns the full machine; Trigonometry named as the triangle's measuring instrument.

## The engines (verify-first — `scripts/pin_check_geo146.py` ALL GREEN before prose)

- **Engine 121 — the auxiliary-line census:** hypotenuse-midpoint (3-4-5 → 2.5; Apollonius median
  ½√(2a²+2b²−c²) = 2.5 the same witness), radius-to-tangent (OP=13, r=5 → PT=12; OP=25, r=7 → 24),
  power of a point (external 4·9=36 → tangent 6; internal 6·8=4·12=48; tangent²=5·20=100),
  angle-bisector theorem (8:12 → BD=4, DC=6 on BC=10), Ptolemy (6×8 rectangle → 100=10·10; square
  side 5 → 5√2), altitude to hypotenuse (5-12-13 → h=60/13, segments 25/13 and 144/13), trapezium
  midline ((6+14)/2=10), the ∠B=2∠C identity (∠C=30° witness: AC²=75=AB²+AB·BC), standard
  triangles (equilateral 10 → 5√3; square 7 → 7√2), Ceva (medians and bisectors), Menelaus signed
  (2/3·3/4·2=1), isosceles-trapezium perpendiculars (bases 14, 6, legs 5 → height 3).
- **Engine 122 — the theorem-map graph:** the census + matrix from the SHIPPED exports (above) +
  the Euclid Book I constants (23/5/5/48, props 47–48 the top of the dependency graph).
- **Engine 123 — the Descartes address machine:** distances (5, 5, √80≈8.9442719, 17), midpoints,
  shoelace (0, 1, 24 witnesses), section formula (1:2 → (2,3)), centroid 2:1 (AG=√13, GM=√13/2),
  slope 4/3 ⊥ −3/4, circle (x−3)²+(y+2)²=25 with two on-circle witnesses and the √13 inside-witness,
  the quadrant census, the 1637 historical facts.

## Figure plan (three-instrument law — all SVG, code-computed, design system)

Seat 121: ≥8 body figures (the craft census plates) + ≥3 solution figures. Seat 122: the
theorem-map DAG from the computed matrix (the flagship), the Euclid I chain, the per-chapter
census chart, the spine figure + ≥3 solution figures. Seat 123: the addressed plane, the distance
derivation grid, midpoint + section machines, the shoelace plate, the slope/perpendicular plate,
the circle equation plate + ≥3 solution figures. Amendment 15 superscript law and amendment 16
numbering-visibility law binding on every figure (no carets outside KaTeX, badges ≥10.5 with ring
colour, no self-halo text).
