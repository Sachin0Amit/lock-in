# SPEC geo902 — GEOMETRY lesson 9.2 'Heron's Formula, Derived' (RUN 138, seat B, Task ID 138-B)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two
files below (plus your own harness). Read NOTHING of the protocol; this spec + the exemplars
are your whole world.

## Deliverables (both under docs/research/geo-ch09-wip/)

1. **part-geo902.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch08-wip/part-geo801.ts — READ IT FIRST: lines 1–100 for the
   helper/palette pattern, one full theory section, one full exercises block; mimic the shape
   EXACTLY. Also skim part-geo803.ts's exercises block).
2. **v-geo902.ts** — the verify-first ENGINE + PIN harness (exemplar:
   docs/research/geo-ch08-wip/v-geo801.ts — READ IT: ENGINE section with pure-math checks, PIN
   section importing './part-geo902' behind an existsSync guard (staged-seat tolerant), the
   same bottom-harness verdict print). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch09-wip/v-geo902.ts` and iterate until ALL GREEN (engine 0 fail, pins 0 fail).

## STAGED-SEAT LAW (binding)

Write part-geo902.ts EARLY AND OFTEN: first Write lands header + palette + helpers + opening
sections within your first minutes; then APPEND section by section (Edit-insert each new
section immediately before the final `/* -- APPEND TAIL (sections land above this line) -- */`
marker, the part-geo801.ts convention). Valid TypeScript at EVERY stop point. Same for v-geo902.ts.

## Lesson identity (verbatim census)

- id: `geo-herons-formula-derived` · number: `'9.2'` · title: `'Heron’s Formula, Derived'`
  (EXACT — matches book.ts plannedLessons; the apostrophe is the Unicode right single quote
  \u2019 in the title).
- prerequisites (exact ids, this order): `['geo-pythagoras-proved-the-theorem-earned',
  'geo-parallelograms-and-their-family-tree', 'geo-areas-of-rectangles-parallelograms-and-triangles']`
- concepts (5–8): e.g. 'semiperimeter', 'Heron’s formula', 'altitude algebra', 'surd',
  'rationalised area', 'cyclic quadrilateral door'.
- objectives: 5–7 lines. sources: `['geo-ch09-master-plan']`.

## Palette c92 (deep rose family — hard hexes, all figures; prefix helpers geo92)

ink `#881337` · mid `#e11d48` · teal `#0f766e` · amber `#d97706` · orange `#ea580c` ·
red `#dc2626` · green `#16a34a` · panel `#ffe4e6` · panel2 `#fef3c7` · sep `#fecdd3` ·
faint `#fda4af` · white `#ffffff` · paper `#fff1f2`. SVG text = plain text only (NO `$`, NO TeX;
minus is U+2212 −). Every figure svg: role="img" + <title> (+ <desc>), viewBox, stroke-width ≥ 1.2,
true-to-scale coordinates (compute them), no text overlap/clipping at 390 and 1280 widths.

## The pinned numbers (scripts/pin_check_geo138.py 98/98 GREEN — the engine wins over the spec)

Heron witnesses (a-b-c → s; s−a, s−b, s−c; K):
- 13-14-15 → s=21; 8,7,6; K = √7056 = **84** (the flagship witness).
- 3-4-5 → s=6; 3,2,1; K = √36 = **6**.
- 5-12-13 → s=15; 10,3,2; K = √900 = **30**.
- 5-5-6 → s=8; 3,3,2; K = √144 = **12**.
- 8-15-17 → s=20; 12,5,3; K = √3600 = **60**.
- 9-10-17 → s=18; 9,8,1; K = √1296 = **36**.
- 4-13-15 → s=16; 12,3,1; K = √576 = **24**.
- Equilateral side 6 → s=9; 3,3,3; K = √243 = **9√3 ≈ 15.5884573**.
- 11-12-13 → s=18; 7,6,5; K = √3780 = **6√105 ≈ 61.4817046**.
- Ratio 3:5:7, perimeter 300 → sides 60-100-140, s=150; 90,50,10; K = √6 750 000 = **1500√3 ≈ 2598.0762114**.

The AL-altitude algebra (base a = BC, sides b = CA, c = AB; foot L of the altitude from A):
- x = (a² + c² − b²)/(2a); h² = c² − x²; K = ½·a·h.
- 13-14-15 with a=14, b=15, c=13: x = (196+169−225)/28 = 140/28 = **5**; a−x = **9**;
  h² = 169−25 = 144 → h = **12**; K = 84. The hidden foot-split triples: 5-12-13 and 9-12-15.
- Same triangle with a=15, b=13, c=14: x = (225+196−169)/30 = 252/30 = **8.4**; h = √125.44 = **11.2**;
  K = ½·15·11.2 = **84** (one triangle, three base choices, one area — the invariance witness).
