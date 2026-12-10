# SPEC cg204 — Coordinate Geometry 2.4 "Shifting the Axes: Transformation to Origin" (RUN 150, seat D)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch02-wip/part-cg204.ts`**
Export `export const lessonCg204: Lesson` — a complete TS lesson file, TypeScript-clean, in the
LockIn Coordinate Geometry book voice. **Write it in at least 4 STAGED SAVES** (create the file
with palette + SVG helpers + the opening sections, then append each later section with Edit) so
partial work survives if you die mid-task. Do NOT write any other file.

READ FIRST (repo paths, they exist):
- `/home/z/my-project/docs/research/CG_CH02_MASTER_PLAN.md` — the chapter master plan (spine world, keys, figure plan).
- `/home/z/my-project/scripts/pins_cg2.py` — YOUR lesson's pinned numbers are the `cg204` section (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — THE FORMAT EXEMPLAR (structure, SVG helper style, block usage, voice). Study its SHAPE; NEVER copy its content.
- `/home/z/my-project/src/data/library/types.ts` — the Lesson/Block types.

## 1. IDENTITY (verbatim — the verifier pins these EXACT strings)

```ts
export const lessonCg204: Lesson = {
  id: 'cg-shifting-the-axes-to-the-origin',
  number: '2.4',
  title: 'Shifting the Axes: Transformation to Origin',
  concepts: ['translation of axes', 'transformation to new origin', 'old and new coordinates', 'the shifted equation', 'invariants under translation', 'choosing the new origin'],
  objectives: [...5-6 objectives, verb-led, 25-45 words each...],
  prerequisites: ['cg-line-slope-and-the-forms-of-its-equation', 'cg-cartesian-coordinates'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [...],
}
```

## 2. THE ENGINE — every pinned number in pins_cg2.py's `cg204` section MUST appear with exactly these values
Translation to new origin (h,k) = (2,3): X = x − 2, Y = y − 3 (and the round trip x = X + 2,
y = Y + 3). Re-addressing witnesses: **(5,7) → (3,4)** and **(−1,1) → (−3,−2)**. The line L:
3x + 4y − 12 = 0 under the shift: 3(X+2) + 4(Y+3) − 12 = 0 → **3X + 4Y + 6 = 0** (the new
constant ah+bk+c = 3·2+4·3−12 = **6**). Distance cross-check: d((2,3), L) = 6/5 = **1.2000000**
equals the new-origin distance to 3X+4Y+6=0 (6/5). Slope unchanged (−3/4 in both frames).
Intercepts in the new frame: 3X+4Y+6=0 cuts the X-axis at **(−2, 0)** and the Y-axis at
**(0, −1.5)**. The constant-kill choice: new origin ON the line kills the constant — (0,3):
0+12−12=0 → **3X + 4Y = 0**; (4,0): 12−12=0 likewise. The general shifted equation
aX + bY + (ah+bk+c) = 0. Invariants under translation: degree, slopes, distances between points,
angles between lines, areas — all unchanged; only the constants move.

