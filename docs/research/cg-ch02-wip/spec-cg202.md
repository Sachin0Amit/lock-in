# SPEC cg202 — Coordinate Geometry 2.2 "Angles, Distances and Concurrency" (RUN 150, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch02-wip/part-cg202.ts`**
Export `export const lessonCg202: Lesson` — a complete TS lesson file, TypeScript-clean, in the
LockIn Coordinate Geometry book voice. **Write it in at least 4 STAGED SAVES** (create the file
with palette + SVG helpers + the opening sections, then append each later section with Edit) so
partial work survives if you die mid-task. Do NOT write any other file.

READ FIRST (repo paths, they exist):
- `/home/z/my-project/docs/research/CG_CH02_MASTER_PLAN.md` — the chapter master plan (spine world, keys, figure plan).
- `/home/z/my-project/scripts/pins_cg2.py` — YOUR lesson's pinned numbers are the `cg202` section (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — THE FORMAT EXEMPLAR (structure, SVG helper style, block usage, voice). Study its SHAPE; NEVER copy its content.
- `/home/z/my-project/src/data/library/types.ts` — the Lesson/Block types.

## 1. IDENTITY (verbatim — the verifier pins these EXACT strings)

```ts
export const lessonCg202: Lesson = {
  id: 'cg-angles-distances-and-concurrency',
  number: '2.2',
  title: 'Angles, Distances and Concurrency',
  concepts: ['angle between two lines', 'distance of a point from a line', 'distance between parallel lines', 'foot of the perpendicular', 'image of a point in a line', 'sides of a line', 'concurrency of three lines'],
  objectives: [...6 objectives, one per major arc, verb-led, 25-45 words each...],
  prerequisites: ['cg-line-slope-and-the-forms-of-its-equation', 'cg-distance-section-and-the-area-of-a-polygon'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [...],
}
```

## 2. THE ENGINE — every pinned number in pins_cg2.py's `cg202` section MUST appear with exactly these values
Angle between lines: tan θ = |(m₁−m₂)/(1+m₁m₂)|; m₁=2, m₂=−3 → tan θ = 1 → **θ = 45°**;
perpendicularity m₁m₂ = −1 (4/3 × −3/4). Distance of a point from a line (the area
double-computation derivation): d = |ax₁+by₁+c|/√(a²+b²); witnesses **d((1,2), 3x+4y−12=0) =
1/5 = 0.2000000**, **d((3,4), 3x−4y−8=0) = 3**, d(origin, L) = 12/5 = 2.4000000. Parallel
distance: **|c′−c|/√(a²+b²) = 9/5 = 1.8000000** (3x+4y=12 vs 3x+4y=3). Foot of the perpendicular
from (1,2) to L: λ = −(ax₁+by₁+c)/(a²+b²) = 1/25 → foot **(28/25, 54/25) = (1.1200, 2.1600)**
(on L, verified). Image of the point: 2λ → **(31/25, 58/25) = (1.2400, 2.3200)**; midpoint of P
and image = the foot. Sides: L(3,4) = −15 and L(2,−6) = 22 for 3x−4y−8=0 → **opposite sides**;
(1,2),(2,3) both positive for x+y−2=0 → same side. Strips: |ax+by+c| < d between the two
parallels. Concurrency: the three lines 2x+3y−6=0, x−y+1=0, 3x+2y−5=0 meet at
**I = (3/5, 8/5) = (0.6, 1.6)** (determinant zero condition). Amplitude bound:
3cos θ + 4sin θ ∈ [−5, 5] (min/max distance from a unit-circle point to L: min 1, max 3 —
compute: |0 − 12/5 ± 5|/5 → the distance of (cos t, sin t) from L is |3cos t + 4sin t − 12|/5
which ranges over [7/5, 17/5] = [1.4, 3.4]; present THIS bound).

