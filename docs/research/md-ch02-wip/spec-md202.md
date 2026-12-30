# SPEC md202 — seat 2.2 'Tresca and von Mises Priced' (machine-design ch.2, ENG RUN 55)

## Output contract
File: `docs/research/md-ch02-wip/part-md202.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M11, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdH` (palette `c722`, font `f722`, the mdG pattern
renamed), body figures F1..F6 as local functions, then
`export const lessonMd202: Lesson = { ... }` and `export default lessonMd202`.
Lesson: `id: 'md-tresca-von-mises-priced'`, `number: '2.2'`,
`title: 'Tresca and von Mises Priced'`,
`concepts: ['Rankine', 'Tresca', 'von Mises', 'principal stress', 'maximum shear', 'distortion energy', 'equivalent stress', 'Mohr circle', 'hydrostatic stress', 'yield locus']`,
`prerequisites: ['md-ductile-brittle-failure']`,
`sources: ['eng-md-ch2-shigley-ch6', 'eng-md-ch2-theories-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md2.py 74/74 — write EXACTLY)
- The three theories (callouts): RANKINE (the maximum-principal-stress theory;
  failure when the largest principal stress, tension OR compression, reaches the
  strength) — said to be the theory for brittle materials; TRESCA (1864; the
  maximum-shear theory: yielding when the max shear tau_max = (sigma_max −
  sigma_min)/2 reaches the shear-yield) — the conservative ductile theory;
  VON MISES (1913; Huber-Henky-von Mises, the distortion-energy theory: yielding
  when sigma' = sqrt(0.5[(s1−s2)^2 + (s2−s3)^2 + (s3−s1)^2]) reaches S_yt) — the
  experiments' winner for ductile metals. Superscripts as Unicode (^2 FORBIDDEN —
  write ^2 as ² only).
- State A uniaxial (100, 0, 0) MPa: Rankine 100, Tresca tau_max 50, Mises 100
  EXACT (the uniaxial identity — sigma' equals sigma); margins n = 2.5 / 5 EXACT
  / 2.5 on S_yt = 250.
- State B pure shear tau = 100 (principals 100 / 0 / −100): Rankine 100, Tresca
  100, Mises 173.205081 = tau·sqrt(3); n = 2.5 / 2.5 / 1.443375 = 2.5/sqrt(3).
- State C combined (sigma_x = 80, tau_xy = 30): Mohr's circle center 40, radius
  R = 50 EXACT (the 3-4-5 triangle); sigma_1 = 90 EXACT, sigma_2 = −10 EXACT;
  Rankine 90, Tresca 50 EXACT, Mises 95.393920 = sqrt(9100) (cross-checked by the
  plane-stress form sqrt(sigma_x² + 3·tau²) = sqrt(6400 + 2700)); n = 2.777778 /
  5 EXACT / 2.620712.
- State D equal biaxial (100, 100, 0): Rankine 100, Tresca 50 EXACT, Mises 100;
  n = 2.5 / 5 EXACT / 2.5 — the hydrostatic component is invisible to Tresca
  and Mises.
- The hydrostatic witness (200, 200, 200): Tresca reads 0 EXACT, Mises reads 0
  EXACT — neither ever predicts yield under pure hydrostatic pressure; Rankine
  reads 200 EXACT and alone predicts failure; the experiments (Bridgman, named)
  side with Tresca/Mises — the honest theory-choice beat.
- The yield-locus spread at S_yt = 250: pure-shear yield Tresca S_yt/2 = 125
  EXACT, Mises S_yt/sqrt(3) = 144.337567; the Tresca/Mises ratio sqrt(3)/2 =
  0.866025 EXACT; the max disagreement 15.470054% (= 2/sqrt(3) − 1), sitting at
  pure shear; the hexagon INSCRIBED in the ellipse, agreeing at the six uniaxial
  corners.
- The choice law: ductile -> Tresca (conservative, hand arithmetic) or Mises
  (accurate, the winner); brittle -> Rankine / Mohr (2.1's witness); the honest
  caveat named: Tresca is safe-side by at most ~15.47% at pure shear.

## Quiz (key [3,1,0,1,4] — answer index per item, 5 options each)
Q1 which theory reads pure hydrostatic pressure as harmless -> index 3
Q2 State B's Mises reading (tau·sqrt(3) = 173.205081) -> index 1
Q3 State C's Mohr radius (the 3-4-5 walk) -> index 0
Q4 which theory prices ductile steel most accurately per the experiments -> index 1
Q5 the pure-shear yield pair (125 vs 144.337567) -> index 4
(Write the 5 options so the keyed index is right; every explain >= 60 chars.)

## Exercise census (EXACTLY 3/3/3/3/2/1 = 15, step-array solutions, Sol. start,
## Now,/So,/Hence connectives, terminal '∴' line, >= 3 steps each)
L1 x3: the tau_max formula walk ((s1 − s3)/2 on a mini state); the Mises
  uniaxial identity restated; the plane-stress Mises form walk
  (sqrt(sigma_x² + 3·tau²)).
L2 x3: State A priced under all three (100/50/100, n 2.5/5/2.5); State B priced
  under all three (100/100/173.205081, n 2.5/2.5/1.443375); State C's Mohr walk
  (center 40, R 50 EXACT, sigma_1 90, sigma_2 −10).
L3 x3: State C priced under all three (90/50/95.393920, n 2.777778/5 EXACT/
  2.620712); State D priced (100/50/100) with the hydrostatic-invisible beat;
  the 15.470054% bound walk ((144.337567 − 125)/125).
L4 x3: the hydrostatic witness priced (0/0/200) with the Bridgman verdict; the
  theory-choice essay (ductile vs brittle); the Mohr-circle reading essay
  (center, radius, the two principals off one drawing).
L5 x2: the hexagon-in-ellipse essay (where they agree, where they split, and
  why Tresca stays the hand-check); the honest-caveat essay (the conservative
  tax is bounded at 15.470054%).
L6 x1: the examiner close — the four states' receipt restated, the handoff to
  2.3 (the geometry tax at the hole).
Solution figures: >= 2 (the Mohr circle for State C in L2; the hexagon-in-
ellipse locus in L3).

## Figures (>= 6 body figures, YOUR OWN code, amendment-16 clean)
F1 the three-theory panel (three mini-diagrams: the max principal arrow, the
  45-degree shear planes, the distorted-cube energy sketch; labels on plates).
F2 State A panel (the uniaxial bar, the three readings 100/50/100 stamped).
F3 State B panel (the pure-shear element with its principals 100/0/−100, the
  Mises 173.205081 stamped).
F4 the Mohr circle for State C (center 40, R 50, the 3-4-5 triangle, sigma_1
  90 / sigma_2 −10 read off, labels off-stroke).
F5 the four-state table as a figure (A/B/C/D with their three readings —
  a drawn table, text on plates).
F6 the yield locus (the Tresca hexagon inscribed in the Mises ellipse, the six
  agreement corners dotted, the pure-shear gap labeled 15.470054%).
Voice: born ELI5 (home-first: the see-saw's heaviest rider is Rankine's verdict;
the rope's two hands are Tresca's shear; the cookie's crumble energy is Mises');
>= 3 definition callouts with formal openings + 'In five-year-old words:' glosses;
>= 1 terms block (>= 7 entries, every def glossed). HARD LAWS: no `^` anywhere
(Unicode ² only), no `$` in any text field, aria on every svg, svg text no LaTeX
commands, word floor >= 6000 (aim 6300+), never thin.
