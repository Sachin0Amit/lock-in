# SPEC geo804 — GEOMETRY lesson 8.4 'Inscribed, Circumscribed and the Regular Polygons' (RUN 137, seat D, Task ID 5-D, chapter-closing seat)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two
files below. Read NOTHING of the protocol; this spec + the exemplar + the types file are your
whole world.

## Deliverables (both under docs/research/geo-ch08-wip/)

1. **part-geo804.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch07-wip/part-geo701.ts — READ IT FIRST: lines 1–70 for the helper/palette
   pattern, one full theory section, one full exercises block; mimic the shape EXACTLY).
2. **v-geo804.ts** — the verify-first ENGINE + PIN harness (exemplar: v-geo71.ts in the same
   dir — READ IT: ENGINE section with the pure-math checks, PIN section that imports
   './part-geo804' behind an `existsSync(new URL('./part-geo804.ts', import.meta.url))` guard
   (staged-seat tolerant: missing part = engine-only, exit 0), then `await runPins()` and the
   same bottom-harness verdict print as the exemplar). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch08-wip/v-geo804.ts` and iterate until **ALL GREEN**.

## STAGED-SEAT LAW (binding)

Write part-geo804.ts EARLY AND OFTEN: first Write lands header + palette + helpers + opening
sections in your first minutes; then APPEND section by section (Edit-insert each before the
final `/* -- APPEND TAIL (sections land above this line) -- */` marker). Valid TypeScript at
EVERY stop point. Same for v-geo804.ts (engine first, pins second).

## Lesson identity (verbatim census)

- id: `geo-inscribed-circumscribed-and-the-regular-polygons` · number: `'8.4'` · title:
  `'Inscribed, Circumscribed and the Regular Polygons'` (EXACT).
- prerequisites: `['geo-tangents-and-similar-figures-by-construction',
  'geo-angles-in-a-circle-centre-circumference-segment', 'geo-chords-and-arcs-the-first-circle-theorems',
  'geo-polygons-vertex-side-angle-sums-convexity']`
- concepts: 'incircle', 'circumcircle', 'incenter', 'circumcentre', 'compass walk',
  'regular polygon', 'constructible n-gon', '15-gon arc trick'.
- objectives: 5–7 lines. sources: `['geo-ch08-master-plan']`.

## Palette c84 (deep teal family — hard hexes)

ink `#115e59` · mid `#0d9488` · teal `#0f766e` · amber `#d97706` · orange `#ea580c` ·
red `#dc2626` · green `#16a34a` · panel `#ccfbf1` · panel2 `#ffedd5` · sep `#99f6e4` ·
faint `#5eead4` · white `#ffffff` · paper `#f0fdfa`. Prefix ALL helpers/consts geo84 (c84,
geo84Txt, geo84Line, geo84Dot, geo84Poly, geo84RA, geo84Head, geo84Arc …) — self-namespaced,
no other palette. SVG text plain (no $, no TeX; minus U+2212). role="img" + title/desc on
every figure svg; stroke-width ≥ 1.2; labels match prose; no overlap/clipping at 390/1280.

## The pinned numbers (scripts/pin_check_geo137.py 73/73 GREEN — engine wins over spec)

- Witness triangle A(0,0), B(4,0), C(0,3) (the 3-4-5 right triangle): s=6, K=6,
  inradius r=K/s=1; incenter (1,1); distance to ALL three sides = 1 (to AB y=0: 1; to AC
  x=0: 1; to BC line 3x+4y=12: |3+4−12|/5 = 1).
- Circumcentre = midpoint of the hypotenuse (2, 1.5); R=2.5; OA=OB=OC=2.5 (Thales again).
- Euler's formula OI² = R²−2Rr = 6.25−5 = 1.25 → OI = 1.1180340; coordinate distance
  (2,1.5)→(1,1) = √1.25 AGREES.
- Incircle construction (Euclid IV.4): bisect ANY two angles → the intersection is the
  incenter; drop the perpendicular to one side for the radius.
- Circumcircle construction (Euclid IV.5): bisect any two SIDES (perpendicular bisectors) →
  the intersection is the circumcentre; the arc through any vertex gives R.
- Inscribed regulars in r=5: equilateral side 2·5·sin60° = 5√3 = 8.6602540 (central 120°,
  height 7.5, area (side²√3)/4 = 75√3/4 = 32.4759526); square side 5√2 = 7.0710678
  (diagonal 10 = 2r; the circumscribed square has side 10); pentagon side 2·5·sin36°
  = 5.8778525, diagonal φ·side = 9.5105652.
- Hexagon: side = r = 5 (chord 60°); area (3√3/2)·25 = 64.9519053; perimeter 30; the
  compass walk (six radius steps) IS the construction.
