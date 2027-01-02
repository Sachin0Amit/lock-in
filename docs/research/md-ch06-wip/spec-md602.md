# SPEC md602 — seat 6.2 'Rolling Bearings: the L10 Arithmetic' (machine-design ch.6, ENG RUN 60)

## Output contract
File: `docs/research/md-ch06-wip/part-md602.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M25, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdU` (palette `c852`, font `f852`; copy the helper PATTERN
from `docs/research/md-ch05-wip/part-md501.ts` — the mdQ family lines ~35-66 —
renamed mdU*: the Svg/Txt/Halo/Line/Circ/Dot/Arrow/Poly/Rect/Pill helpers with
`c852 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }`,
`f852 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`;
no template literals, no `$` anywhere; the dot helper uses `cy=` for centers),
body figures F1..F6 as local functions (mdUF1..mdUF6), then
`export const lessonMd602: Lesson = { ... }` and
`export default lessonMd602`.
Lesson: `id: 'md-rolling-l10-arithmetic'`, `number: '6.2'`,
`title: 'Rolling Bearings: the L10 Arithmetic'`,
`concepts: ['rolling contact bearing', 'basic dynamic load rating', 'L10 life', 'equivalent dynamic load', 'radial and thrust factors', 'reliability adjustment', 'variable loading', 'static load rating']`,
`prerequisites: ['md-journal-petroff-beyond']`,
`sources: ['eng-md-ch6-shigley-bearings', 'eng-md-ch6-khurmi-bearings', 'eng-md-ch6-mrcet-bearings', 'eng-md-ch6-gate-lines']`.

## The pins (scripts/pin_check_md6.py 77/77 — write EXACTLY)
- Open INSIDE the child's world (a heavy suitcase on many tiny marbles — push
  it and it glides; count how far it glides before the marbles dent, and you
  have the L10 game: a CATALOG of life measured in millions of turns) BEFORE
  any formal term; home-first analogies; name-and-gloss; the formal
  definition callout carries 'In five-year-old words: ...'; warm coach voice.
- Chapter-arc beats: 6.1 priced the sliding world (the film); 6.2 prices the
  ROLLING world — the balls and rollers whose contact is a tiny Hertzian
  spot, whose failure is fatigue, and whose catalog is one equation.
- THE TWO WORLDS table/list: sliding = fluid film, cheap, quiet, needs oil
  discipline, lower start friction penalty NONE at speed vs rolling = point/
  line contact, fatigue-limited, seal-and-grease discipline, LOW STARTING
  friction (the MRCET advantages line: low starting and running friction,
  both radial and thrust carry, momentary overload tolerance — as OUR words).
- OUR deep-groove shelf 6208/6209/6210/6211 DECLARED (C = 29,100/31,900/
  35,100/43,000 N): the shelf-table block with bore/OD/width and C, C0
  (6208 40/80/18, 6209 45/85/19, 6210 50/90/20, 6211 55/100/21; C0 17,800/
  20,700/23,300/28,500) — ALL DECLARED AS OUR SHELF, never cited as a
  real catalog.
- THE SPINE WALK: seat 6210-class **C = 35,100 N**, pure radial **P_r =
  13,000 N -> L10 = (C/P)³ = 2.7³ = 19.683 EXACT million revolutions**;
  **L_h = L10·1e6/(60·720) = 455.625 EXACT h** at n = 720 rpm; **days at
  8 h/day = 56.953125 EXACT** (the full walk shown once, honestly).
- THE LAW ITSELF: L10 = (C/P)^a million rev, **a = 3 for ball, 10/3 for
  roller**; the exponent named as the CONTACT GEOMETRY's fingerprint
  (point contact vs line contact); the 10 at L10 named (90 percent survive).
