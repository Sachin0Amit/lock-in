# COORDINATE GEOMETRY — CHAPTER 1 MASTER PLAN (RUN 148, maths lane)

The Coordinate System and the Locus Idea (slug `the-coordinate-system`), the FIRST
chapter of book 6 of the Mathematics shelf. Six planned lessons (book.ts
plannedLessons), whole-chapter swarm, one authoring agent per lesson. The chapter
closes COMPLETE in this single run (the 2026-11-24 cadence). No unit-review lesson
is planned for this chapter (the plan calls none) — six seats.

## Lesson map (ids, numbers, hosts)

| # | id | number | title | hosts (TOC_FOLD_LEDGER) |
|---|----|--------|-------|--------------------------|
| 1.1 | cg-axes-quadrants-and-the-address-of-a-point | 1.1 | Axes, Quadrants and the Address of a Point | fold m3-01 "Rectangular (or Cartesian) Coordinate System" — section mode (named subsection + worked example) |
| 1.2 | cg-distance-section-and-the-area-of-a-polygon | 1.2 | Distance, Section and the Area of a Polygon | folds m3-01 "Internal Division" + "External Division" — section mode each |
| 1.3 | cg-the-centres-of-a-triangle-in-coordinates | 1.3 | The Centres of a Triangle in Coordinates | folds m3-01 "Circumcentre" + "Incentre" — example-family mode (>= 2 worked examples of exactly each type) |
| 1.4 | cg-polar-coordinates | 1.4 | Polar Coordinates | fold m3-01 "Coordinate Conversion" — glossary mode (terms entry + used in prose) |
| 1.5 | cg-locus-and-its-equation | 1.5 | Locus and Its Equation | — |
| 1.6 | cg-cartesian-coordinates | 1.6 | Cartesian Coordinates | — (the shift-of-origin machine + slope + angle between two lines + the chapter synthesis) |

Prefix `cg-` (verified unused). Quiz keys pinned by the library census
(scripts/cg148_key_census2.ts over 269 books / 574 lessons / 331 distinct keys):

| lesson | quiz key | tuple |
|--------|----------|-------|
| 1.1 | 43010 | [4,3,0,1,0] |
| 1.2 | 40410 | [4,0,4,1,0] |
| 1.3 | 42112 | [4,2,1,1,2] |
| 1.4 | 23122 | [2,3,1,2,2] |
| 1.5 | 14123 | [1,4,1,2,3] |
| 1.6 | 13431 | [1,3,4,3,1] |

Pairwise distinct; all six verified FREE against the whole shipped library.

## Reference ground (v9.2 amendment 9 — books AND internet, logged in SOURCE_LOG)

1. **Cengage M3 'Coordinate Geometry', chapter 1 'Coordinate System' (the REAL BOOK)** —
   Drive id 1AuIAZzVJ_Sy5NR8y7_Y7DupzQaCHU9ME, 49-page scan downloaded to
   `temporary-references/m3-01/m3-01.pdf`, rendered pages vision-extracted in six
   batches (ex-1..ex-6) — formula inventory, derivation structures (section formula
   via similar triangles; area via trapezium decomposition; circumcentre/orthocentre/
   incentre/excentre derivations; rotation-of-axes), 41+ worked-example archetypes
   catalogued, exercise-archetype census (59 single-correct / 4 multiple / 2
   comprehension passages / 4 matrix-match / 12 numerical). SOURCE_LOG row
   `cg-ch01-cengage-m3-01`. STUDY-NEVER-REPRODUCE absolute: structures and concepts
   inform; every roster, witness, figure, exercise and quiz item is OUR OWN.
2. **The library's own shipped siblings (in-repo books)** — Geometry ch.12.3
   `geo-the-doorstep-figures-acquire-addresses` (the Descartes address machine this
   chapter inherits: distance 5/5/sqrt(80)/17, midpoint, shoelace 0/1/24, section
   (2,3), centroid 2:1 with AG=sqrt(13), slope 4/3 vs -3/4, circle (x-3)^2+(y+2)^2=25);
   Elementary Algebra ch.10 (`al-the-coordinate-plane-and-linear-graphs`,
   `al-slope-the-steepness-theorem`, `al-the-parabola-quadratic-graphs-and-vertices`).
   Cross-reference, never duplicate: geometry 12.3 PROVED the address machine; this
   chapter OWNS it as an instrument.