## 3. STRUCTURE (Cengage house voice)
Opening: one paragraph from 2.1's forms to the QUESTIONS you can now ask a line (how steep is the
meeting, how far is a point, do three lines share one point). Then:
(i) "The Angle Between Two Lines" — the tan formula derived from tan(A−B), the perpendicular and
parallel corollaries, the obtuse/acute honesty (the formula returns the acute angle).
(ii) "The Distance of a Point from a Line" — the formal definition + the area-derivation (two
expressions for the same triangle's area, both computed, solve for d); the three witnesses.
(iii) "Distance Between Parallel Lines" — the c′−c machine with the 9/5 witness.
(iv) "The Foot of the Perpendicular and the Image" — the λ-machinery derived (slope product −1
then substitution), foot (1.12, 2.16), image (1.24, 2.32), the mirror symmetry reading.
(v) "Which Side? The Sign Census" — L(x,y) sign tests, same/opposite sides, the division of the
plane, strips |ax+by+c| < d; the (3,4)/(2,−6) witness; the b>0 above/below convention.
(vi) "Concurrency of Three Lines" — the determinant condition derived (solve two, substitute in
the third), the (3/5, 8/5) witness with 3x+2y−5=0; the linear-combination form named honestly.
Close with the exam callout and the min/max-distance amplitude reading.

## 4. FIGURES — >= 8 BODY SVG + >= 3 SOLUTION figures, ALL code-computed SVG (three-instrument law).
Helpers prefixed `cg202`. Badge law: disc r>=17, digit >= 10.5, dark digit, colour in the RING.
REQUIRED: F1 the angle fan (two lines meeting, θ arc, the 45° witness); F2 the distance drop
(P(1,2), foot M, the right triangle, the two-area decomposition); F3 the parallel strip
(3x+4y=12 vs 3x+4y=3, the 9/5 gap); F4 the foot+image construction (P, M, Q symmetric about L);
F5 the side-sign map (the two half-planes with L(3,4)=−15 / L(2,−6)=+22 badges); F6 the strip
region |ax+by+c| < d; F7 the concurrency map (three lines meeting at (0.6, 1.6), the determinant
bracket); F8 the min/max distance wheel (the unit circle around the origin against L, the
7/5–17/5 band). Solution figures on >= 3 of the 15 exercises. Every figure: viewBox 760 wide,
aria-label, no text < 10.5, true-to-scale, NO carets, minus U+2212 in SVG text.

## 5. BLOCKS — heading, para, callout (definition/theorem/insight/warn/exam tones), terms (>= 8),
equation (KaTeX, tags (2.7)-(2.12)), derivation, example (Illustration style, steps arrays —
8-10 Illustrations, all ORIGINAL: e.g. the 45° pair with OUR OWN slopes; the foot+image on a
line of OUR OWN coefficients; the same/opposite-side census on OUR OWN lines; the strip sketch;
the concurrency check on OUR OWN trio; the min/max amplitude bound), figure, table (>= 2: the
sign-census table; the distance-family table), list (marker 'roman'), quiz, exercises,
formula (5-6 cards). Definitions formal + symbolic Thus-lines.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [4, 2, 3, 1, 0] (key 42310). Five questions
on: the angle (45°), the distance d((1,2), L) = 1/5, the foot (28/25, 54/25), the image
machinery (the factor 2λ), the opposite-side test (−15 vs +22). `options: string[]` 4-5 each,
`answer` = 0-based index, `explain` always present.

## 7. EXERCISES — exactly 15 questions: L1x2, L2x2, L3x3, L4x3, L5x3, L6x2. Every question
ORIGINAL, each `solution: string[]`, `answer` string, >= 3 carrying solution `figures`.
Difficulty honest: L1 recall ... L6 olympiad-flavour. Every number correct — re-verify before
writing.

## 8. FORMAT LAWS (binding)
- Word floor: countLessonWords >= 8600 REAL counted words (aim 9,000-11,000). Verify:
  `cd /home/z/my-project && bun run -e "import {lessonCg202} from './docs/research/cg-ch02-wip/part-cg202'; import {countLessonWords} from '/home/z/my-project/src/data/library/types'; console.log(countLessonWords(lessonCg202))"`
- TeX in TS strings: DOUBLE backslashes. $...$ inline math. NO visible `^` outside $...$
  (Unicode superscripts). Minus in plain text = U+2212. No placeholders, no Markdown symbols
  in prose, no step numbers in solutions. Real Unicode in RichText; entities only inside SVG.
- SVG colors: ONLY the DLD slate palette — ink #1e293b, mid-ink #334155, secondary #64748b,
  light #94a3b8, panel #e2e8f0, structure #2563eb, emerald #059669, accent #7c3aed,
  amber #d97706, warning #dc2626, white #ffffff (only inside filled bars / paint-order halo).
- TypeScript-clean: first line exactly `import type { Lesson } from '../../../src/data/library/types'`,
  palette/helpers BEFORE the export. Helper/constant names prefixed cg202.
Report back: file path, measured word count, figure count, any engine value you could not honor
(there must be none).