- Equilateral side 6: x = 3; h = √27 = **3√3 ≈ 5.1961524**; K = 9√3.

The factored form: 16K² = (a+b+c)(−a+b+c)(a−b+c)(a+b−c) — verified for 13-14-15
(42·16·14·12 = 112 896; /16 = 7056; √ = 84), 8-15-17, 9-10-17.

Brahmagupta's door (stated honestly, NOT proved): cyclic quadrilateral K = √((s−a)(s−b)(s−c)(s−d))
with s the semiperimeter; the rectangle check: sides 6,8,6,8 → s=14, K = √(8·6·8·6) = √2304 = **48**
(= the rectangle's own area — the sanity anchor). Heron history: Heron (Hero) of Alexandria
~10–75 CE, Metrica Book I, encyclopedic mensuration; the Archimedes attribution possibility
named as scholarship, not folklore.

## Content arc (sections in this order)

1. The problem Heron solved: three sides, NO altitude — ½·b·h stalls (the 9.1 door opened);
   history above, honest and short.
2. The formula stated with s; why the four factors are the "s and its three offcuts".
3. The AL derivation, part 1: the two-Pythagoras system for x and h (the full algebra of AL —
   the craft this shelf's algebra banking pays off).
4. The AL derivation, part 2: K = ½·a·h, the expansion, the factorisation into the s-form
   (show the difference-of-squares factorisations honestly); the factored form as the compact
   twin.
5. The witness battery table + the three-ways witness (13-14-15 by altitude, by Heron, by the
   hidden triples) + figure(s).
6. The craft: surd areas (9√3, 6√105, 1500√3 — irrational areas are answers, rationalise the
   narrative, decimal to the 7th place); when Heron WINS (no height; scalene with ugly
   altitude) and when the altitude route wins (right triangles — ½·leg·leg is faster).
7. The exam archetypes re-authored (never copied): side-from-area (equilateral area 9√3 →
   side 6), perimeter-and-ratio problems, the 3:5:7 roster; Brahmagupta's door + the
   cosine-law door named for Trigonometry; link forward to 9.3 (the circle's regions).

## Blocks (BOOK_FORMAT contract — the exemplar shows each)

- ≥ 3 `example` Illustrations (title = crisp problem statement, steps array, one move per
  line, connectives Now,/So,/Hence…, NO step numbers, terminal answer field).
- ≥ 2 `derivation` blocks (the AL system part 1; the factorisation part 2).
- ≥ 1 `equation` with \tag, ≥ 1 `table` (the Heron witness battery), ≥ 1 `terms` block,
  ≥ 2 `callout` (definition/theorem/insight/historical/exam mix), `formula` cards, `list`
  blocks marker 'roman' where the style calls for (i)(ii)(iii).
- ≥ 8 body `figure` SVGs (the sides-only problem plate; the AL altitude construction with the
  5/9 foot; the two-Pythagoras system diagram; the factorisation walk (boxes); the 13-14-15
  three-ways plate; the s-offcuts tangent picture; the 3:5:7 ratio triangle; the Brahmagupta
  door plate).
- `quiz`: EXACTLY 5 items, 5 options each, answer indices **[4,1,0,2,3]** (PINNED — item and
  option order built around it; explain fields say why wrong options fail).
- `exercises`: **15 questions**, levels L1→L6 spread (≈3-3-3-2-2-2), each a full worked
  `solution` as a steps array + terminal `answer`; include an L5 surd-area rationalisation and
  an L6 "which method wins and why" reasoning item; exam-style items labelled honestly.
- ≥ 3 SOLUTION figures (SVG inside solutions: the AL walk, the witness triangle to scale, a
  composite roster).

## TeX-escaping law (the eaten-TeX disease — ABSOLUTE)

Every backslash inside a TS string literal is DOUBLED: `$\\frac{1}{2}$`, `$\\sqrt{7056}$`,
`\\triangle`, `\\tag{1}`. A single `\f` becomes a FORM FEED and KaTeX silently dies — never
emit single-backslash TeX. Captions: the site renderer prepends 'Figure N —' itself, so
caption text starts DIRECTLY with the description — NEVER begin a caption with 'Figure N.'.
Derivation titles and step labels plain words (no $). Prose keeps inline math in `$...$`.

## Words + honesty

Floor: **≥ 8,000 words** (countLessonWords; the pin harness asserts it; aim 9–10k).
Never inflate; label exam items; every number you print must be checked in your v-geo902.ts
engine/pins (recompute it); study-never-reproduce. ids stable; no other lesson's content.

Return (final message): the two file paths + ≤15-line summary (word count, engine/pins score,
figures count, quiz key echo).