- RELIABILITY LADDER: a1 declared 1.00/0.53/0.21 at 90/96/99 percent:
  **L96 = 0.53·19.683 = 10.431990 EXACT million, L99 = 0.21·19.683 =
  4.133430 EXACT million** — reliability is EXPENSIVE in life (each extra
  9 -> 6 points costs half the survivors' life).
- COMBINED LOAD: X = 0.56, Y = 1.4, V = 1 (inner ring rotates), e = 0.42
  DECLARED; the gate test **Fa/(V·Fr) = 3000/8000 = 0.375 <= 0.42** so the
  X,Y branch holds: **P_eq = X·V·Fr + Y·Fa = 0.56·8000 + 1.4·3000 = 4480 +
  4200 = 8680 EXACT N**; L10 = (35,100/8680)³ = **66.124465 million**,
  L_h = **1530.658921 h** (the combined duty nearly triples the life —
  the smaller equivalent load buys it).
- ROLLER COMPARE at the SAME C/P = 2.7: **L10 = 2.7^(10/3) = 27.408118
  million**, ratio to ball **2.7^(1/3) = 1.392477** — the line contact's
  exponent, not a bigger C, is what a roller buys.
- DUTY-CYCLE CUBE MEAN: P1 8000 @ 40 percent, P2 5000 @ 35 percent, P3
  12000 @ 25 percent (the heavy surge): **P_m = (0.4·8000³ + 0.35·5000³ +
  0.25·12000³)^(1/3) = (6.8055e11)^(1/3) = 8796.029545 N** — sits between
  P2 and P3, pulled up by the surge (the CUBE owns the average: name why —
  damage goes as P³, so the peaks speak loudest); **L10 = (35,100/8796.029545)³
  = 63.542063 million, L_h = 1470.881089 h**.
- STATIC GLANCE: the dynamic rating prices FATIGUE; the static rating C0
  prices the dent (permanent deformation at standstill/shock): **P0 =
  max(X0·Fr + Y0·Fa, Fr) with X0 0.6, Y0 0.5 declared = max(6300, 8000) =
  8000 EXACT N; s0 = C0/P0 = 23,300/8000 = 2.9125 EXACT** — healthy cover.
- Engine truth (NEVER shipped as numbers): doubling C/P buys 8x life at
  a = 3; 2^(10/3) = 10.079368 for rollers — the exponent is the lever.

## Figure plan (body F1..F6, all mdU*, all aria-label, fontSize >= 9.5, in-viewBox)
- F1 the rolling anatomy: the deep-groove bearing cross-section — inner ring,
  outer ring, one ball, the cage hint, the contact SPOT marked (the Hertzian
  ellipse) with the load path; labels plate-backed.
- F2 the two worlds side-by-side: sliding (the film crescent, from 6.1)
  vs rolling (the ball spot) with three honest lines each (friction story,
  failure mode, oil discipline); two panels, no clutter.
- F3 the shelf ladder: OUR 6208->6211 as bars of C (29,100/31,900/35,100/
  43,000) with C0 marked, the spine seat 6210 highlighted, the load line at
  P_r 13,000 crossing (C/P visible).
- F4 the life curve: L10 in million rev on a log-style y axis vs C/P, the
  cube-law curve for ball and the 10/3 curve for roller BOTH drawn, OUR
  two points (2.7, 19.683 ball) and (2.7, 27.408 roller) pinned.
- F5 the combined-load map: the e-gate as a quadrant (Fa/(VFr) on x, the
  X/Y branch boundary at e 0.42), OUR point at 0.375 inside the X,Y region,
  the P_eq arithmetic strip 4480 + 4200 = 8680 EXACT.
- F6 the duty-cycle bars: the three duty blocks (40/35/25 percent) with
  their P values and the cube-mean verdict P_m 8796.029545 pulled toward
  the surge (a bar chart with the arithmetic-mean marker DIFFERENT from
  the cube mean — the teaching point).

## Exercises (15, census 3/3/3/3/2/1 on L1..L6, Sol./Now,/So,/Hence/∴ staircase)
- L1 x3: definition-flavored (what the 10 in L10 names; why the exponent is
  contact geometry; why the shelf is declared, not copied).
- L2 x3: arithmetic (L10 = 19.683 EXACT; L_h = 455.625 EXACT; days =
  56.953125 EXACT).
- L3 x3: reliability walk (L96 = 10.431990, L99 = 4.133430 EXACT; the cost
  of +9 -> +6 points reasoned from the a1 ladder; P0 = 8000 EXACT and s0 =
  2.9125 EXACT) — ONE carries solution figure mdUS1 (the life ladder bars
  19.683/10.431990/4.133430).
- L4 x3: combined load (the e-gate test 0.375 <= 0.42; P_eq = 8680 EXACT;
  L10 = 66.124465 and L_h = 1530.658921) — ONE carries solution figure
  mdUS2 (the e-gate map with OUR point).
- L5 x2: roller compare (2.7^(10/3) = 27.408118 and the ratio 1.392477; the
  duty cube mean P_m = 8796.029545 and why the surge owns it).
- L6 x1: the synthesis (the full selection-style walk on the combined duty:
  e-gate, P_eq, L10, L_h, static s0, verdict).

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdUS1, mdUS2); >= 6 body figures (mdUF1..mdUF6) in the c852 design
system; aria-label on every svg, fontSize >= 9.5, in-viewBox, labels on
plates or haloed never on strokes, NO `^` (unicode superscripts only), no
`$`, no LaTeX commands inside svg text; quiz 5 questions x 5 options with
the seated key [2,0,4,0,3] (answers EXACTLY in that order — option index,
zero-based) and every explain >= 60 chars; prereq chip
md-journal-petroff-beyond.
