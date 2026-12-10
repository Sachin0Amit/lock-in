# SPEC cg201 — Coordinate Geometry 2.1 "Slope and the Forms of a Line’s Equation" (RUN 150, seat A)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch02-wip/part-cg201.ts`**
Export `export const lessonCg201: Lesson` — a complete TS lesson file, TypeScript-clean, in the
LockIn Coordinate Geometry book voice. **Write it in at least 4 STAGED SAVES** (create the file
with palette + SVG helpers + the opening sections, then append each later section with Edit) so
partial work survives if you die mid-task. Do NOT write any other file.

READ FIRST (repo paths, they exist):
- `/home/z/my-project/docs/research/CG_CH02_MASTER_PLAN.md` — the chapter master plan (spine world, keys, figure plan).
- `/home/z/my-project/scripts/pins_cg2.py` — YOUR lesson's pinned numbers are the `cg201` section (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — THE FORMAT EXEMPLAR (structure, SVG helper style, block usage, voice). Study its SHAPE; NEVER copy its content.
- `/home/z/my-project/src/data/library/types.ts` — the Lesson/Block types.

## 1. IDENTITY (verbatim — the verifier pins these EXACT strings)

```ts
export const lessonCg201: Lesson = {
  id: 'cg-line-slope-and-the-forms-of-its-equation',
  number: '2.1',
  title: 'Slope and the Forms of a Line’s Equation',   // U+2019 apostrophe, verbatim
  concepts: ['slope of a line', 'point-slope form', 'two-point form', 'intercept form', 'slope-intercept form', 'normal form', 'symmetric and parametric forms'],
  objectives: [...6 objectives, one per major arc, verb-led, 25-45 words each...],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'cg-cartesian-coordinates', 'al-slope-the-steepness-theorem'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [...],
}
```

## 2. THE ENGINE — every pinned number in pins_cg2.py's `cg201` section MUST appear with exactly these values
Slope witnesses: (1,2)->(4,6) is 4/3; (−2,3)->(4,−1) is −2/3. Point-slope: through (1,2) slope 4/3
→ y − 2 = (4/3)(x − 1) → **4x − 3y + 2 = 0**. Intercept form: a=6, b=4 → x/6 + y/4 = 1 →
**2x + 3y − 12 = 0**, axis cuts (6,0), (0,4); slope-intercept reading y = −(2/3)x + 4.
Normal form of the spine line L: 3x + 4y − 12 = 0 → cos α = 3/5, sin α = 4/5, **p = 12/5 =
2.4000000** (the √(3²+4²)=5 3-4-5 triangle). 2x+3y=12 normal: **p = 3.3282012**, cos α = 0.5547002,
sin α = 0.8320503. Symmetric/parametric: from (2,3), θ=60°, r=5 → **(4.5, 7.3301270)** and the
opposite point **(−0.5, −1.3301270)**. Parallel family 3x+4y+k=0; perpendicular through (1,2):
**4x − 3y + 2 = 0**; slope of L = −3/4, product with 4/3 = −1. Collinearity witness: (7,10) on the
4/3 line. FOLD (chapter-umbrella): the lesson OPENS the Straight Lines arc and the chapter
summary names it — one opening paragraph hands off from ch.1's addresses to the line equation.

## 3. STRUCTURE (Cengage house voice)
Opening: the handoff — ch.1 gave figures addresses and machines (the shift-of-origin machine,
slope, angle between two lines in 1.6); THIS chapter makes the LINE itself the object: one
paragraph, cross-reference by lesson name, never re-teach. Then:
(i) "Slope: the Direction Census" — slope from two points (the two witnesses), the vertical-line
honesty (slope undefined, tan 90°), parallel⇒equal slopes, perpendicular⇒product −1.
(ii) "The Point–Slope Form" — formal definition ("The point–slope form is said to be ...") +
symbolic Thus-line + derivation from the slope ratio; the axis-parallel cases y=y₁, x=x₁.
(iii) "The Two–Point Form" — the determinant condition |x y 1; x₁ y₁ 1; x₂ y₂ 1| = 0, the
collinearity reading; the (7,10) witness.
(iv) "Intercepts and the Intercept Form" — intercepts defined formally, x/a + y/b = 1 derivation
from the (a,0),(0,b) pair, the slope −b/a reading; the 2x+3y−12=0 witness family.
(v) "The Normal Form" — p and α defined (the perpendicular from the origin), x cos α + y sin α =
p, the conversion machine (divide by ±√(a²+b²), the sign rule), both normal-form witnesses.
(vi) "The Symmetric (Parametric) Form" — direction cosines, (x−x₁)/cos θ = (y−y₁)/sin θ = r, the
±r two-point witness.
(vii) "Parallel and Perpendicular Members" — the family lines ax+by+λ=0 and bx−ay+λ=0; the
(1,2) perpendicular witness 4x−3y+2=0; the conversion census (one line read in ALL forms —
make this the closing table).
Close with the exam callout (JEE Main unit 4 workhorse) and the chapter-arc naming.