3. **Internet (official + encyclopedic)** — NCERT class 9 (iemh101 'Orienting
   Yourself: The Use of Coordinates' — Cartesian plane, quadrants, abscissa/ordinate;
   the school register), NCERT class 10 ch.7 (jemh107 — distance formula, section
   formula internal, area of triangle), MathCentre mc-ty-polar-2009-1 (polar
   conversion), OpenStax Calculus Volume 2 section 7.3 (pole, polar axis, conversion),
   Wikipedia 'Polar coordinate system' (the historical register: Newton's Method of
   Fluxions c.1671, Jakob Bernoulli 1691, Cavalieri, Gregory; Gregorio Fontana's
   'polar' naming — all re-checked 2026-12-09). SOURCE_LOG row `cg-ch01-web-ground`.
4. **Descartes honesty (carried from geo 12.3, ONE paragraph, not re-taught)** —
   La Geometrie (Leiden 1637, one of three Discours essays) had ONE reference line,
   no axes pair, no quadrants; the perpendicular-axes picture is the century after.
   Fermat's ~1636 manuscript printed 1679.

## Pinned engine (verify-first, scripts/pin_check_cg148.py — 105/105 GREEN pre-prose)

EVERY number below is machine-pinned pre-prose; the verifier re-checks each against
the shipped chapter. The full check list IS `scripts/pin_check_cg148.py` — read it.
Highlights per lesson:

- **cg101**: quadrant signs; |x|/|y| axis distances on (-3,5) and (-5,-12) (the
  5-12-13 origin distance); reflections of (-3,5) in x-axis/y-axis/y=x; translation
  (2,3)→(6,1); zero-address => axis point => no quadrant; ordered pairs distinct.
- **cg102**: distances 5/5/sqrt(80)=8.9442719/17; isosceles (6,5,5) at (0,0),(6,0),(3,4);
  right 5-12-13 at (2,2),(7,2),(2,14); sides 2,3,4 with C=(-0.25, 2.9895652);
  equilateral impossibility (area 6.9282032 irrational); midpoint/trisection;
  internal 1:2 of (0,0)->(6,9) = (2,3) with AP=sqrt(13), PB=2sqrt(13);
  external 1:2 = (-6,-9); lambda-form (3, 4.6666667); line-cut ratio 1:3;
  parallelogram midpoints (5,4) with diagonals 8.9442719 vs 5.6568542 (not rectangle);
  rectangle diagonals 7.2111026; shoelace 1 / 27 / 24 / 14.5 / 0; isosceles area 12;
  Apollonius 28 = 2(10+4); reflection min 7.2111026 / max 6.3245553; parameter-free
  area 4 (t=1 and t=5); collinearity parameter k=9.
- **cg103**: centroid (2,3) with AG=sqrt(13)=3.6055513, GM=sqrt(13)/2=1.8027756;
  six equal areas 4.5; circumcentre (3.5,3.5) R^2=12.5 R=3.5355339; right-triangle
  circumcentre (2.5,6) R=6.5; orthocentre of (0,0),(8,0),(2,6) = (2,2) with the
  slope checks; right-angle orthocentre at the vertex; incentre of (0,0),(6,0),(0,9)
  = (2.0916731, 2.0916731) = inradius; 3-4-5 incentre (1,1) r=1; excentre (6,6) r1=6
  with the 3x+4y-12=0 distance check; Euler line H(2,2), G(3.3333333,2), O(4,2),
  HG=4/3, GO=2/3 ratio 2:1, G=(H+2O)/3; circumcentre-at-origin orthocentre identity
  H=(4,7) on (3,4),(-4,3),(5,0) with altitude verification; medial centroid (2,3);
  right-at-A circumcentre (4,8) R=sqrt(45)=6.7082039.
- **cg104**: polar->cartesian (5, 53.1301024deg)->(3,4); (sqrt(2),135deg)->(-1,1);
  (4,210deg)->(-3.4641016,-2); cartesian->polar (3,4)->(5, 53.1301024deg);
  (-1,1)->(sqrt(2),135deg); (-2,-2sqrt(3))->(4,240deg); (1,-1)->(sqrt(2),315deg);
  non-uniqueness (5,53.13)=(5,413.13)=(-5,233.13); negative r (-3,53.13)=the point
  (-1.8,-2.4)=(3,233.13); polar distance 5 and sqrt(19)=4.3588989; equation
  conversions x^2+y^2=25->r=5, y=x->theta=45deg, x=4->r cos(theta)=4,
  x^2+y^2=4x->r=4cos(theta); r=2a cos(theta) circle centre (a,0) witness (3,5.1961524).
