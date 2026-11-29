# SPEC geo801 — GEOMETRY lesson 8.1 'The Compass-and-Straightedge Discipline' (RUN 137, seat A, Task ID 5-A)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two
files below. Read NOTHING of the protocol; this spec + the exemplar + the types file are your
whole world.

## Deliverables (both under docs/research/geo-ch08-wip/)

1. **part-geo801.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch07-wip/part-geo701.ts — READ IT FIRST: lines 1–70 for the helper/palette
   pattern, one full theory section, one full exercises block; mimic the shape EXACTLY).
2. **v-geo801.ts** — the verify-first ENGINE + PIN harness (exemplar: v-geo71.ts in the same
   dir — READ IT: ENGINE section with the pure-math checks, PIN section that imports
   './part-geo801' behind an `existsSync(new URL('./part-geo801.ts', import.meta.url))` guard
   (staged-seat tolerant: missing part = engine-only, exit 0), then `await runPins()` and the
   same bottom-harness verdict print as the exemplar). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch08-wip/v-geo801.ts` and iterate until **ALL GREEN** (engine 0 fail,
   pins 0 fail).

## STAGED-SEAT LAW (binding)

Write part-geo801.ts EARLY AND OFTEN: first Write lands the header + palette + helpers +
the opening sections within your first working minutes; then APPEND section by section
(Edit-insert each new section immediately before the final `/* -- APPEND TAIL (sections land
above this line) -- */` marker, exactly the part-geo701.ts convention). The file must be
valid TypeScript at EVERY stop point. Same for v-geo801.ts (engine first, pins second).

## Lesson identity (verbatim census)

- id: `geo-the-compass-and-straightedge-discipline` · number: `'8.1'` · title:
  `'The Compass-and-Straightedge Discipline'` (EXACT — it matches book.ts plannedLessons).
- prerequisites (exact ids, this order): `['geo-the-undefined-words-and-the-defined-ones',
  'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof',
  'geo-the-congruence-criteria-sas-asa-aas-sss-rhs']`
- concepts (5–8): e.g. 'straightedge', 'collapsing compass', 'construction', 'postulate',
  'bisect', 'constructible angle', 'impossible construction'.
- objectives: 5–7 "by the end you will be able to…" lines.
- sources: cite `['geo-ch08-master-plan']` (SOURCE_LOG key).

## Palette c81 (deep pine family — hard hexes, all figures)

ink `#064e3b` · mid `#047857` · teal `#0f766e` · amber `#d97706` · orange `#ea580c` ·
red `#dc2626` · green `#16a34a` · panel `#d1fae5` · panel2 `#fef3c7` · sep `#a7f3d0` ·
faint `#6ee7b7` · white `#ffffff` · paper `#ecfdf5`. Prefix every helper/const with geo81
(c81, geo81Txt, geo81Line, geo81Dot, geo81Poly, geo81RA, geo81Head, geo81Arc …) — self-namespaced,
NO import of other parts, no other palette. SVG text = plain text only (NO `$`, NO TeX; minus is
U+2212 −). Every figure svg carries role="img" + <title> (+ <desc>), viewBox, stroke-width ≥ 1.2,
labels that appear in the prose terminology, no text overlap/clipping at 390 and 1280 widths.

## The pinned numbers (scripts/pin_check_geo137.py 73/73 GREEN — the engine wins over the spec)

- Equilateral on base 6: arcs r=6 from A(0,0), B(6,0) meet at apex (3, 3√3); height
  3√3 = 5.1961524; both sides 6 (SSS).
- The 60° walk: six radius steps of 60° close the circle (6×60=360) — the regular-hexagon
  register; chord subtending 60° = r (2r sin 30° = r).
- The 90° construction: 60 + 30 (bisect the 60) = 90; the semicircle (Thales) register too.
- Angle ladder: 45 = 90/2; 22.5 = 45/2; 15 = 30/2; 75 = 45+30; 105 = 90+15; 120 = 60+60.
- Pentagon ground: diagonal/side = φ = (1+√5)/2 = 1.6180340; φ² = 1+φ; √5 constructible
  from the unit (legs 1,2 right triangle → hyp √5 = 2.2360680).
- Impossibles: cos(20°) satisfies 8x³−6x−1=0 (cubic ⇒ 60° NOT trisectable); cube doubling
  needs ∛2 = 1.2599210 (Delian altar); π transcendental (Lindemann 1882) ⇒ no circle
  squaring; Wantzel 1837; Gauss 1796 (age 19) the regular 17-gon.
