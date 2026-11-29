# SPEC geo901 — GEOMETRY lesson 9.1 'Areas of Rectangles, Parallelograms and Triangles' (RUN 138, seat A, Task ID 138-A)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two
files below (plus your own harness). Read NOTHING of the protocol; this spec + the exemplars
are your whole world.

## Deliverables (both under docs/research/geo-ch09-wip/)

1. **part-geo901.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch08-wip/part-geo801.ts — READ IT FIRST: lines 1–100 for the
   helper/palette pattern, one full theory section, one full exercises block; mimic the shape
   EXACTLY. Also skim part-geo802.ts's exercises block).
2. **v-geo901.ts** — the verify-first ENGINE + PIN harness (exemplar:
   docs/research/geo-ch08-wip/v-geo801.ts — READ IT: ENGINE section with pure-math checks, PIN
   section importing './part-geo901' behind an existsSync guard (staged-seat tolerant), the
   same bottom-harness verdict print). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch09-wip/v-geo901.ts` and iterate until ALL GREEN (engine 0 fail, pins 0 fail).

## STAGED-SEAT LAW (binding)

Write part-geo901.ts EARLY AND OFTEN: first Write lands header + palette + helpers + the
opening sections within your first minutes; then APPEND section by section (Edit-insert each
new section immediately before the final `/* -- APPEND TAIL (sections land above this line) -- */`
marker, the part-geo801.ts convention). Valid TypeScript at EVERY stop point. Same for v-geo901.ts.

## Lesson identity (verbatim census)

- id: `geo-areas-of-rectangles-parallelograms-and-triangles` · number: `'9.1'` · title:
  `'Areas of Rectangles, Parallelograms and Triangles'` (EXACT — matches book.ts plannedLessons).
- prerequisites (exact ids, this order): `['geo-the-undefined-words-and-the-defined-ones',
  'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-pythagoras-proved-the-theorem-earned',
  'geo-parallelograms-and-their-family-tree']`
- concepts (5–8): e.g. 'area postulate', 'unit square', 'additivity', 'base and height',
  'dissection', 'altitude', 'common-base triangles'.
- objectives: 5–7 lines. sources: `['geo-ch09-master-plan']`.

## Palette c91 (deep blue family — hard hexes, all figures; prefix helpers geo91)

ink `#1e3a8a` · mid `#2563eb` · teal `#0e7490` · amber `#d97706` · orange `#ea580c` ·
red `#dc2626` · green `#16a34a` · panel `#dbeafe` · panel2 `#fef3c7` · sep `#bfdbfe` ·
faint `#93c5fd` · white `#ffffff` · paper `#eff6ff`. SVG text = plain text only (NO `$`, NO TeX;
minus is U+2212 −). Every figure svg: role="img" + <title> (+ <desc>), viewBox, stroke-width ≥ 1.2,
true-to-scale coordinates (compute them), no text overlap/clipping at 390 and 1280 widths.

## The pinned numbers (scripts/pin_check_geo138.py 98/98 GREEN — the engine wins over the spec)

- Unit squares: rectangle 5×3 = 15. Rectangles: 12×8 = 96; square side 9 → 81.
- Parallelogram base 10 height 4 → 40 (cut-and-slide: the slid triangle has height 4; the
  offset does not change area). Triangle ½·10·4 = 20.
- Right 3-4-5: legs 3,4 → K = 6 (3²+4²=5²). Right 24-32-40: ½·24·32 = 384 (24²+32²=1600=40²) —
  the "park" witness, cross-checked BOTH ways.
- The 13-14-15 bridge: base 14, sides 13 (AB) and 15 (CA); foot L splits 14 into 5 (near the
  AB end: x = (14²+13²−15²)/(2·14) = 140/28 = 5) and 9; h² = 13²−5² = 144 → h = 12;
  K = ½·14·12 = 84. Hidden triples in the foot split: 5-12-13 and 9-12-15.
