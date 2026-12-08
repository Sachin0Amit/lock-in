# SPEC cg104 — Coordinate Geometry 1.4 "Polar Coordinates" (RUN 148, Task 148-d)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/cg-ch01-wip/part-cg104.ts`**
Export `export const lessonCg104: Lesson` — complete TS lesson, TypeScript-clean, LockIn Coordinate
Geometry voice. **Write in at least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST:
- `/home/z/my-project/docs/research/CG_CH01_MASTER_PLAN.md`
- `/home/z/my-project/scripts/pin_check_cg148.py` — the `cg104` section pins YOUR numbers (ALL GREEN). Honor EVERY value.
- `/home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts` — format exemplar (SHAPE only; the geo exemplars are recycled).
- `/home/z/my-project/src/data/library/types.ts`.

## 1. IDENTITY (verbatim)

```ts
export const lessonCg104: Lesson = {
  id: 'cg-polar-coordinates',
  number: '1.4',
  title: 'Polar Coordinates',
  concepts: ['the pole', 'the polar axis', 'radius vector', 'polar angle', 'coordinate conversion', 'negative radius', 'polar equations of curves', 'the atan2 machine'],
  objectives: [...6 verb-led objectives...],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'geo-angles-types-pairs-and-measures'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [...],
}
```

## 2. ENGINE — every pinned number in pin_check_cg148.py's `cg104` section must appear with exactly these values
Polar->Cartesian: (5, 53.1301024 deg)->(3,4); (sqrt(2), 135 deg)->(-1,1); (4, 210 deg)->(-3.4641016,-2).
Cartesian->polar: (3,4)->(5, 53.1301024 deg) [atan2(4,3)=0.9272952 rad]; (-1,1)->(sqrt(2)=1.4142136,
135 deg); (-2,-2sqrt(3))->(4, 240 deg); (1,-1)->(sqrt(2), 315 deg). Non-uniqueness: (5,53.1301024)=
(5,413.1301024)=(-5,233.1301024). Negative radius: (-3, 53.1301024) = (3, 233.1301024) = the
Cartesian point (-1.8,-2.4). Polar distance: (3,0 deg),(4,90 deg)->5; (2,30 deg),(3,150 deg)->
sqrt(19)=4.3588989. Equation conversions: x^2+y^2=25->r=5; y=x->theta=45 deg; x=4->r cos(theta)=4;
x^2+y^2=4x->r=4cos(theta); r=2a cos(theta) circle centre (a,0) with witness (3, 5.1961524) on the
centre-(3,0) radius-3 circle (a=3, theta=60 deg).

## 3. STRUCTURE
Opening: the Cartesian address is street-and-avenue; polar is compass-and-range — distance and
direction from a fixed lamp (the pole). Then:
(i) "The Polar Frame" — the pole O, the polar axis (the ray), (r, theta); radius vector; the
convention theta measured anticlockwise from the polar axis; the honest FOLD: a NAMED terms entry
"Coordinate Conversion" (glossary mode) that defines the conversion pair and is USED in the prose.
(ii) "Conversion: Both Directions" — x = r cos(theta), y = r sin(theta) PROVED from the right
triangle; the inverse r = sqrt(x^2+y^2), theta = atan2(y,x) with the QUADRANT CARE (the atan2
machine and why arctan(y/x) alone lies); the four pinned quadrant witnesses; the pole's address
degeneracy (r=0, any theta).
(iii) "The Honest Non-uniqueness" — (r, theta) = (r, theta + 360k) = (-r, theta + 180); the
negative-radius meaning (walk the OPPOSITE ray); the (-3, 53.1301024) witness; why Cartesian
addresses are unique but polar names are a FAMILY — and why mathematicians keep both.
(iv) "Distance and Equations in Polar" — the polar distance formula PROVED from the cosine rule
(geo cross-ref); the two pinned distance witnesses; converting equations BOTH ways (the four
pinned conversions); the standard polar curves: r = a (circle at the pole), theta = alpha (line
through the pole), r = 2a cos(theta) (circle through the pole, centre (a,0)) with the (3,5.1961524)
witness PROVED, r = 2a sin(theta) (centre (0,a)).
(v) The historical register (one honest block): Newton's Method of Fluxions (c. 1671), Jakob
Bernoulli 1691, the earlier Cavalieri/Gregory foreshadows, Fontana's 'polar' naming — from the
web ground, our own words.
Close: when polar wins (rotation, rays, circles centred at the pole) + exam callout.

## 4. FIGURES — >= 8 body SVG + >= 3 solution figures (code-computed, vivid palette, orange/teal
family). REQUIRED: F1 the polar frame (pole, polar axis, a point at (5, 53.13 deg) with r and
theta marked); F2 the conversion right triangle (r, theta, x, y); F3 the quadrant-care wheel
(the atan2 lie: (3,4) vs (-3,4) same arctan different angles); F4 the non-uniqueness family
(same point, three names); F5 the negative-radius walk ((-3, 53.13) lands opposite); F6 the
polar-distance triangle (cosine-rule picture); F7 the r=2a cos(theta) circle construction
(centre (3,0), the theta=60 witness); F8 the four standard curves gallery (r=a, theta=alpha,
r=2a cos, r=2a sin). >= 3 solution figures.

## 5. BLOCKS — heading/para/callout(definition-theorem-insight-warn-historical-exam)/terms(8-10,
INCLUDE the 'Coordinate Conversion' terms entry — the glossary fold)/equation(tags (1.15)-(1.19)
only)/derivation/example(Cengage chain)/figure/table(>=2: the conversion witness table; the
standard-curves table)/list/quiz/exercises/formula(5-6 cards).

## 6. QUIZ — exactly 5 items, answer indices EXACTLY [2, 3, 1, 2, 2] (key 23122). Questions on:
the conversion pair, the quadrant care (which theta for (-1,1)), the negative-radius meaning,
the polar equation of x^2+y^2=25, the polar distance between (3,0 deg) and (4,90 deg).
Options 4-5 each, `answer` 0-based, `explain` always present.

## 7. EXERCISES — exactly 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, all ORIGINAL, Cengage chains,
>= 3 with solution figures.

## 8. FORMAT LAWS — identical to spec-cg101.md section 8 (floor >= 8600; DOUBLE backslashes; no
carets outside $...$; U+2212; no placeholders; exact import line; helpers before export; verify
with bun -e on lessonCg104/part-cg104).
Report back: file path, measured word count, figure count, any unhonored engine value (none).
