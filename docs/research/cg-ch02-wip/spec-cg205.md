# SPEC cg205 — Coordinate Geometry 2.5 "Rotation of Axes and the Invariants" (RUN 150, seat E)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch02-wip/part-cg205.ts`**
Export `export const lessonCg205: Lesson` — a complete TS lesson file, TypeScript-clean, in the
LockIn Coordinate Geometry book voice. **Write it in at least 4 STAGED SAVES** (create the file
with palette + SVG helpers + the opening sections, then append each later section with Edit) so
partial work survives if you die mid-task. Do NOT write any other file.

READ FIRST (repo paths, they exist):
- `/home/z/my-project/docs/research/CG_CH02_MASTER_PLAN.md` — the chapter master plan (spine world, keys, figure plan).
- `/home/z/my-project/scripts/pins_cg2.py` — YOUR lesson's pinned numbers are the `cg205` section (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — THE FORMAT EXEMPLAR (structure, SVG helper style, block usage, voice). Study its SHAPE; NEVER copy its content.
- `/home/z/my-project/src/data/library/types.ts` — the Lesson/Block types.

## 1. IDENTITY (verbatim — the verifier pins these EXACT strings)

```ts
export const lessonCg205: Lesson = {
  id: 'cg-rotation-of-axes-and-the-invariants',
  number: '2.5',
  title: 'Rotation of Axes and the Invariants',
  concepts: ['rotation of axes', 'orthogonal transformation', 'old and new coordinates under rotation', 'the intercept invariant', 'invariants under rotation', 'the chapter synthesis'],
  objectives: [...5-6 objectives, verb-led, 25-45 words each...],
  prerequisites: ['cg-shifting-the-axes-to-the-origin', 'cg-polar-coordinates'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [...],
}
```

## 2. THE ENGINE — every pinned number in pins_cg2.py's `cg205` section MUST appear with exactly these values
Rotation of AXES by θ (counterclockwise): x = X cos θ − Y sin θ, y = X sin θ + Y cos θ; the
inverse X = x cos θ + y sin θ, Y = −x sin θ + y cos θ. Re-addressing witness: **(4,2) under a
30° rotation of the axes → (4.4641016, −0.2679492)**; round trip verified (X cos − Y sin = 4).
The x − y = 0 line under a 45° rotation: old point **(2,2) reads (2.8284271, 0.0000000)** in the
new frame — the line BECOMES the new X-axis (Y = 0). The x + y = 1 line under 45°: **X =
0.7071068** (a line parallel to the new Y-axis; equals the origin distance 0.7071068). The
intercept invariant on L (3x+4y=12, intercepts a=4, b=3): 1/a² + 1/b² = **25/144 = 0.1736111**;
under a 30° rotation the intercepts become **2.6097871** and **6.1096635**, and
1/2.6097871² + 1/6.1096635² = 25/144 again (the invariant holds). The origin-distance
invariance: d(origin, L) = 12/5 = 2.4000000 in every rotated frame (rotation is an isometry).
Degree invariance; the angle between two lines invariant. NOTE: the cross-term honesty — a
rotation of AXES does not create cross-terms in a FIRST-degree equation, but the same machinery
on second-degree equations is the conic chapters' ground (name it, do not teach it).

## 3. STRUCTURE (Cengage house voice)
Opening: one paragraph — translation moved the frame sideways (2.4); rotation turns it; together
they are the rigid moves of the plane, and the chapter closes by asking what survives them. Then:
(i) "The Rotation Machine" — formal definition ("A rotation of axes through an angle θ is said
to be the transformation ...") + both directions derived from the projection picture (the
unit-circle basis reading); the (4,2) → (4.4641016, −0.2679492) witness with the round trip.
(ii) "Lines Under Rotation" — the substitution worked on x − y = 0 at 45° (becomes Y = 0 — the
line IS the new axis) and x + y = 1 at 45° (becomes X = 0.7071068); the general first-degree
substitution a(X cos θ − Y sin θ) + b(X sin θ + Y cos θ) + c = 0.
(iii) "The Intercept Invariant" — the 1/a² + 1/b² reading derived from the normal form (the
origin distance is 1/√(1/a²+1/b²)); the 25/144 witness computed in BOTH frames (4, 3 →
2.6097871, 6.1096635).
(iv) "What Survives: the Invariant Census" — distances (2.4 cross-check), angles, degree,
parallelism, perpendicularity; the honest list of what does NOT survive (individual slopes,
intercepts); the isometry framing (rotation preserves the dot product).
(v) "THE CHAPTER SYNTHESIS" — the closing arc: five lessons in one map (forms → questions →
families → translations → rotations), the spine line L read across all five lessons, the JEE
workhorse register, the handoff to ch.3 'Pair of Straight Lines' (two lines in one equation) and
the conic doorstep. This section makes 2.5 the chapter-synthesis seat (the ch.1 1.6 precedent).
Close with the exam callout.

