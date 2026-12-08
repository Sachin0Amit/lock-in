# SPEC cg105 — Coordinate Geometry 1.5 "Locus and Its Equation" (RUN 148, Task 148-e)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch01-wip/part-cg105.ts`**
Export `export const lessonCg105: Lesson` — complete TS lesson, TypeScript-clean, LockIn Coordinate
Geometry voice. **Write in at least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST:
- `/home/z/my-project/docs/research/CG_CH01_MASTER_PLAN.md`
- `/home/z/my-project/scripts/pin_check_cg148.py` — the `cg105` section pins YOUR numbers (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/geo-ch12-wip/part-geo111.ts` — format exemplar (SHAPE only).
- `/home/z/my-project/src/data/library/types.ts`.

## 1. IDENTITY (verbatim)

```ts
export const lessonCg105: Lesson = {
  id: 'cg-locus-and-its-equation',
  number: '1.5',
  title: 'Locus and Its Equation',
  concepts: ['locus', 'the condition-to-equation method', 'perpendicular bisector locus', 'elimination of the parameter', 'drop the subscripts', 'locus classification'],
  objectives: [...6 verb-led objectives...],
  prerequisites: ['cg-distance-section-and-the-area-of-a-polygon', 'cg-polar-coordinates'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [...],
}
```

## 2. ENGINE — every pinned number in pin_check_cg148.py's `cg105` section must appear with exactly these values
Perpendicular bisector of (0,0),(6,0): x=3 (from x^2=(x-6)^2); bisector of (1,2),(5,4): 2x+y=9
with witness (3,3) and PA=PB=sqrt(5)=2.2360680; equidistant from (0,4) and the x-axis:
x^2+(y-4)^2=y^2 -> x^2-8y+16=0 (witness (0,2)); PA^2-PB^2=-24 on (0,0),(6,0): 12x-36=-24 -> x=1;
PA=3 from origin: x^2+y^2=9; Thales right-angle locus on (-3,0),(3,0): x^2+y^2=9; elimination:
(cos t, sin t)->x^2+y^2=1; (a cos t, b sin t) a=4,b=3 -> x^2/16+y^2/9=1 (t=0.7 witness);
(2cos t+1, 2sin t-3)->(x-1)^2+(y+3)^2=4; (t^2+1, 2t)->y^2=4(x-1) (t=2 witness (5,4));
(t-1/t, t+1/t)->y^2-x^2=4 (t=2 witness (1.5,2.5)); section-with-parameter: P dividing (0,0) to
(10cos t, 10sin t) 2:3 = (4cos t, 4sin t) -> x^2+y^2=16 (x=4cos(1)=2.1612092); centroid locus
A(2cos a,2sin a),B(2sin a,-2cos a),C(3,1): (3x-3)^2+(3y-1)^2=8; classification: PA=5 circle
(all points); sum-of-distances-equals-gap -> segment; sum-less-than-gap -> no point.

## 3. STRUCTURE
Opening: the chapter's promise — a CURVE is the set of points satisfying a condition; the equation
IS the condition in address language. This is the idea the whole book runs on (the conics ahead).
Then:
(i) "What a Locus Is" — the definition (formal + Thus-line); the moving-point picture; conditions
as equations; the CIRCLE from PA=3 as the first worked machine; the classification honesty: some
conditions price a curve, some a segment, some a ray, some NOTHING (the pinned classification
witnesses) — a locus need not be a curve.
(ii) "The Perpendicular-Bisector Machine" — PA=PB PROVED to a line (both pinned witnesses); why
the linear equation was guaranteed (the squared terms die); geometry 5.1/perpendicular-bisector
construction cross-ref.
(iii) "Distance Conditions Beyond Bisectors" — PA^2-PB^2 constant -> x=1 (a vertical line);
equidistant from point and axis -> x^2-8y+16=0 (the PARABOLA named as a teaser, its full conic
treatment rides ch.5); Thales -> x^2+y^2=9 (the circle, geo cross-ref; PROVED via PA^2+PB^2=AB^2).
(iv) "Locus by Elimination of the Parameter" — the method named (coordinates given as functions
of a parameter; eliminate it); the pinned families: circle, ellipse (a cos/b sin), shifted circle,
parabola y^2=4(x-1), hyperbola teaser y^2-x^2=4; the DROP-THE-SUBSCRIPTS discipline ((x_1,y_1)
-> (x,y) at the end); the section-with-parameter machine (x^2+y^2=16); the centroid-locus machine
((3x-3)^2+(3y-1)^2=8) PROVED step by step.
(v) "Reading an Equation as a Verdict" — substitute an address, compare: equal/less/more; the
circle membership test; how locus thinking powers the chapters ahead (every conic is a locus).
Close: the chapter-so-far instrument map + exam callout.

## 4. FIGURES — >= 8 body SVG + >= 3 solution figures (code-computed, vivid palette, violet/teal
family). REQUIRED: F1 the moving point + its traced path (locus picture); F2 the perpendicular
bisector machine (two points, PA=PB marks, the line); F3 the point/axis parabola teaser (focus
(0,4), directrix x-axis, the curve x^2-8y+16=0); F4 Thales circle (the diameter segment, the
right-angle point on the rim); F5 elimination: the parametric point swinging on x^2+y^2=1;
F6 the ellipse machine (a cos, b sin with a=4, b=3); F7 the section-with-parameter circle (B
swinging on radius 10, P on radius 4); F8 the locus classification gallery (curve / segment /
ray / nothing). >= 3 solution figures.

## 5. BLOCKS — heading/para/callout(definition-theorem-insight-warn-exam)/terms(8-10)/equation
(tags (1.20)-(1.25) only)/derivation/example(Cengage chain)/figure/table(>=2: the
condition->equation table; the parametric families table)/list/quiz/exercises/formula(5-6 cards).

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [1, 4, 1, 2, 3] (key 14123). Questions on:
the locus definition, the perpendicular bisector of (0,0),(6,0) (x=3), which condition prices
NOTHING, the elimination result for (t^2+1, 2t), the drop-the-subscripts discipline.
Options 4-5 each, `answer` 0-based, `explain` always present.

## 7. EXERCISES — exactly 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, all ORIGINAL, Cengage chains,
>= 3 with solution figures.

## 8. FORMAT LAWS — identical to spec-cg101.md section 8 (floor >= 8600; DOUBLE backslashes; no
carets outside $...$; U+2212; no placeholders; exact import line; helpers before export; verify
with bun -e on lessonCg105/part-cg105).
Report back: file path, measured word count, figure count, any unhonored engine value (none).
