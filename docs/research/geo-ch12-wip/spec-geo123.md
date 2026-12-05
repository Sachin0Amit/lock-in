# SPEC geo123 — Geometry 12.3 "The Doorstep: Figures Acquire Addresses" (RUN 146, Task 12-c)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/geo-ch12-wip/part-geo123.ts`**
Export `export const lessonGeo123: Lesson`. **Write it in at least 4 STAGED SAVES** (create with
palette + helpers + opening, append each section with Edit) so partial work survives a death.

READ FIRST: this spec; `/home/z/my-project/docs/research/geo-ch11-wip/part-geo111.ts` (FORMAT
EXEMPLAR — shape only, never copy content); `/home/z/my-project/src/data/library/types.ts`;
`/home/z/my-project/docs/research/GEO_CH12_MASTER_PLAN.md` (reference ground incl. history).

## 1. IDENTITY (verbatim)

```ts
export const lessonGeo123: Lesson = {
  id: 'geo-the-doorstep-figures-acquire-addresses',
  number: '12.3',
  title: 'The Doorstep: Figures Acquire Addresses',
  concepts: ['coordinate address', 'the ordered pair', 'distance formula', 'midpoint formula', 'shoelace area', 'section formula', 'slope and perpendicularity', 'the circle equation', 'Descartes 1637', 'the locus handoff'],
  objectives: [ ...6 specific objectives... ],
  prerequisites: [
    'geo-pythagoras-proved-the-theorem-earned',
    'geo-the-midpoint-theorem-and-the-trapezium',
    'geo-areas-of-rectangles-parallelograms-and-triangles',
  ],
  sources: ['geo-ch12-master-plan'],
  blocks: [ ... ],
}
```

## 2. THE ENGINE — every pinned number MUST appear with exactly these values

The address machine: d((0,0),(3,4)) = 5; d((1,2),(4,6)) = 5; d((−2,3),(6,−1)) = √80 = 8.9442719;
d((0,0),(8,15)) = 17. Midpoints: ((−2,3),(6,−1)) → (2,1); ((0,0),(8,15)) → (4,7.5). Shoelace:
(1,2),(3,4),(5,6) → 0 (collinear); (1,2),(3,4),(5,7) → 1 (the near miss); rectangle
(0,0),(6,0),(6,4),(0,4) → 24. Section 1:2 of (0,0)→(6,9) → (2,3). Centroid of (0,0),(6,0),(0,9)
→ (2,3); AG = √13 = 3.6055513; GM = √13/2 = 1.8027756; AG/GM = 2 exactly (the 2:1 division).
Slope (1,2)→(4,6) = 4/3; perpendicular −3/4; product −1. Circle (x−3)² + (y+2)² = 25: (6,2) lies
on it (9+16=25), (7,1) lies on it (16+9=25), (0,0) is INSIDE at distance √13 = 3.6055513 < 5.
Quadrant census: (+,+), (−,+), (−,−), (+,−). Pythagorean witnesses: 3-4-5, 5-12-13, 8-15-17.

The HISTORY (pinned, from Britannica/Wikipedia/the jerrycards historical essay, all cited as
historical callouts — see the master plan): La Géométrie, Leiden, 1637, one of THREE essays
appended to the Discours de la méthode, ~115 pages; it turned a geometric condition into an
equation in two unknowns; the actual 1637 text has NO pair of perpendicular axes drawn across the
page, NO origin, NO ordered pair (x, y), NO negative coordinates, NO quadrants in the modern
picture — the modern Cartesian plane (named from Cartesius) is a later consolidation; Fermat's
independent priority: Ad locos planos et solidos written ~1636, circulated in manuscript,
published 1679 (a 43-year gap). THE HONEST SPINE: what Descartes actually had (one reference
line, distances measured along and perpendicular to it) vs what the century after him built.

## 3. STRUCTURE