- The 15-gon arc trick: 60° − 36° = 24° = 360°/15 (Euclid IV.16 — hexagon step minus
  pentagon step).
- Pentagon ground (IV.10-11): the 36-72-72 isosceles first (base angles double the apex),
  then the three-vertex circle; φ = (1+√5)/2 = 1.6180340 carries √5 (the 8.1 ground).
- Equilateral incircle/circumcircle dual: same centre; r_in = R/2 (2.5 at R=5).
- Constructible census (n = 2^a × distinct Fermat primes 3,5,17,257,65537): 3,4,5,6,8,10,
  12,15,17,20 YES; 7,9,11,13,14,18,19 NO; Gauss's 17-gon constructible (degree 8, a
  2-power); heptagon central angle 360/7 = 51.4285714° not constructible.
- Honest deferral: the complete Euclid IV.11 pentagon blueprint is DESCRIBED (golden-ratio
  side machine), not reproduced step-for-step.

## Content arc (sections in this order)

1. The two circle-contact problems: the circle INSIDE (tangent to all three sides) and the
   circle AROUND (through all three vertices) — the incircle/circumcircle duality stated
   with the 3-4-5 witness plate.
2. The incircle construction (IV.4) numbered script + justification (bisectors meet at one
   point; equidistant from all sides) + figure; the inradius formula r=K/s as the check.
3. The circumcircle construction (IV.5) numbered script + justification (perp bisectors
   meet; equidistant from all vertices) + figure; the right-triangle shortcut
   (hypotenuse midpoint, Thales).
4. Euler's incenter-circumcentre formula OI²=R²−2Rr verified on the witness + the honest
   note (R≥2r, equality iff equilateral) + figure.
5. The regular polygons on a circle: the compass walk for the hexagon (side=r), the
   square's two-perpendicular-bisectors, the equilateral's 120° chords, the pentagon's
   golden ground — each with figure; the side-engine table s=2r·sin(180°/n) for n=3..8.
6. The 15-gon arc trick and the constructible census (the Fermat-prime criterion at this
   book's level; Gauss 1796) + the honest no-list + figure (the arc dial).
7. Chapter-closing synthesis: what the ruler-and-compass discipline contributed across 8.1-8.4
   (the postulates → the constructions → the impossibles), the forward links (ch.9 areas:
   Heron's formula will REUSE the 3-4-5 witness; the sector/segment language returns).

## Blocks (the BOOK_FORMAT contract — the exemplar shows each)

- ≥ 3 `example` Illustrations (Cengage chain; crisp titles; steps arrays; connectives; no
  step numbers; terminal answer).
- ≥ 2 `derivation` blocks (the incenter equidistance argument; the side-engine
  s=2r·sin(180°/n) chord derivation).
- ≥ 1 `equation` with \tag; ≥ 1 `table` (the side-engine table n=3..8 with exact forms:
  5√3, 5√2, 5.8778525, 5, ...); ≥ 1 `terms`; ≥ 2 `callout` mix; `formula` cards; `list`
  marker 'roman' where apt.
- ≥ 8 body `figure` SVGs (the dual incircle/circumcircle witness; IV.4 script plate; IV.5
  script plate; the Euler OI figure; the hexagon compass walk; the square build; the
  pentagon golden ground; the 15-gon arc dial).
- `quiz`: EXACTLY 5 items, 5 options each, answer indices **[1,2,4,0,3]** (PINNED).
- `exercises`: **15 questions**, L1→L6 spread (≈3-3-3-2-2-2), each with full worked
  `solution` steps array + terminal `answer`; include: the 3-4-5 incircle+circumcircle build
  with the Euler check; an r=5 hexagon walk; a square-in-circle build; the 15-gon trick;
  the r=K/s check on a fresh triangle (13-14-15: s=21, K=84, r=4 — compute!); one L5
  pentagon-diagonal φ computation; one L6: why R≥2r (Euler's inequality, honest sketch).
- ≥ 3 SOLUTION figures (the witness plate with both circles, the walk, the arc dial).

## TeX-escaping law (ABSOLUTE)

Every backslash inside a TS string literal is DOUBLED (`$\\frac{1}{2}$`, `$\\sqrt{3}$`,
`\\triangle`). Never single. `result:` fields ride `$...$` clause-wise; derivation titles and
step labels PLAIN. Inline prose math inside `$...$`.

## Words + honesty

Floor: **≥ 8,000 words** (pin harness asserts; aim 9–10k). Every printed number appears in
v-geo804.ts; exam-style items labelled; study-never-reproduce; ids stable; no other lesson's
content. NOTE: verify the 13-14-15 numbers yourself before printing (Heron: K=√(21·8·7·6)
= √7056 = 84, r = 84/21 = 4).

Return (final message): the two file paths + a ≤15-line summary (word count, engine/pins
score, figures count, quiz key echo).
