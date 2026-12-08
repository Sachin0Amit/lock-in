# SPEC cg106 — Coordinate Geometry 1.6 "Cartesian Coordinates" (RUN 148, Task 148-f)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch01-wip/part-cg106.ts`**
Export `export const lessonCg106: Lesson` — complete TS lesson, TypeScript-clean, LockIn Coordinate
Geometry voice. **Write in at least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST:
- `/home/z/my-project/docs/research/CG_CH01_MASTER_PLAN.md`
- `/home/z/my-project/scripts/pin_check_cg148.py` — the `cg106` section pins YOUR numbers (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — format exemplar (SHAPE only; the geo exemplars are recycled).
- `/home/z/my-project/src/data/library/types.ts`.

## 1. IDENTITY (verbatim)

```ts
export const lessonCg106: Lesson = {
  id: 'cg-cartesian-coordinates',
  number: '1.6',
  title: 'Cartesian Coordinates',
  concepts: ['shift of origin', 'the translation machine', 'invariants of the shift', 'completing the square as a shift', 'slope of a line', 'inclination', 'angle between two lines', 'the chapter map'],
  objectives: [...6 verb-led objectives...],
  prerequisites: ['cg-distance-section-and-the-area-of-a-polygon', 'cg-the-centres-of-a-triangle-in-coordinates', 'al-slope-the-steepness-theorem'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [...],
}
```

## 2. ENGINE — every pinned number in pin_check_cg148.py's `cg106` section must appear with exactly these values
Shift of origin (2,3): (7,10)->(5,7) new coords; inverse (5,7)->(7,10); the circle
x^2+y^2-4x-6y-3=0 under x=X+2, y=Y+3: constants 4+9-8-18-3=-16 -> X^2+Y^2=16; centre (2,3)
r^2=4+9+3=16 (r=4); distance survives: d((7,10),(3,6))=sqrt(32)=5.6568542 both frames; slope
survives: 1 in both frames; shoelace survives: area 6 both frames; completing-the-square:
y=x^2+4x+5=(x+2)^2+1 -> X=x+2, Y=y-1 -> Y=X^2 vertex (-2,1); slope (1,2)->(4,6) = 4/3=
1.3333333 with inclination 53.1301024 deg; direction (0,0)->(-3,-3) slope 1 inclination
45 deg; vertical x=3 slope undefined; 2x+3y=6 -> m=-2/3 = -0.6666667, intercepts (3,0),(0,2);
perpendicular 1+(4/3)(-3/4)=0 -> 90 deg; angle between m=1/2 and m=2: tan(theta)=0.75 ->
36.8698976 deg; parallel m1=m2 -> 0 deg; collinearity (2,3),(1,1),(-1,-3): slopes 2 and 2;
rotation preview 30 deg: X=x cos30+y sin30, (1,0)->(0.8660254,-0.5000000).

## 3. STRUCTURE
Opening: the closing lesson of the chapter ASSEMBLES the instrument — the frame can be moved
(shift of origin) without losing any measurement; and the addresses already answer the line's
two questions: which way (slope) and how steep (angle). Then:
(i) "The Shift of Origin" — the translation machine X = x - h, Y = y - k (x = X + h, y = Y + k)
PROVED as pure bookkeeping; the old origin's new address (-h,-k); the worked circle shift
(x^2+y^2-4x-6y-3=0 -> X^2+Y^2=16) step by step; THE INVARIANTS CENSUS: distance, midpoint
differences, slope, area all SURVIVE (three pinned witnesses) — what changes is only the
description, never the geometry.
(ii) "Completing the Square IS the Shift" — the algebra disguise (y=x^2+4x+5 -> Y=X^2, vertex
(-2,1)); why ch.2 will use the same machine on lines; the honest cross-ref: ch.2's
'Shifting the Axes: Transformation to Origin' and 'Rotation of Axes and the Invariants' go
deeper (rotation formula PREVIEWED here: X = x cos(theta) + y sin(theta), Y = -x sin(theta) +
y cos(theta), the 30-degree witness (1,0)->(0.8660254,-0.5000000), full treatment rides ch.2).
(iii) "Slope: the Direction Read from Addresses" — m = tan(theta) = (y2-y1)/(x2-x1) PROVED
(right-triangle ratio); inclination defined in [0, 180) so direction-in-Q3 still reads 45 deg
(the (-3,-3) witness); the vertical exception named honestly (division by zero run); slope
from an equation (2x+3y=6 -> -2/3, the intercept route (3,0),(0,2)); collinearity by equal
slopes (the (2,3),(1,1),(-1,-3) witness); elementary algebra 10.2 cross-ref (the steepness
theorem, one sentence, never re-taught).
(iv) "The Angle between Two Lines" — tan(theta) = |(m2-m1)/(1+m1m2)| PROVED from the
inclination difference (tan(A-B) identity, trig cross-ref honest); the perpendicular case
1+m1m2=0 (the 4/3 vs -3/4 witness — the geometry 12.3 chain continues); the 36.8698976 deg
worked angle; parallel = equal slopes.
(v) "The Chapter in One Machine Map" — the closing synthesis: the six lessons as one instrument
(frame -> metric -> centres -> polar -> locus -> shift+slope); a table walking each lesson's
machine; the handoff to ch.2 'Straight Lines' (slope becomes the equation's business) + the
exam callout.

## 4. FIGURES — >= 8 body SVG + >= 3 solution figures (code-computed, vivid palette, red/amber
family). REQUIRED: F1 the shift of origin (old frame, new frame at (2,3), the point (7,10) with
both addresses); F2 the circle re-centred (X^2+Y^2=16 at the new origin); F3 the invariants
census (same triangle both frames, same area marked); F4 completing-the-square parabola
(x^2+4x+5 -> (x+2)^2+1, vertex (-2,1) marked); F5 slope as rise-over-run on (1,2)->(4,6);
F6 the inclination quadrant map (45 deg direction vs 135 deg); F7 the angle between two lines
(the two lines, theta marked, the 36.8698976 deg witness); F8 the chapter machine map (six
stations, badge law). >= 3 solution figures.

## 5. BLOCKS — heading/para/callout(definition-theorem-insight-warn-exam)/terms(8-10)/equation
(tags (1.26)-(1.30) only)/derivation/example(Cengage chain)/figure/table(>=2: the invariants
table; the slope-readings table)/list/quiz/exercises/formula(5-6 cards).

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [1, 3, 4, 3, 1] (key 13431). Questions on:
the shift machine (new coordinates of (7,10) when origin (2,3)), what survives the shift,
the slope of 2x+3y=6, the perpendicular slope of 4/3, the inclination of the (-3,-3) direction.
Options 4-5 each, `answer` 0-based, `explain` always present.

## 7. EXERCISES — exactly 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, all ORIGINAL, Cengage chains,
>= 3 with solution figures.

## 8. FORMAT LAWS — identical to spec-cg101.md section 8 (floor >= 8600; DOUBLE backslashes; no
carets outside $...$; U+2212; no placeholders; exact import line; helpers before export; verify
with bun -e on lessonCg106/part-cg106).
Report back: file path, measured word count, figure count, any unhonored engine value (none).
