# SPEC cg103 — Coordinate Geometry 1.3 "The Centres of a Triangle in Coordinates" (RUN 148, Task 148-c)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch01-wip/part-cg103.ts`**
Export `export const lessonCg103: Lesson` — complete TS lesson, TypeScript-clean, LockIn Coordinate
Geometry voice. **Write in at least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST:
- `/home/z/my-project/docs/research/CG_CH01_MASTER_PLAN.md`
- `/home/z/my-project/scripts/pin_check_cg148.py` — the `cg103` section pins YOUR numbers (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — format exemplar (SHAPE only; the geo exemplars are recycled).
- `/home/z/my-project/src/data/library/types.ts`.

## 1. IDENTITY (verbatim)

```ts
export const lessonCg103: Lesson = {
  id: 'cg-the-centres-of-a-triangle-in-coordinates',
  number: '1.3',
  title: 'The Centres of a Triangle in Coordinates',
  concepts: ['centroid', 'circumcentre', 'orthocentre', 'incentre', 'excentres', 'the Euler line', 'side-weighted averages', 'the equidistance machine'],
  objectives: [...6 verb-led objectives...],
  prerequisites: ['cg-distance-section-and-the-area-of-a-polygon', 'geo-bisectors-perpendiculars-and-standard-triangles', 'geo-the-cevian-theorems-ceva-and-menelaus'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [...],
}
```

## 2. ENGINE — every pinned number in pin_check_cg148.py's `cg103` section must appear with exactly these values
Centroid (2,3) of (0,0),(6,0),(0,9); median AG=sqrt(13)=3.6055513, GM=sqrt(13)/2=1.8027756,
ratio exactly 2; six equal areas 4.5; medial-triangle centroid (2,3); circumcentre machine
(3.5,3.5) with R^2=12.5, R=3.5355339 on (1,1),(6,1),(4,7); right-triangle circumcentre (2.5,6)
R=6.5 on (0,0),(5,0),(0,12); right-at-A circumcentre (4,8) R=sqrt(45)=6.7082039 on
(1,2),(7,2),(1,14); orthocentre of (0,0),(8,0),(2,6) = (2,2) with slope checks (slope AH=1 vs
slope BC=-1, product -1); right-triangle orthocentre at the vertex; incentre of (0,0),(6,0),(0,9)
= (2.0916731, 2.0916731) = inradius 27/s; 3-4-5 incentre (1,1) r=1; excentre opposite A (6,6)
r1=6 with distance-to-3x+4y-12=0 check; Euler line of (0,0),(8,0),(2,6): H(2,2), G(3.3333333,2),
O(4,2) collinear, HG=4/3, GO=2/3 ratio 2:1, G=(H+2O)/3; circumcentre-at-origin identity
H=(4,7) on (3,4),(-4,3),(5,0) (all at distance 5) with the two altitude verifications.

## 3. STRUCTURE
Opening: Geometry 3.5 Ceva proved concurrence by ratios (cross-ref, never re-teach); coordinates
COMPUTE the point. Five centres, one address each. Then:
(i) "The Centroid: the Average" — G = average of vertices PROVED via the 2:1 median division
(section formula reuse), the six-equal-areas property, the medial-triangle coincidence.
(ii) "The Circumcentre: the Equidistance Machine" — OA^2=OB^2=OC^2 PROVED as the machine (two
linear equations from pairwise differences); the worked (3.5,3.5) illustration; the right-triangle
cases (hypotenuse midpoint; R = half the hypotenuse); FOLD COVERAGE (example-family: >= 2 worked
Illustrations of EXACTLY circumcentre type — e.g. the (3.5,3.5) solve + the (4,8) right-at-A
midpoint + optionally the equidistant-vertices one).
(iii) "The Orthocentre: the Altitude Intersection" — the altitude-intersection method PROVED and
worked on (0,0),(8,0),(2,6) -> (2,2); right-triangle orthocentre at the vertex; FOLD COVERAGE
(example-family incentre below pairs with it).
(iv) "The Incentre: the Side-Weighted Average" — the angle-bisector route PROVED to the weighted
formula I = (a·A + b·B + c·C)/(a+b+c); the (2.0916731, 2.0916731) illustration with inradius
identity; the 3-4-5 (1,1) r=1 witness; FOLD COVERAGE (example-family: >= 2 incentre-type
Illustrations).
(v) "The Excentres: the Signed Weights" — the three excircles, the signed-weight formula, the
(6,6) r1=6 witness with the distance-to-hypotenuse check.
(vi) "The Euler Line, Computed" — H, G, O collinear with HG:GO = 2:1 PROVED by the witness trio;
the section machine G=(H+2O)/3; the circumcentre-at-origin identity H = sum of vertices PROVED
(altitude verifications pinned).
Close: which centre where (acute/obtuse/right census table) + exam callout.

## 4. FIGURES — >= 8 body SVG + >= 3 solution figures (code-computed, vivid palette, green/teal
family). REQUIRED: F1 the centroid with the three medians + 2:1 marks + six equal areas;
F2 the circumcentre equidistance machine (three radii equal, R marked); F3 the right-triangle
circumcentre at the hypotenuse midpoint (5-12-13); F4 the orthocentre altitude intersection
(2,2) with the two altitudes drawn; F5 the incentre with the inscribed circle tangent to all
three sides (r marked on each); F6 the excentre picture (one excircle tangent to side + extensions);
F7 the Euler line (H, G, O on one line, HG=2GO annotated); F8 the circumcentre-at-origin identity
(three points on the circle, H=(4,7) marked). >= 3 solution figures.

## 5. BLOCKS — heading/para/callout(definition-theorem-insight-warn-exam)/terms(8-10)/equation
(tags (1.10)-(1.14) only)/derivation/example(Cengage chain)/figure/table(>=2: the five-centres
formula table; the position census table)/list/quiz/exercises/formula(5-6 cards).

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [4, 2, 1, 1, 2] (key 42112). Questions on:
the centroid average formula, the right-triangle circumcentre position, the incentre weighting
(by side lengths), the orthocentre of a right triangle, the Euler ratio 2:1.
Options 4-5 each, `answer` 0-based, `explain` always present.

## 7. EXERCISES — exactly 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, all ORIGINAL, Cengage chains,
>= 3 with solution figures. INCLUDE at least one circumcentre-type and one incentre-type beyond
the fold Illustrations (the fold law wants example-family coverage INSIDE the lesson).

## 8. FORMAT LAWS — identical to spec-cg101.md section 8 (floor >= 8600 counted words; DOUBLE
backslashes; no carets outside $...$; U+2212; no placeholders; exact import line; helpers before
export; verify with bun -e on lessonCg103/part-cg103).
Report back: file path, measured word count, figure count, any unhonored engine value (none).
