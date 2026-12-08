# SPEC cg101 — Coordinate Geometry 1.1 "Axes, Quadrants and the Address of a Point" (RUN 148, Task 148-a)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts`**
Export `export const lessonCg101: Lesson` — a complete TS lesson file, TypeScript-clean, in the
LockIn Coordinate Geometry book voice (new book 6 of the maths shelf; the Geometry book's house
voice). **Write it in at least 4 STAGED SAVES** (create the file with palette + SVG helpers + the
opening sections, then append each later section with Edit) so partial work survives if you die
mid-task. Do NOT write any other file.

READ FIRST (repo paths, they exist):
- `/home/z/my-project/docs/research/CG_CH01_MASTER_PLAN.md` — the chapter master plan (identity, engine, figure plan).
- `/home/z/my-project/scripts/pin_check_cg148.py` — YOUR lesson's pinned numbers are the `cg101` section (105 checks ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/geo-ch12-wip/part-geo111.ts` — THE FORMAT EXEMPLAR (structure, SVG helper style, block usage, voice). Study its SHAPE; NEVER copy its content.
- `/home/z/my-project/src/data/library/types.ts` — the Lesson/Block types.

## 1. IDENTITY (verbatim — the verifier pins these EXACT strings)

```ts
export const lessonCg101: Lesson = {
  id: 'cg-axes-quadrants-and-the-address-of-a-point',
  number: '1.1',
  title: 'Axes, Quadrants and the Address of a Point',
  concepts: ['rectangular coordinate system', 'x-axis and y-axis', 'origin', 'ordered pair', 'abscissa and ordinate', 'quadrant signs', 'reflection in the axes'],
  objectives: [...6 objectives, one per major arc, verb-led, 25-45 words each...],
  prerequisites: ['geo-the-doorstep-figures-acquire-addresses', 'al-the-coordinate-plane-and-linear-graphs'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [...],
}
```

## 2. THE ENGINE — every pinned number in pin_check_cg148.py's `cg101` section MUST appear with exactly these values
Pinned: quadrant sign census; |x|/|y| axis distances (P(-3,5): 3 and 5; P(-5,-12): 5 and 12 with
origin distance 13); the three reflections of (-3,5): (-3,-5) x-axis, (3,5) y-axis, (5,-3) in y=x
(swap); translation (2,3) + 4 right + 2 down = (6,1); zero-address => axis point => no quadrant;
the ordered-pair one-to-one census; the 5-12-13 origin-distance witness.

## 3. STRUCTURE (Cengage house voice)
Opening: the doorstep handoff — Geometry 12.3 gave figures addresses; THIS book makes addresses
an instrument (one paragraph, cross-reference by lesson name, never re-teach). Then:
(i) the FOLD section (TOC_FOLD_LEDGER obligation, must be a NAMED subsection): "The Rectangular
(or Cartesian) Coordinate System" — the full formal ground: two fixed perpendicular lines X'OX /
Y'OY, origin O, abscissa/ordinate via the perpendicular drops, ordered pair one-to-one census,
rectangular vs oblique axes named honestly.
(ii) "Quadrants: the Sign Census" — the four quadrants counterclockwise I(+,+) II(-,+) III(-,-)
IV(+,-), the sign passport machine, zero => axis => no quadrant, distances from the axes |x|/|y|,
the origin-distance witness (-5,-12) -> 13.
(iii) "The Symmetries of the Frame" — reflections in x-axis (y flips), y-axis (x flips), y=x
(swap), with the (-3,5) witness trio; translation of a point (2,3) -> (6,1); the frame as the
first coordinate MACHINE.
(iv) "Reading and Plotting: the Address in Practice" — plotting discipline, the honest Descartes
history in ONE paragraph (La Geometrie 1637 one reference line, no axes pair/quadrants; Fermat
~1636 printed 1679; the picture is the century after) — the geo 12.3 ground, cross-referenced.
Close with the school register note (NCERT class 9's own chapter) and an exam callout.

## 4. FIGURES — >= 8 BODY SVG + >= 3 SOLUTION figures, ALL code-computed SVG (three-instrument law).
Palette `c101` (teal/ink-green family from the BOOK_FORMAT vivid table), helpers `cg101Txt`,
`cg101Line`, `cg101Dot`, `cg101Poly`, `cg101Rect`, `cg101Circ`, `cg101Arc`, `cg101Badge` in the
part-geo111.ts style (badge law: disc r>=17, digit >= 10.5, dark digit, colour in the RING).
REQUIRED: F1 the address machine (a point dropped perpendiculars to both axes, OM=x, MP=y);
F2 the quadrant wheel (four sign regions counterclockwise + one point each); F3 the axis census
(zero-address points on both axes, no quadrant); F4 the reflection trio of (-3,5) (three mirrors,
three images); F5 the translation slide (2,3)->(6,1) arrow; F6 the origin-distance 5-12-13
right triangle at (-5,-12); F7 the oblique-vs-rectangular comparison (why perpendicular wins);
F8 the plotting practice grid (five plotted addresses, the one-to-one census). Solution figures
on >= 3 of the 15 exercises. Every figure: viewBox 760 wide, aria-label, no text < 10.5,
true-to-scale, NO carets (Unicode superscripts / $...$ only), minus U+2212 in SVG text.

## 5. BLOCKS — heading, para, callout (definition/theorem/insight/warn/historical/exam tones),
terms (8-10), equation (KaTeX, tags (1.1)-(1.4) only), derivation, example (Illustration style,
steps arrays, Cengage chain), figure, table (>= 2: the quadrant sign table; the reflection
machine table), list (marker 'roman' for example runs), quiz, exercises, formula (5-6 cards).
Definitions open formally ("X is said to be ... if ...") + a symbolic Thus-line.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [4, 3, 0, 1, 0] (key 43010). Five questions
on: the quadrant of (-3,5) (II), the reflection of (a,b) in y=x (swap), the distance of (-5,-12)
from the origin (13), which address has no quadrant, the ordered-pair one-to-one idea.
`options: string[]` 4-5 each, `answer` = 0-based index, `explain` always present.

## 7. EXERCISES — exactly 15 questions: L1x2, L2x2, L3x3, L4x3, L5x3, L6x2. Every question
ORIGINAL, each `solution: string[]` (Cengage chain — short connective-led lines), `answer`
string, >= 3 carrying solution `figures`. Difficulty honest: L1 recall ... L6 olympiad-flavour.

## 8. FORMAT LAWS (binding)
- Word floor: countLessonWords >= 8600 REAL counted words (aim 9,000-11,000). Verify:
  `cd /home/z/my-project && bun run -e "import {lessonCg101} from './docs/research/cg-ch01-wip/part-cg101'; import {countLessonWords} from './src/data/library/types'; console.log(countLessonWords(lessonCg101))"`
- TeX in TS strings: DOUBLE backslashes. $...$ inline math. NO visible `^` outside $...$
  (Unicode superscripts). Minus in plain text = U+2212. No placeholders, no Markdown symbols
  in prose, no step numbers in solutions.
- TypeScript-clean: first line exactly `import type { Lesson } from '../../../src/data/library/types'`,
  palette/helpers BEFORE the export.
Report back: file path, measured word count, figure count, any engine value you could not honor
(there must be none).