- **cg105**: perpendicular bisector x=3; 2x+y=9 witness (3,3) with PA=PB=sqrt(5)=2.2360680;
  point/axis parabola teaser x^2-8y+16=0; PA^2-PB^2=-24 -> x=1; PA=3 circle x^2+y^2=9;
  Thales x^2+y^2=9; elimination (cos,sin)->circle; (a cos,b sin)->ellipse with the
  t=0.7 witness; (2cos+1, 2sin-3)->circle; (t^2+1, 2t)->y^2=4(x-1) witness t=2 (5,4);
  (t-1/t, t+1/t)->y^2-x^2=4 witness t=2 (1.5,2.5); section-with-parameter -> x^2+y^2=16
  (x=4cos(1)=2.1612092); centroid locus (3x-3)^2+(3y-1)^2=8; locus classification
  circle/segment/no-point witnesses.
- **cg106**: shift of origin (2,3): (7,10)->(5,7); circle x^2+y^2-4x-6y-3=0 -> X^2+Y^2=16
  (constants 4+9-8-18-3=-16), centre (2,3) r^2=16; distance/slope/shoelace all survive
  the shift (5.6568542 / 1 / 6); completing-the-square = shift in disguise:
  y=x^2+4x+5 -> Y=X^2 vertex (-2,1); slope 4/3 inclination 53.1301024deg; (-3,-3)
  direction slope 1 inclination 45deg; vertical undefined; 2x+3y=6 -> m=-2/3,
  intercepts (3,0),(0,2); perpendicular 1+m1m2=0 on 4/3 and -3/4; angle 36.8698976deg
  on m=1/2, m=2; collinearity slopes 2 and 2 on (2,3),(1,1),(-1,-3); rotation 30deg
  preview X=x cos30+y sin30 with (1,0)->(0.8660254,-0.5000000).

## Figure plan (three-instrument law: ALL code-computed SVG, vivid palette)

>= 8 body figures + >= 3 solution figures per lesson, viewBox 760 wide, aria-label,
no text < 10.5 units, NO carets (Unicode superscripts or $...$), minus U+2212 in
SVG text, true-to-scale geometry recomputed from the engine numbers, dark-safe hexes
from the BOOK_FORMAT vivid table (per-lesson hue families: cg101 teal/ink-green
address ground; cg102 amber/orange metric; cg103 green/teal centres; cg104 orange/teal
polar wheels; cg105 violet/teal locus curves; cg106 red/amber shift+slope). Every
figure caption teaches and is referenced by the prose; solution figures carry accurate
captions and are referenced by their solution text. NO raster needed this chapter
(exceptions: cg101 MAY use ONE AI-generated text-free raster of a real-world map/grid
scene if it helps — labels live beside it; else skip).

## Structure per lesson (Cengage house voice)

Opening prose (the lesson's place in the chapter arc) -> 2-4 heading sections ->
definitions (callout definition + formal prose + Thus-line) -> derivations (every
non-trivial formula PROVED: distance, section, shoelace, centres, polar conversion,
locus method, shift machine) -> Illustrations (example blocks, Cengage solution
chain, engine numbers) -> properties lists -> tables (>= 2) -> terms (8-10) ->
formula cards (5-6) -> quiz (5 items, pinned key) -> exercises (15: L1x2 L2x2 L3x3
L4x3 L5x3 L6x2, all ORIGINAL, Cengage solution chain, >= 3 with solution figures).
Word floor: >= 8,600 REAL counted words per lesson (aim 9,000-11,000).

## Integration + gates (the orchestrator's battery)

assemble_run148.py -> ch-01.ts (six lessons inlined) + book.ts swap (chapter1 import,
ch.1 status complete, plannedLessons [], book status in-progress) -> verify-book6-ch01.ts
(verify-book5-ch12.ts pattern) -> lint -> touched-surface tsc (full-repo OOMs on this
4 GB box) -> lib:pack + lib:check -> dev server routes 200 -> e2e per lesson (gen_cg148_e2e.py
on the gen_geo147_e2e.py pattern; quiz 5/5 on pinned keys, KaTeX 0 raw dollars, figures
rendered, no overflow at 390/1280, console 0) -> DOM overlap detector (amendment-16
flags) -> VLM light+dark sweep per lesson (audit_vlm_cg148.sh pattern) -> ledgers
(WORKLOG, PROGRESS, RESUME_POINTER, SOURCE_LOG, DETAILED_LOG, WORK_INVENTORY) ->
COMMIT + PAT push + ls-remote verify.
