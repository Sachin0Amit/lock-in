# SPEC cg102 — Coordinate Geometry 1.2 "Distance, Section and the Area of a Polygon" (RUN 148, Task 148-b)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch01-wip/part-cg102.ts`**
Export `export const lessonCg102: Lesson` — complete TS lesson, TypeScript-clean, LockIn Coordinate
Geometry voice. **Write it in at least 4 STAGED SAVES** (palette + helpers + opening first, then
append later sections with Edit). Do NOT write any other file.

READ FIRST:
- `/home/z/my-project/docs/research/CG_CH01_MASTER_PLAN.md` (identity, engine, figure plan)
- `/home/z/my-project/scripts/pin_check_cg148.py` — the `cg102` section pins YOUR numbers (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/geo-ch12-wip/part-geo112.ts` — format exemplar (study SHAPE, never content; if missing, use part-geo111.ts)
- `/home/z/my-project/src/data/library/types.ts` — types.

## 1. IDENTITY (verbatim)

```ts
export const lessonCg102: Lesson = {
  id: 'cg-distance-section-and-the-area-of-a-polygon',
  number: '1.2',
  title: 'Distance, Section and the Area of a Polygon',
  concepts: ['the distance formula', 'the section formula', 'internal division', 'external division', 'the lambda form', 'shoelace area', 'collinearity test', 'Apollonius in coordinates'],
  objectives: [...6 verb-led objectives...],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [...],
}
```

## 2. ENGINE — every pinned number in pin_check_cg148.py's `cg102` section must appear with exactly these values
Distances 5 / 5 / sqrt(80)=8.9442719 / 17; the isosceles (6,5,5) triangle (0,0),(6,0),(3,4);
the right 5-12-13 at (2,2),(7,2),(2,14); sides 2,3,4 with C=(-0.25, 2.9895652); equilateral
impossibility (area 4*sqrt(3)=6.9282032 irrational); midpoint (3,4.5); trisection (1,2),(2,4);
internal 1:2 of (0,0)->(6,9) = (2,3) with AP=sqrt(13)=3.6055513, PB=2sqrt(13)=7.2111026;
external 1:2 = (-6,-9); lambda-form lambda=2 on (1,2)->(4,6) = (3, 4.6666667); the line x+y=4
cutting (1,1)-(5,5) at (2,2) in ratio 1:3; parallelogram (1,2),(7,2),(9,6),(3,6) diagonal
midpoints (5,4), diagonals 8.9442719 vs 5.6568542 (NOT a rectangle); rectangle diagonals
7.2111026; shoelace 1 / 27 / 24 / 14.5 / 0; isosceles area 12; Apollonius 28 = 2(10+4);
reflection min PR+RQ = 7.2111026 / max |PR-RQ| = 6.3245553; parameter-free area 4 at t=1, t=5;
collinearity parameter k=9.

## 3. STRUCTURE
Opening: the three metric questions of the plane — how far, what ratio, what area — all priced
from two addresses. Then:
(i) "The Distance Formula" — PROVED from Pythagoras (geo 4.4 cross-ref), the triple-spotting
discipline (3-4-5, 5-12-13, 8-15-17), triangle-type checks (isosceles/right/scalene witnesses),
the equilateral impossibility theorem (rational vertices => rational area vs (sqrt(3)/4)a^2).
(ii) THE FOLD SECTION (named subsection): "Internal Division" — the section formula PROVED via
the similar-triangle perpendiculars (the Cengage derivation structure, our own prose + witness
(2,3)); midpoint as the 1:1 case; trisection; the lambda form (lambda>0 internal, lambda<0
external); the ratio a line cuts a segment (the (2,2) witness).
(iii) THE FOLD SECTION (named subsection): "External Division" — the m-n formula PROVED (B divides
AP internally in (m-n):n route), the (-6,-9) witness, when the formula's denominator dies (m=n:
no external point — the honest flag).
(iv) "The Shoelace and the Area of a Polygon" — the triangle formula PROVED by the trapezium
decomposition; signed area and walking order; collinearity as area zero (the 0 and the near-miss
1); polygon area (the pentagon 14.5); parallelogram/rectangle tests by diagonals.
(v) "Two Optimization Machines" — Apollonius proved by placement (D at origin, B(-k,0), C(k,0));
the reflection min PR+RQ / max |PR-RQ| machines with the pinned witnesses.
Close: the parameter-free area curiosity (t cancels, area 4) + exam callout.

## 4. FIGURES — >= 8 body SVG + >= 3 solution figures (code-computed, vivid palette, amber/orange
family). REQUIRED: F1 the axis-corner right triangle behind the distance formula; F2 the
similar-triangles section-formula derivation; F3 internal vs external division on one line;
F4 the trapezium decomposition proof of the shoelace; F5 the pentagon shoelace walk;
F6 the parallelogram/rectangle diagonal test; F7 the Apollonius placement machine; F8 the
reflection optimization (P, Q, Q reflected, the straight line). >= 3 solution figures on exercises.

## 5. BLOCKS — heading/para/callout(definition-theorem-insight-warn-exam)/terms(8-10)/equation
(tags (1.5)-(1.9) only)/derivation/example(Cengage chain)/figure/table(>=2: the section-formula
family table; the triangle-type witness table)/list/quiz/exercises/formula(5-6 cards).

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [4, 0, 4, 1, 0] (key 40410). Questions on:
the distance sqrt(80) simplification, the internal 1:2 split (2,3), the external formula shape,
the shoelace near-miss value 1, which test proves parallelogram.
Options 4-5 each, `answer` 0-based, `explain` always present.

## 7. EXERCISES — exactly 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, all ORIGINAL, Cengage solution
chains, >= 3 with solution figures, honest difficulty ladder.

## 8. FORMAT LAWS — identical to spec-cg101.md section 8 (word floor >= 8600, DOUBLE backslash
TeX, no carets outside $...$, U+2212 minus, no placeholders, exact import line, helpers before
export). Verify word count with the bun -e one-liner (module lessonCg102, part-cg102).
Report back: file path, measured word count, figure count, any unhonored engine value (none).
