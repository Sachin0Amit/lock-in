# SPEC geo121 — Geometry 12.1 "Competition Geometry: the Craft" (RUN 146, Task 12-a)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/geo-ch12-wip/part-geo121.ts`**
Export `export const lessonGeo121: Lesson` — a complete TS lesson file, TypeScript-clean, in the
LockIn Geometry book voice. **Write it in at least 4 STAGED SAVES** (create the file with palette +
SVG helpers + the opening sections, then append each later section with Edit) so partial work
survives if you die mid-task. Do NOT write any other file.

READ FIRST (repo paths, they exist):
- `/home/z/my-project/docs/research/geo-ch12-wip/spec-geo121.md` (this spec)
- `/home/z/my-project/docs/research/geo-ch11-wip/part-geo111.ts` — THE FORMAT EXEMPLAR (structure,
  SVG helper style, block usage, voice). Study its SHAPE; NEVER copy its content.
- `/home/z/my-project/src/data/library/types.ts` — the Lesson/Block types.

## 1. IDENTITY (verbatim — the verifier pins these EXACT strings)

```ts
export const lessonGeo121: Lesson = {
  id: 'geo-competition-geometry-the-craft',
  number: '12.1',
  title: 'Competition Geometry: the Craft',
  concepts: ['auxiliary line', 'the diagram census', 'power of a point', 'similar triangles by construction', 'the circumcircle move', 'angle chasing', 'graded problem craft'],
  objectives: [ ...6 objectives, one per major arc, specific, verb-led, 25-45 words each... ],
  prerequisites: [
    'geo-the-congruence-criteria-sas-asa-aas-sss-rhs',
    'geo-the-similarity-criteria-aa-sas-sss',
    'geo-pythagoras-proved-the-theorem-earned',
    'geo-power-of-a-point',
  ],
  sources: ['geo-ch12-master-plan'],
  blocks: [ ... ],
}
```

## 2. THE ENGINE — every pinned number below MUST appear in your lesson with exactly these values
(pin_check_geo146.py ran ALL GREEN on them; the verifier will re-check)

- Hypotenuse-midline move: 3-4-5 right triangle → midpoint of the hypotenuse sits 2.5 from ALL
  three vertices; 6-8-10 → 5; Apollonius median form ½√(2a²+2b²−c²) = 2.5000000 on 3-4-5.
- Radius-to-tangent move: external point at OP=13, radius 5 → tangent length PT=12 (5-12-13);
  OP=25, r=7 → 24 (7-24-25).
- Power of a point: external secants 4·9 = 36 → tangent 6; intersecting chords 6·8 = 48 = 4·12;
  tangent-squared 5·20 = 100 → 10.
- Angle-bisector theorem move: AB=8, AC=12, BC=10 → BD=4, DC=6.
- Ptolemy move: 6×8 rectangle → 6·6+8·8 = 100 = 10·10; square side 5 → diagonal 5√2 = 7.0710678.
- Altitude-to-hypotenuse move (5-12-13): h = 60/13 = 4.6153846, segments 25/13 = 1.9230769 and
  144/13 = 11.0769231 (they sum to 13; h² = (25/13)(144/13)).
- Trapezium midline move: (6+14)/2 = 10.
- The ∠B = 2∠C flagship (the angle-doubling auxiliary): witness ∠C=30°, ∠B=60°, ∠A=90°, BC=10 →
  AB=5, AC=5√3 = 8.6602540, and the identity AC² = 75 = AB² + AB·BC = 25+50.
- Standard triangles: equilateral side 10 → height 5√3 = 8.6602540; square side 7 → diagonal
  7√2 = 9.8994949; the 1 : √3 : 2 census.
- Ceva move: medians 1·1·1 = 1; bisectors telescope to 1. Menelaus signed witness:
  (2/3)·(3/4)·2 = 1 with one point on an extension.
- Isosceles-trapezium perpendiculars: bases 14 and 6, legs 5 → projections 4, height 3 (3-4-5).

## 3. STRUCTURE (Cengage house voice — ALL-CAPS-feel green heads are platform-styled; you write plain strong headings)

Opening: the competition problem as a DIFFERENT genre — same theorems, new craft: the move you
ADD to the diagram (the auxiliary line/point/circle) is the whole game. Name the craft explicitly
(grounded in Evan Chen's EGMO advice vocabulary: read the goal, inventory what you control, choose
the auxiliary that creates the missing similar triangle or the missing cyclic quadrilateral).
Then EIGHT craft stations, each = one auxiliary move, each with: (i) the move stated as a rule of
craft, (ii) WHY it works (proved from this book's ch.3/4/7 tools — cite lesson names like
"(Lesson 4.4)"), (iii) a worked Illustration with engine numbers, (iv) an SVG figure true to
scale. Stations: 1 the midpoint of the hypotenuse (+Apollonius tie), 2 the radius to the tangent
point, 3 power of a point (external + internal + tangent-squared), 4 the angle bisector (ratios),
5 the parallel line through a vertex (similar triangles / midline; trapezium midline), 6 the
altitude to the hypotenuse (the similar-right-triangle machine), 7 the circumcircle / cyclic move
(Ptolemy + the rectangle witness), 8 the angle-doubling flagship (∠B = 2∠C → AC² = AB²+AB·BC,
proved AND witnessed). Close with the DIAGRAM CENSUS (how to read a competition figure: mark
equal angles, equal sides, cyclic quadrilaterals, the radius you did not draw) + the graded-craft
callout (how L1..L6 exam levels use these moves — honest labels, exam-style not reproduced).