## 4. FIGURES — >= 8 BODY SVG + >= 3 SOLUTION figures, ALL code-computed SVG (three-instrument law).
Helpers prefixed `cg201` (cg201Txt, cg201Line, cg201Dot, cg201Arrow, cg201Badge) in the
part-cg101.ts style. Badge law: disc r>=17, digit >= 10.5, dark digit, colour in the RING.
REQUIRED: F1 the slope staircase on (1,2)->(4,6) (rise 4 run 3); F2 the point-slope construction
(P(x,y) sliding on slope 4/3 through (1,2)); F3 the two-point determinant picture (the collinear
witness strip); F4 the intercept triangle of 2x+3y−12=0 ((6,0),(0,4), the −b/a slope reading);
F5 the normal form of L (the foot N at distance 12/5, angle α with cos 3/5 sin 4/5); F6 the
parametric ray from (2,3) at 60° (both ±r points (4.5, 7.3301270) / (−0.5, −1.3301270));
F7 the parallel + perpendicular family pencil through (1,2); F8 the conversion census (one line,
five form callouts around one picture). Solution figures on >= 3 of the 15 exercises (e.g. the
altitude/median/bisector construction, the ⊥-bisector of a segment, the reflection-ray turn).
Every figure: viewBox 760 wide, aria-label, no text < 10.5, true-to-scale, NO carets (Unicode
superscripts / $...$ only), minus U+2212 in SVG text.

## 5. BLOCKS — heading, para, callout (definition/theorem/insight/warn/exam tones), terms (>= 8),
equation (KaTeX, tags (2.1)-(2.6)), derivation, example (Illustration style, steps arrays, the
Cengage chain — 8-10 Illustrations, all ORIGINAL, e.g. the axis-parallel pair through (2,3); the
⊥-bisector of A(2,3),B(6,−5)-style construction re-done with OUR OWN points; the intercepts
a+b=9 two-line witness x/6+y/4=1, x/3+y/6=1; the normal-form reduction of 2x−3y+5=0-style lines
with OUR OWN coefficients), figure, table (>= 2: the form-comparison table; the conversion census),
list (marker 'roman' for example runs), quiz, exercises, formula (5-6 cards).
Definitions open formally ("X is said to be ... if ...") + a symbolic Thus-line.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [3, 2, 0, 4, 1] (key 32041). Five questions
on: the intercepts of L (4 and 3), the normal distance p = 12/5, the parametric point (4.5,
7.3301270), the perpendicular member through (1,2) (4x−3y+2=0), the slope of L (−3/4).
`options: string[]` 4-5 each, `answer` = 0-based index, `explain` always present.

## 7. EXERCISES — exactly 15 questions: L1x2, L2x2, L3x3, L4x3, L5x3, L6x2. Every question
ORIGINAL, each `solution: string[]` (Cengage chain — short connective-led lines), `answer`
string, >= 3 carrying solution `figures`. Difficulty honest: L1 recall ... L6 olympiad-flavour.
Every number in the questions must be computable and correct — derive it from the engine values
or re-verify it yourself before writing (no invented results).

## 8. FORMAT LAWS (binding)
- Word floor: countLessonWords >= 8600 REAL counted words (aim 9,000-11,000). Verify:
  `cd /home/z/my-project && bun run -e "import {lessonCg201} from './docs/research/cg-ch02-wip/part-cg201'; import {countLessonWords} from '/home/z/my-project/src/data/library/types'; console.log(countLessonWords(lessonCg201))"`
- TeX in TS strings: DOUBLE backslashes. $...$ inline math. NO visible `^` outside $...$
  (Unicode superscripts). Minus in plain text = U+2212. No placeholders, no Markdown symbols
  in prose, no step numbers in solutions. Real Unicode (—, ·, →, ×) in RichText; entities only
  inside SVG strings.
- SVG colors: ONLY the DLD slate palette — ink #1e293b, mid-ink #334155, secondary #64748b,
  light #94a3b8, panel #e2e8f0, structure #2563eb, emerald #059669, accent #7c3aed,
  amber #d97706, warning #dc2626, white #ffffff (only as text inside filled bars / paint-order
  halo). NO other hex anywhere.
- TypeScript-clean: first line exactly `import type { Lesson } from '../../../src/data/library/types'`,
  palette/helpers BEFORE the export. Helper/constant names prefixed cg201 so no cross-seat
  collision at assembly.
Report back: file path, measured word count, figure count, any engine value you could not honor
(there must be none).
