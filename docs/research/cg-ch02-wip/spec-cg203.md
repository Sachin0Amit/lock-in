# SPEC cg203 — Coordinate Geometry 2.3 "The Family of Lines" (RUN 150, seat C)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch02-wip/part-cg203.ts`**
Export `export const lessonCg203: Lesson` — a complete TS lesson file, TypeScript-clean, in the
LockIn Coordinate Geometry book voice. **Write it in at least 4 STAGED SAVES** (create the file
with palette + SVG helpers + the opening sections, then append each later section with Edit) so
partial work survives if you die mid-task. Do NOT write any other file.

READ FIRST (repo paths, they exist):
- `/home/z/my-project/docs/research/CG_CH02_MASTER_PLAN.md` — the chapter master plan (spine world, keys, figure plan).
- `/home/z/my-project/scripts/pins_cg2.py` — YOUR lesson's pinned numbers are the `cg203` section (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — THE FORMAT EXEMPLAR (structure, SVG helper style, block usage, voice). Study its SHAPE; NEVER copy its content.
- `/home/z/my-project/src/data/library/types.ts` — the Lesson/Block types.

## 1. IDENTITY (verbatim — the verifier pins these EXACT strings)

```ts
export const lessonCg203: Lesson = {
  id: 'cg-the-family-of-lines',
  number: '2.3',
  title: 'The Family of Lines',
  concepts: ['family of lines through an intersection', 'the L1 + lambda L2 pencil', 'fixed point of a family', 'the centroid property', 'farthest member of a pencil', 'linear combination of lines'],
  objectives: [...5-6 objectives, verb-led, 25-45 words each...],
  prerequisites: ['cg-angles-distances-and-concurrency'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [...],
}
```

## 2. THE ENGINE — every pinned number in pins_cg2.py's `cg203` section MUST appear with exactly these values
The pencil: F(λ) = (2x + 3y − 6) + λ(x − y + 1) = 0; every member passes the intersection
**I = (3/5, 8/5) = (0.6, 1.6)** (2·0.6+3·1.6−6 = 0 and 0.6−1.6+1 = 0); λ=0 gives the first line,
the λ→∞ limit the second. Fixed point extraction: ax + by + (a+b) = 0 = a(x+1) + b(y+1) = 0 →
**fixed point (−1, −1)** for every (a, b) (including (1,1) and (2,3) spot checks). The centroid
identity: triangle A(1,1), B(4,2), C(3,5), **G = (8/3, 8/3) = (2.6666667, 2.6666667)**; for every
line ax+by+c=0, **L(A)+L(B)+L(C) = 3·L(G)** (the algebraic-distance-sum-zero reading: a line
through G has zero signed-distance sum from the vertices). Farthest member of the pencil from
Q(4,3): I→Q slope (7/5)/(17/5) = 7/17, member slope −17/7; −(2+λ)/(3−λ) = −17/7 → 24λ = 37 →
**λ = 37/24**; the member **85x + 35y − 107 = 0** (coefficients ×24/…: a = 3.5416667,
b = 1.4583333, c = −4.4583333); distance from Q = **13√2/5 = 3.6769553**, which equals
**|IQ| = √338/5 = 3.6769553 exactly** (the farthest member sits at the far end of the segment).
The intercept-sum fixed point: 1/a + 1/b = 1/2 ⇒ x/a + y/b = 1 ⇒ b(x−2) + a(y−2) = 0 →
**fixed point (2, 2)**.

## 3. STRUCTURE (Cengage house voice)
Opening: one paragraph — 2.2 asked questions OF a line; now we let the line MOVE: a pencil, a
slider, a family with one fixed heart. Then:
(i) "The Pencil Through an Intersection" — formal definition ("The family of lines through the
intersection of two lines is said to be ...") + the L₁ + λL₂ construction derived (why every
member passes the intersection: substitution), the λ=0 / λ→∞ honesty, the (3/5, 8/5) witness.
(ii) "The Fixed Point of a Family" — the two-parameter extraction method (collect by parameter,
solve the forced system), the (−1,−1) witness worked both ways; the intercept-sum (2,2) witness.
(iii) "The Centroid Property" — the identity L(A)+L(B)+L(C) = 3L(G) derived step by step (sum,
mean, compare), the signed-distance-zero reading, the triangle witness.
(iv) "The Farthest and Nearest Members" — the perpendicular-to-the-joining-line principle
derived (distance from a point to lines through I is |IQ|·|sin(angle)| — maximized at the right
angle), the λ=37/24 → 85x+35y−107=0 witness, the 13√2/5 = |IQ| check.
(v) "Lines Through the Intersection with a Given Property" — the λ-solver as the workhorse
(slope pinned, point pinned, distance pinned) — one worked Illustration each.
Close with the exam callout (the family method is the JEE shortcut register) and the honest note
that λ is ANY real (the pencil is not a parametrized ray).