## 4. FIGURES — ≥ 8 BODY SVG figures + ≥ 3 SOLUTION figures (three-instrument law: ALL SVG,
code-computed, precise). Use a `c121` palette + `f121` font + `geo121*` helper functions in the
part-geo111.ts style (geo121Txt/Line/Dot/Poly/Rect/Circ/Arc etc.). REQUIRED figures (names +
roles): F1 the craft ladder (the eight moves as a numbered visual index — badge law: circled
numbers ≥ 10.5 units, dark digit on light disc, colour in the RING); F2 hypotenuse midpoint
(3-4-5 with the three 2.5 radii); F3 radius-to-tangent (5-12-13 right angle marked); F4 power of
a point (external 4/9 → 6 and the internal 6·8=4·12 chords); F5 the bisector ratio (8/12 → 4/6);
F6 the altitude machine (5-12-13 with h=60/13, both segments); F7 the angle-doubling flagship
(the 30-60-90 witness, the constructed doubled-angle point); F8 Ptolemy's rectangle (6,8,10,10).
Solution figures: at least 3 of the 15 exercises carry `figures: [{caption, svg}]` — e.g. the
Menelaus line, the isosceles-trapezium perpendiculars, a Ceva concurrence. EVERY figure: viewBox
760 wide, aria-label, no text smaller than 10.5, NO carets (superscripts as Unicode ², ³ or
$...$), no self-halo text (near-white fill + near-white stroke on one text = forbidden), true-to-
scale geometry recomputed from the engine numbers above.

## 5. BLOCKS — use exactly these kinds: heading, para, callout (tones: insight/warn/definition/
theorem/historical/exam), terms (8-10 items), equation (KaTeX, tags (12.1)-(12.4) only),
derivation, example (Illustration style, steps arrays), figure, table (≥2 — e.g. the move→tool→
witness table, the standard-triangles table), list, quiz, exercises, formula (5-6 cards: distance
not needed here — cards like the power-of-a-point pair, Apollonius, Ptolemy, the ∠B=2∠C identity,
the altitude machine). Prose voice: Cengage-style — definitions in prose + Thus-lines, (i)(ii)(iii)
example runs, exam callouts honest.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [3, 1, 0, 2, 4] (the key 31024). Five
questions on: what the auxiliary line IS (concept), the midpoint-of-hypotenuse value (2.5), the
power-of-a-point computation (4·9=36→6), which move proves ∠B=2∠C, the Ptolemy rectangle check.
`options: string[]` with 4-5 options each, `answer` = 0-based index, `explain` always present.

## 7. EXERCISES — exactly 15 questions in sets: L1×2, L2×2, L3×3, L4×3, L5×3, L6×2. Every
question ORIGINAL (ours), each `solution: string[]` (the Cengage worked chain — short lines led
by connectives Split/Take/Now,/So,/Hence/∴), `answer` string. At least 3 carry solution figures.
Difficulty honest: L1 recall, L2 direct, L3 one-move, L4 two-move, L5 exam-competitive, L6
olympiiad-flavour.

## 8. FORMAT LAWS (binding)
- Word floor: countLessonWords ≥ 8600 REAL counted words (aim 9,500-11,000; the raw file will be
  ~110-150KB). Verify with: `cd /home/z/my-project && bun run -e "import {lessonGeo121} from './docs/research/geo-ch12-wip/part-geo121'; import {countLessonWords} from './src/data/library/types'; console.log(countLessonWords(lessonGeo121))"` (adjust import path if needed).
- TeX inside TS strings: DOUBLE backslashes (`\\frac`, `\\triangle`, `\\cdot`). $...$ inline math.
- Superscript law: NO visible `^` ANYWHERE outside $...$ KaTeX — write 2ⁿ, x², 5√3 as text or in
  KaTeX. Minus sign in plain text = U+2212 (−), never hyphen, inside SVG text use − too.
- No placeholders (XXX, TODO, 待补充), no Markdown symbols in prose, no step numbers in solutions.
- TypeScript-clean: the file must import only `import type { Lesson } from '../../../src/data/library/types'`
  (first line, exactly like part-geo111.ts) and define the palette/helpers BEFORE the export.

Report back: the file path, the word count you measured, figure count, and any engine value you
could not honor (there must be none).