- L-shape: 12×10 minus 7×5 notch → 85 (additivity: 96? no — 120−35=85).
- Common-base/same-parallels: two triangles on base 10, height 4 both → 20 each (equal areas).

## Content arc (sections in this order)

1. Area as a proved quantity: the unit-square axiom; the two area postulates (congruent
   figures have equal areas; areas add over dissection); why "area = base × height" is a
   THEOREM, not a definition.
2. The rectangle: tiling proof, machine b·h; witnesses above.
3. The parallelogram: the cut-and-slide dissection proved with congruence (the two flanks
   congruent by SAS/SSS); base/height discipline (height ⊥ base, NOT the slant side); figure.
4. The triangle: BOTH halves arguments (diagonal halves the parallelogram; the duplicate
   triangle completes a parallelogram); the ½·b·h machine; obtuse case — the altitude falls
   OUTSIDE the base, area unchanged (the 13-14-15 bridge worked fully, figure with the foot
   split 5/9 and h = 12).
5. Equal areas: triangles on the same base between the same parallels; the third-vertex sweep
   (area invariant as the apex slides along the parallel); why "same base, same height" equalises.
6. Additivity at work: composite regions reduce to the machine (the L-shape); the
   subtract-a-hole discipline; exam honesty.
7. The open door: when NO altitude is given (three sides only), ½·b·h stalls — Heron's
   formula (next lesson) needs only the sides; link forward.

## Blocks (BOOK_FORMAT contract — the exemplar shows each)

- ≥ 3 `example` Illustrations (title = crisp problem statement, steps array, one move per
  line, connectives Now,/So,/Hence…, NO step numbers, terminal answer field).
- ≥ 2 `derivation` blocks (e.g. the cut-and-slide congruence proof; why ½·b·h survives the
  obtuse foot).
- ≥ 1 `equation` with \tag, ≥ 1 `table` (the area-machine witness table), ≥ 1 `terms` block,
  ≥ 2 `callout` (definition/theorem/insight/exam mix), `formula` cards, `list` blocks marker
  'roman' where the style calls for (i)(ii)(iii).
- ≥ 8 body `figure` SVGs (unit-square tiling; rectangle machine; cut-and-slide dissection;
  the two-diagonal halves; the duplicate-triangle completion; the obtuse-altitude plate with
  the 5/9 foot; the same-parallels sweep; the L-shape composite).
- `quiz`: EXACTLY 5 items, 5 options each, answer indices **[3,2,0,1,4]** (PINNED — item and
  option order built around it; explain fields say why wrong options fail).
- `exercises`: **15 questions**, levels L1→L6 spread (≈3-3-3-2-2-2), each a full worked
  `solution` as a steps array + terminal `answer`; include an L5 obtuse-altitude computation
  and an L6 additivity/reasoning item; exam-style items labelled honestly.
- ≥ 3 SOLUTION figures (SVG inside solutions where they aid: the dissection, the obtuse
  altitude, the composite split).

## TeX-escaping law (the eaten-TeX disease — ABSOLUTE)

Every backslash inside a TS string literal is DOUBLED: `$\\frac{1}{2}$`, `$\\sqrt{3}$`,
`\\triangle`, `\\tag{1}`. A single `\f` becomes a FORM FEED and KaTeX silently dies — never
emit single-backslash TeX. Captions: the site renderer prepends 'Figure N —' itself, so
caption text starts DIRECTLY with the description — NEVER begin a caption with 'Figure N.'.
Derivation titles and step labels plain words (no $). Prose keeps inline math in `$...$`.

## Words + honesty

Floor: **≥ 8,000 words** (countLessonWords; the pin harness asserts it; aim 9–10k).
Never inflate; label exam items; every number you print must be checked in your v-geo901.ts
engine/pins (recompute it); study-never-reproduce. ids stable; no other lesson's content.

Return (final message): the two file paths + ≤15-line summary (word count, engine/pins score,
figures count, quiz key echo).