## 3. STRUCTURE (Cengage house voice)
Opening: one paragraph — 1.6 met the shift-of-origin machine; now it is promoted to a METHOD:
we move the frame to make an equation simpler, then read the geometry in the moved frame. Then:
(i) "The Translation Machine" — formal definition ("A translation of axes to a new origin (h,k)
is said to be the transformation ...") + both substitution directions derived (old→new X = x−h,
Y = y−k; new→old x = X+h, y = Y+k); the two re-addressing witnesses.
(ii) "The Equation Under Translation" — the shifted equation derived by substitution; the
3X+4Y+6=0 witness worked line by line; the general form aX + bY + (ah+bk+c) = 0.
(iii) "Choosing the New Origin" — the constant-kill condition ah+bk+c = 0 (put the new origin on
the line), the (0,3) and (4,0) witnesses, the honesty that the choice is not unique (any point
of the line works) but the SLOPE is.
(iv) "What Does NOT Move: the Invariants" — slopes, distances, angles, areas; the distance
cross-check 6/5 = 1.2 in both frames; the new-frame intercept reading (−2, 0), (0, −1.5).
(v) "Why Shift: the Uses" — simplifying equations (centre-of-figure style readings), the
standard-position habit foreshadowed (vertex form, circle centres — named, not taught: they are
the conic chapters' ground), one worked Illustration of a line + a point re-read in the shifted
frame.
Close with the exam callout and the forward handoff to rotation (2.5 completes the rigid frame).

## 4. FIGURES — >= 8 BODY SVG + >= 3 SOLUTION figures, ALL code-computed SVG.
Helpers prefixed `cg204`. Badge law: disc r>=17, digit >= 10.5, dark digit, colour in the RING.
REQUIRED: F1 the two frames (old axes solid, new axes through (2,3) dashed, both labelled x,y and
X,Y); F2 the re-address panel ((5,7)→(3,4) and (−1,1)→(−3,−2) with the subtraction arrows);
F3 the line in both frames (L solid in the old frame, 3X+4Y+6=0 in the new, the constant-6
badge); F4 the constant-kill choice ((0,3) on the line, the new axes through it, 3X+4Y=0);
F5 the distance invariance (the 6/5 drop from the new origin measured in both frames);
F6 the intercept re-read ((−2,0), (0,−1.5) on the new axes); F7 the invariants panel (slope −3/4
unchanged — the same line drawn against both frames with the slope triangle); F8 the uses map
(a shifted-frame reading of one equation, before/after simplicity). Solution figures on >= 3 of
the 15 exercises. viewBox 760, aria-label, no text < 10.5, true-to-scale, NO carets, minus
U+2212 in SVG text. BOTH sets of axis labels must render clean (the old/new frame honesty is
this lesson's signature picture discipline).

## 5. BLOCKS — heading, para, callout (definition/theorem/insight/warn/exam tones), terms (>= 8),
equation (KaTeX, tags (2.18)-(2.22)), derivation, example (Illustration style, steps arrays —
8-10 Illustrations, all ORIGINAL), figure, table (>= 2: the old/new address table; the
invariant/not-invariant census table), list (marker 'roman'), quiz, exercises, formula (5-6
cards). Definitions formal + symbolic Thus-lines.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [4, 3, 1, 0, 2] (key 43102). Five questions
on: the re-addressing (5,7)→(3,4), the shifted line 3X+4Y+6=0, the new constant 6, the
constant-kill choice (0,3), the invariants (slope unchanged). `options: string[]` 4-5 each,
`answer` = 0-based index, `explain` always present.

## 7. EXERCISES — exactly 15 questions: L1x2, L2x2, L3x3, L4x3, L5x3, L6x2. Every question
ORIGINAL, each `solution: string[]`, `answer` string, >= 3 carrying solution `figures`.
Difficulty honest: L1 recall ... L6 olympiad-flavour. Every number correct — re-verify before
writing.

## 8. FORMAT LAWS (binding)
- Word floor: countLessonWords >= 8600 REAL counted words (aim 9,000-11,000). Verify:
  `cd /home/z/my-project && bun run -e "import {lessonCg204} from './docs/research/cg-ch02-wip/part-cg204'; import {countLessonWords} from '/home/z/my-project/src/data/library/types'; console.log(countLessonWords(lessonCg204))"`
- TeX in TS strings: DOUBLE backslashes. $...$ inline math. NO visible `^` outside $...$
  (Unicode superscripts). Minus in plain text = U+2212. No placeholders, no Markdown symbols
  in prose, no step numbers in solutions. Real Unicode in RichText; entities only inside SVG.
- SVG colors: ONLY the DLD slate palette — ink #1e293b, mid-ink #334155, secondary #64748b,
  light #94a3b8, panel #e2e8f0, structure #2563eb, emerald #059669, accent #7c3aed,
  amber #d97706, warning #dc2626, white #ffffff (only inside filled bars / paint-order halo).
- TypeScript-clean: first line exactly `import type { Lesson } from '../../../src/data/library/types'`,
  palette/helpers BEFORE the export. Helper/constant names prefixed cg204.
Report back: file path, measured word count, figure count, any engine value you could not honor
(there must be none).