## 4. FIGURES — >= 8 BODY SVG + >= 3 SOLUTION figures, ALL code-computed SVG.
Helpers prefixed `cg203`. Badge law: disc r>=17, digit >= 10.5, dark digit, colour in the RING.
REQUIRED: F1 the pencil fan (5-6 members of F(λ) through (0.6, 1.6), λ badges on each); F2 the
fixed-point extraction (the (−1,−1) heart with three members); F3 the centroid identity
(triangle A,B,C, G marked, the three signed drops, the sum-zero balance); F4 the farthest-member
geometry (I, Q, the segment, the ⊥ member 85x+35y−107=0 flagged, the 13√2/5 span); F5 the
λ-slider map (one line morphing as λ grows, three snapshot positions); F6 the intercept-sum
family converging on (2,2); F7 the near/far pair (nearest member through Q, farthest at the
far end); F8 the pencil census (the three pinned properties as three members highlighted).
Solution figures on >= 3 of the 15 exercises. viewBox 760, aria-label, no text < 10.5,
true-to-scale, NO carets, minus U+2212 in SVG text.

## 5. BLOCKS — heading, para, callout (definition/theorem/insight/warn/exam tones), terms (>= 8),
equation (KaTeX, tags (2.13)-(2.17)), derivation, example (Illustration style, steps arrays —
8-10 Illustrations, all ORIGINAL), figure, table (>= 2: the pencil-census table; the
fixed-point-method table), list (marker 'roman'), quiz, exercises, formula (5-6 cards).
Definitions formal + symbolic Thus-lines.

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [4, 3, 0, 1, 2] (key 43012). Five questions
on: the pencil point (3/5, 8/5), the fixed point (−1,−1), the centroid identity (3·L(G)), the
farthest member (85x+35y−107=0), the farthest distance (13√2/5). `options: string[]` 4-5 each,
`answer` = 0-based index, `explain` always present.

## 7. EXERCISES — exactly 15 questions: L1x2, L2x2, L3x3, L4x3, L5x3, L6x2. Every question
ORIGINAL, each `solution: string[]`, `answer` string, >= 3 carrying solution `figures`.
Difficulty honest: L1 recall ... L6 olympiad-flavour. Every number correct — re-verify before
writing.

## 8. FORMAT LAWS (binding)
- Word floor: countLessonWords >= 8600 REAL counted words (aim 9,000-11,000). Verify:
  `cd /home/z/my-project && bun run -e "import {lessonCg203} from './docs/research/cg-ch02-wip/part-cg203'; import {countLessonWords} from '/home/z/my-project/src/data/library/types'; console.log(countLessonWords(lessonCg203))"`
- TeX in TS strings: DOUBLE backslashes. $...$ inline math. NO visible `^` outside $...$
  (Unicode superscripts). Minus in plain text = U+2212. No placeholders, no Markdown symbols
  in prose, no step numbers in solutions. Real Unicode in RichText; entities only inside SVG.
  The Greek λ is fine in RichText prose.
- SVG colors: ONLY the DLD slate palette — ink #1e293b, mid-ink #334155, secondary #64748b,
  light #94a3b8, panel #e2e8f0, structure #2563eb, emerald #059669, accent #7c3aed,
  amber #d97706, warning #dc2626, white #ffffff (only inside filled bars / paint-order halo).
- TypeScript-clean: first line exactly `import type { Lesson } from '../../../src/data/library/types'`,
  palette/helpers BEFORE the export. Helper/constant names prefixed cg203.
Report back: file path, measured word count, figure count, any engine value you could not honor
(there must be none).