## 4. FIGURES — >= 8 BODY SVG + >= 3 SOLUTION figures, ALL code-computed SVG.
Helpers prefixed `cg205`. Badge law: disc r>=17, digit >= 10.5, dark digit, colour in the RING.
REQUIRED: F1 the rotation frame (old axes solid, new axes turned 30° dashed, θ arc, both
labelled); F2 the re-address panel ((4,2) → (4.4641016, −0.2679492), the projection drops);
F3 the x−y=0 → Y=0 collapse (the line lying along the new X-axis, the (2,2) witness badge);
F4 the x+y=1 → X=0.7071068 panel; F5 the intercept invariant (the intercept triangle on both
frames, the 25/144 badge); F6 the origin-distance invariance (the 12/5 drop unchanged); F7 the
invariant census (survives/changes two-column picture); F8 THE CHAPTER SYNTHESIS MAP (the five
lessons as five stations around the spine line, the flow 2.1→2.5, the handoff to ch.3).
Solution figures on >= 3 of the 15 exercises. viewBox 760, aria-label, no text < 10.5,
true-to-scale, NO carets, minus U+2212 in SVG text. Degree signs render as the word "deg" or
the ° character consistently (° allowed).

## 5. BLOCKS — heading, para, callout (definition/theorem/insight/warn/exam tones), terms (>= 8),
equation (KaTeX, tags (2.23)-(2.28)), derivation, example (Illustration style, steps arrays —
8-10 Illustrations, all ORIGINAL), figure, table (>= 2: the invariant census table; the
chapter-synthesis table reading the spine line in all five lessons), list (marker 'roman'),
quiz, exercises, formula (5-6 cards). Definitions formal + symbolic Thus-lines.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [4, 3, 1, 2, 0] (key 43120). Five questions
on: the 30° re-address (4.4641016, −0.2679492), the x−y=0 collapse (Y=0), the x+y=1 reading
(X=0.7071068), the intercept invariant (25/144), the origin-distance invariance (12/5).
`options: string[]` 4-5 each, `answer` = 0-based index, `explain` always present.

## 7. EXERCISES — exactly 15 questions: L1x2, L2x2, L3x3, L4x3, L5x3, L6x2. Every question
ORIGINAL, each `solution: string[]`, `answer` string, >= 3 carrying solution `figures`.
Difficulty honest: L1 recall ... L6 olympiad-flavour. Every number correct — re-verify before
writing.

## 8. FORMAT LAWS (binding)
- Word floor: countLessonWords >= 8600 REAL counted words (aim 9,000-11,000). Verify:
  `cd /home/z/my-project && bun run -e "import {lessonCg205} from './docs/research/cg-ch02-wip/part-cg205'; import {countLessonWords} from '/home/z/my-project/src/data/library/types'; console.log(countLessonWords(lessonCg205))"`
- TeX in TS strings: DOUBLE backslashes. $...$ inline math. NO visible `^` outside $...$
  (Unicode superscripts — write cos²θ, sin²θ, 1/a² with Unicode superscripts in plain text,
  or $...$ KaTeX where the fraction needs it). Minus in plain text = U+2212. No placeholders,
  no Markdown symbols in prose, no step numbers in solutions. Real Unicode in RichText;
  entities only inside SVG.
- SVG colors: ONLY the DLD slate palette — ink #1e293b, mid-ink #334155, secondary #64748b,
  light #94a3b8, panel #e2e8f0, structure #2563eb, emerald #059669, accent #7c3aed,
  amber #d97706, warning #dc2626, white #ffffff (only inside filled bars / paint-order halo).
- TypeScript-clean: first line exactly `import type { Lesson } from '../../../src/data/library/types'`,
  palette/helpers BEFORE the export. Helper/constant names prefixed cg205.
Report back: file path, measured word count, figure count, any engine value you could not honor
(there must be none).