Opening: the book's figures have been ADDRESS-LESS — every proof so far is a shape argument; now
every point gets a name anyone can compute with. The doorstep scene: 1637 Leiden, the appendix.
Then: (1) the address idea — a line needs one number, the plane needs a PAIR (why one number
cannot address a plane point — the vertical-line collision figure); the axes, the quadrants
census, signs; (2) the DISTANCE formula PROVED from this book's Pythagoras (Lesson 4.4 named) —
the three witnesses 5, 5, √80=8.9442719, 17 — plus the 8-15-17 triple as the "spot the triple"
craft; (3) the MIDPOINT formula tied to the midline theorem (Lesson 6.2 named) — witness (2,1);
(4) the SHOELACE area machine from the areas chapter (Lesson 9.1 named) — collinearity as area
zero: 0, the near-miss 1, the rectangle 24; (5) the SECTION formula + the centroid 2:1 division
(AG=√13, GM=√13/2, ratio exactly 2 — the section formula pricing the median); (6) SLOPE —
parallel = equal slopes, perpendicular = product −1 (witness 4/3 and −3/4) — the first
coordinate PROOF of a ch.2 fact; (7) the CIRCLE EQUATION — the address form of "all points at
distance r from the centre": (x−3)²+(y+2)²=25 with two on-circle witnesses and the inside
witness; (8) the history close: what Descartes actually wrote vs the modern plane, Fermat's
priority, and THE HANDOFF — Coordinate Geometry ch.1 'The Coordinate System and the Locus Idea'
(its first lesson 'Axes, Quadrants and the Address of a Point') owns the full machine
(transformation of axes, external section, the centres, polar, the locus); Trigonometry named as
the triangle's measuring instrument — the two doors out of this book. THE BOOK CLOSES — the
final callout is the completion of the 12-chapter arc (postulates to addresses).

## 4. FIGURES — ≥ 8 BODY SVG + ≥ 3 SOLUTION figures, `c123` amber-door palette, `geo123*`
helpers. REQUIRED: F1 the addressed plane (two axes, quadrant sign chips, 4-5 addressed points
incl. (−2,3) and (6,−1) with the distance √80 drawn as the hypotenuse of the dashed 8×4 right
triangle); F2 why one number fails (the vertical line hitting many points) vs the pair; F3 the
distance derivation grid ((1,2)→(4,6): the 3-4-5 staircase); F4 the midpoint machine ((−2,3),
(6,−1) → (2,1) with the dashed parallelogram); F5 the shoelace plate (the near-miss triangle
area 1 on grid); F6 the section+centroid machine ((0,0),(6,0),(0,9), G=(2,3), AG vs GM marked
2:1); F7 the slope pair (4/3 and −3/4 meeting at a right-angle mark); F8 the circle plate
((x−3)²+(y+2)²=25 with (6,2), (7,1) dotted-on and (0,0) inside at √13). Solution figures: ≥3
(e.g. a reflected point's address, a collinearity test, a circle-membership test). All numbering
≥ 10.5 units, no self-halo, no carets (Unicode ² or $...$), U+2212 minus, true-to-scale grids.

## 5. BLOCKS — heading, para, callout (insight/warn/definition/theorem/historical/exam — the
historical tone used for the 1637 story, exam tone for the spot-the-triple craft), terms (8-10),
equation (tags (12.8)-(12.10)), derivation (the distance formula; the circle equation),
example, figure, table (≥2: the quadrant census table; the distance witnesses table), list,
quiz, exercises, formula (5-6 cards: distance, midpoint, shoelace, section, slope-perpendicular,
circle). Cengage voice.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [0, 4, 3, 2, 1] (key 04321). Cover: the
address of a point in quadrant III; d((−2,3),(6,−1)) = √80; the centroid 2:1 fact; the
perpendicular slope of 4/3; the 1637 census (what La Géométrie did NOT contain).

## 7. EXERCISES — exactly 15: L1×2, L2×2, L3×3, L4×3, L5×3, L6×2. ORIGINAL: addresses and
quadrants; distances with triples; midpoint/backtracking; shoelace collinearity; section
ratios; slopes/parallelism; circle membership; a doorstep-flavour L6 (e.g. prove the coordinate
midpoint formula from congruent triangles, or the third-vertex address puzzle). `solution:
string[]` Cengage chains, `answer` strings, ≥3 with solution figures.

## 8. FORMAT LAWS
- Word floor: countLessonWords ≥ 8600 (aim 9,000-10,500). Verify with
  `bun run -e "import {lessonGeo123} from './docs/research/geo-ch12-wip/part-geo123'; import {countLessonWords} from './src/data/library/types'; console.log(countLessonWords(lessonGeo123))"`.
- Double-backslash TeX; superscript law; U+2212 minus; no placeholders; TypeScript-clean single
  import line exactly like part-geo111.ts.

Report back: file path, measured word count, figure count, engine values honored.
