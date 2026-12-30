# SPEC md201 — seat 2.1 'Ductile versus Brittle Failure' (machine-design ch.2, ENG RUN 55)

## Output contract
File: `docs/research/md-ch02-wip/part-md201.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M10, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdG` (palette `c712`, font `f712`; copy the helper PATTERN
from `docs/research/md-ch01-wip/part-md103.ts` lines 36-77: mdFSvg/Txt/Line/
Circ/Dot/Arrow/Halo/Poly/Rect/Pill/Badge/Plate/Zig renamed mdG* with the
concatenation style — no template literals, no `$` anywhere), body figures F1..F6
as local functions, then `export const lessonMd201: Lesson = { ... }` and
`export default lessonMd201`.
Lesson: `id: 'md-ductile-brittle-failure'`, `number: '2.1'`,
`title: 'Ductile versus Brittle Failure'`,
`concepts: ['ductile failure', 'brittle failure', 'yield strength', 'ultimate strength', 'elongation', 'cup-and-cone', 'fracture plane', 'material census']`,
`prerequisites: ['md-from-stress-to-dimension']`,
`sources: ['eng-md-ch2-shigley-ch6', 'eng-md-ch2-theories-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md2.py 74/74 — write EXACTLY)
- Witness 1 (ductile): the register steel S_yt = 250 MPa, elongation 22%; it
  yields (a flat plateau on the stress-strain sketch), necks, and tears in a
  cup-and-cone at 45 degrees — the SHEAR planes of maximum shear. Warning comes
  first; the part bends before it breaks.
- Witness 2 (brittle): gray cast iron S_ut = 200 MPa, elongation 0.6%; no
  plateau, no necking, a flat snap across a plane PERPENDICULAR to the pull —
  the tension plane. No warning; the break announces itself.
- The elongation ratio 36.666667 (22 / 0.6); the ductility boundary at 5%
  elongation (above it a material is called ductile, below it brittle).
- The honest pricing law (carried from ch.1): ductile parts price the YIELD
  (S_yt), brittle parts price the ULTIMATE (S_ut) — and the brittle witness
  takes the bigger n (ch.1's 5 EXACT witness remembered, not re-derived).
- The real book's map (no numbers): Shigley ch.6 'Failures Resulting from
  Static Loading' walks 6.1 Static Strength, 6.2 Stress Concentration,
  6.3 Failure Theories, 6.4-6.7 the ductile theories, 6.8-6.10 the brittle
  theories, 6.11 Selection of Failure Criteria, 6.13 Introduction to Fracture
  Mechanics — name the section TITLES as the map.
- The design consequences: a ductile part redistributes (local yield sheds load
  — named here, priced in 2.3); a brittle part carries its stress state raw,
  so its theory must see the WHOLE state (2.2's hook).

## Quiz (key [0,3,1,1,2] — answer index per item, 5 options each)
Q1 which witness shows a yield plateau and necks before it breaks -> index 0
Q2 the cup-and-cone fracture's 45-degree planes are planes of what -> index 3
Q3 the ductility boundary in percent elongation -> index 1
Q4 which strength does a brittle part price -> index 1
Q5 the elongation ratio 22/0.6 -> index 2
(Write the 5 options so the keyed index is right; every explain >= 60 chars.)

## Exercise census (EXACTLY 3/3/3/3/2/1 = 15, step-array solutions, Sol. start,
## Now,/So,/Hence connectives, terminal '∴' line, >= 3 steps each)
L1 x3: classify two mini-materials by elongation; the 22/0.6 = 36.666667 ratio
  walk; the yield-vs-ultimate pricing law restated.
L2 x3: the stress-strain sketch reading (plateau vs snap); the fracture-plane
  law (45 deg shear vs perpendicular tension) matched to the two witnesses;
  the ch.1 tie re-read as a ductile part (S_yt 250 priced, the audit 2.094395
  carried, NOT re-derived).
L3 x3: the 5% boundary applied to three declared elongations (say 18%, 4%,
  0.6% -> ductile/brittle/brittle); the warning-before-break design essay
  (overload factors, guards); the 36.666667 ratio's honest meaning (the
  stretch budget).
L4 x3: the two-witness panel essay (what each failure LOOKS like); the
  brittle-honesty essay (no warning -> the bigger n + the raw stress state);
  the redistribution teaser (local yield sheds load -> 2.3 owns the Kt law).
L5 x2: the Shigley ch.6 map essay (the section titles as the chapter's own
  table of contents); the material-census essay (why the designer keeps a
  census: the same part, two materials, two verdicts).
L6 x1: the examiner close — the pins restated, the handoff to 2.2 (the
  theories priced on real stress states).
Solution figures: >= 2 (the stress-strain sketch in L2; the fracture-plane
panel in L4).

## Figures (>= 6 body figures, YOUR OWN code, amendment-16 clean)
F1 the two-witness panel (steel vs CI stress-strain sketches side by side, the
  plateau and the snap, labels on plates).
F2 the elongation boundary ruler (0.6% | 5% | 22% placed on a bar).
F3 the cup-and-cone sketch (the 45 deg shear planes drawn, labels off-stroke).
F4 the perpendicular fracture sketch (the flat break across the tension plane).
F5 the pricing-law panel (ductile -> S_yt, brittle -> S_ut, the ch.1 witnesses
  named with their n).
F6 the Shigley ch.6 map (the section titles as a ladder of chips).
Voice: born ELI5 (tiny sentences, home-first: the plasticine snake that stretches
and pinches before it snaps vs the cold biscuit that cracks with no warning);
>= 3 definition callouts with formal openings + 'In five-year-old words:' glosses;
>= 1 terms block (>= 6 entries, every def glossed). HARD LAWS: no `^` anywhere,
no `$` in any text field, aria on every svg, svg text no LaTeX commands,
word floor >= 6000 (aim 6300+), never thin.