- Constructible n-gons: n = 2^a × (distinct Fermat primes 3,5,17,257,65537):
  3,4,5,6,8,10,12,15,16,17,20 YES; 7,9,11,13,14,18,19 NO; heptagon central angle 360/7
  = 51.4285714°.
- Collapsing compass (Euclid) vs modern fixed compass; I.2 re-places a length without a
  marked ruler.

## Content arc (sections in this order)

1. The two tools and the three postulates they dramatise (straightedge = unmarked, compass =
   collapsing); why constructions are PROOFS with instruments; Euclid I.1 as the founding move.
2. The equilateral construction (I.1) worked fully with its SSS justification + figure.
3. The compass-walk and the 60° register (hexagon preview) + figure.
4. The bisection family preview: 60→30→15, 90→45→22.5 (each bisect is one compass move);
   the constructible-angle ladder + figure (the dial).
5. The constructible-angle theory, honestly bounded: which angles are in the ladder
   (sums/differences/halves of 60 and 90), which are not (20°); the three famous
   impossibles (trisection, cube doubling, circle squaring) with the cubic-degree and
   transcendence reasons stated at this book's level + the Wantzel/Gauss/Lindemann credit.
6. The Fermat-prime polygon criterion + the yes/no census table (n ≤ 20) + Gauss's 17-gon.
7. Why the discipline survived the calculator: constructions as existence proofs, the
   collaterals (SSS/CPCT justifications) — link forward to 8.2.

## Blocks (the BOOK_FORMAT contract — the exemplar shows each)

- ≥ 3 `example` Illustrations (Cengage chain: title = crisp problem statement, steps array,
  one move per line, connectives Now,/So,/Hence…, NO step numbers, terminal answer field).
- ≥ 2 `derivation` blocks (e.g. why the I.1 arcs meet where they meet; why φ carries √5).
- ≥ 1 `equation` with \tag, ≥ 1 `table` (the yes/no constructible census), ≥ 1 `terms` block,
  ≥ 2 `callout` (definition/theorem/insight/exam/historical mix), `formula` cards for the
  must-recall facts, `list` blocks with marker 'roman' where the style calls for (i)(ii)(iii).
- ≥ 8 body `figure` SVGs (the two-tools plate, I.1 two-arc equilateral, hexagon compass walk,
  the 90° construction, the bisect ladder dial, the impossibles plate, the Fermat census
  could be table + one figure, the 17-gon glimpse).
- `quiz`: EXACTLY 5 items, 5 options each, answer indices **[2,4,0,1,3]** (the key is PINNED
  — item order and option order built around it; explain fields say why the wrong options fail).
- `exercises`: **15 questions**, levels L1→L6 spread (roughly 3-3-3-2-2-2), each with a full
  worked `solution` as a steps array + terminal `answer`; include construction-justification
  items (exam-style labelled honestly), an L5/L6 impossibility-reasoning pair, and ONE L6
  research item (Gauss's 17-gon degree-8 tower stated, not reproduced in full).
- ≥ 3 SOLUTION figures (SVG construction-step plates inside solutions where they aid — e.g.
  the I.1 arc-geometry, the ladder, the 15-gon arc trick belongs to 8.4 not here; use the
  hexagon-walk and the equilateral plates).

## TeX-escaping law (the eaten-TeX disease — ABSOLUTE)

Every backslash inside a TS string literal is DOUBLED: write `$\\frac{1}{2}$`,
`$\\sqrt{3}$`, `\\triangle`, `\\tag{1}`. A single `\f` inside a quoted string becomes a
FORM FEED and KaTeX silently dies — never emit single-backslash TeX. In `result:` fields the
math rides `$...$` clause-wise (short clauses that can break on mobile); derivation titles
and step labels are PLAIN words (no $). Prose keeps inline math inside `$...$`.

## Words + honesty

Floor: **≥ 8,000 words** (countLessonWords — the pin harness asserts it; aim 9–10k).
Never inflate claims; label exam-style items; every number you print must appear in your
v-geo801.ts engine/pins; study-never-reproduce (the NCERT/Euclid ground informs, nothing is
copied). ids stable; no other lesson's content.

Return (final message): the two file paths + a ≤15-line summary (word count, engine/pins
score, figures count, quiz key echo).
