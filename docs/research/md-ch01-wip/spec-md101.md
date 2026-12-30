# SPEC md101 — seat 1.1 'The Design Process and Its Codes' (machine-design ch.1, ENG RUN 54)

## Output contract
File: `docs/research/md-ch01-wip/part-md101.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, then a comment header
(seat id, register digest, born-ELI5 line, STUDY-NEVER-REPRODUCE line), then the
helper family `mdDSvg`/`c512`-style (YOUR OWN helpers, prefix `mdD` — copy the
helper PATTERN from `docs/research/tm-ch10-wip/part-tom1001.ts` lines 30-62:
tomDSvg/Txt/Line/Circ/Dot/Arrow/Halo/Poly/Rect/Pill/Badge/Zig but renamed
mdD* with palette `c612` + font `f612`), then the body figures F1..F6 as local
functions, then `export const lessonMd101: Lesson = { ... }` and
`export default lessonMd101`.
Lesson: `id: 'md-design-process-and-codes'`, `number: '1.1'`, `title: 'The Design Process and Its Codes'`,
`concepts: ['machine design', 'design process', 'specification', 'synthesis', 'analysis', 'codes and standards', 'standard parts', 'preferred sizes', 'design factor']`,
`prerequisites: ['tom-critical-speed-whirling']`,
`sources: ['eng-md-ch1-shigley-toc', 'eng-md-ch1-khurmi-considerations', 'eng-md-ch1-codes-landscape', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md1.py 87/87 — write these EXACTLY)
- The story world: a workshop crate-lift (a small gantry hoist). Declared loads
  (the frame analysis is the handoff, not re-derived): the crate + block weigh
  W = 12 kN; the two-fall block puts 6000 N on each rope leg; the pulley pin
  carries 12 kN in DOUBLE shear (6000 N per plane); the frame tie braces the jib
  tip at 30 deg to the horizontal, so its vertical component carries the pull and
  the tie tension T = 12/sin(30 deg) = 24 kN EXACT (jib compression 20.784610 kN).
- The design ladder has EXACTLY 7 rungs (our wording, home-first each): 1 the
  need (the specification), 2 the synthesis (the mechanism sketch), 3 the
  analysis (the forces priced), 4 the material (the selection), 5 the element
  sizing (the stresses vs the allowances), 6 the drawing (the working drawings),
  7 the production and test (and the loop back — tests feed the spec).
- The three species: adaptive (existing design, new size), developmental
  (existing design, improved), new (fresh). The hoist is developmental — say so.
- The 12 general considerations (EXACTLY 12, name every one): type of load and
  stresses; motion of parts; material selection; form and size of parts;
  frictional resistance and lubrication; convenient and economical features; use
  of standard parts; safety of operation; workshop facilities; number to be
  manufactured; cost of construction; assembling.
- The codes landscape (6 bodies): ISO (the world body), ASME (500+ standards;
  B1.1 unified inch screw threads; B18 bolts, nuts, screws; B30 cranes, hoists,
  lifting — the hoist's own family), AGMA (gears), SAE (land vehicles), AISC
  (steel construction), BIS/IS (India; the register steel S_yt = 250 MPa echoes
  the IS 2062 E250 structural grade — say 'echoes', declared).
- The preferred-size register: the R10 law step = 10^0.1 = 1.258925 (write 'the
  tenth root of ten, 1.258925'); the raw series 12.589254, 15.848932, 19.952623,
  25.118864, 31.622777 (the fifth step is sqrt(1000)), 39.810717, 50.118723;
  the stock ladder 10, 12, 16, 20, 25, 32, 40, 50 mm; the four rounding walks
  15.635280 -> 16, 11.055813 -> 12, 18.499913 -> 20, 22.111626 -> 25 (each: the
  honest rule is UP to the nearest ladder size).
- Shigley ch.1's own map (the real-book anchor, 15 sections 1.1-1.15): Design;
  Mechanical Engineering Design; Interaction between Design Process Elements;
  Design Tools and Resources; Professional Responsibilities; Codes and Standards;
  Economics; Safety and Product Liability; The Adequacy Assessment; Uncertainty;
  Stress and Strength; Design Factor and Factor of Safety; Reliability; Units;
  Calculations and Significant Figures. Use as 'the real book's table of
  contents reads' (no numbers reproduced beyond the section TITLES).
- The design-factor vs factor-of-safety split (one teaser line here, md102 owns
  the walks): nd is chosen BEFORE the part exists and is applied to the loads;
  n is measured AFTER, strength over working stress.

## Quiz (key [4,4,3,2,0] — the answer index per item, 5 options each)
Q1 the 7-rung ladder: which rung answers 'what SHOULD the part be'? -> index 4
Q2 the three species: re-sizing an existing hoist for a heavier crate -> index 4
Q3 the codes: which body owns B30 cranes and hoists? -> index 3
Q4 the preferred ladder: a computed 15.635280 mm bar buys which stock size? -> index 2
Q5 the R10 step value -> index 0
(Write the 5 options so the keyed index is right; every explain >= 60 chars.)

## Exercise census (EXACTLY 3/3/3/3/2/1 = 15, step-array solutions, Sol. start,
## Now,/So,/Hence connectives, terminal '∴' line, >= 3 steps each)
L1 x3: name the rungs for a given scenario; classify the species; the
  specification sheet for the hoist (the 5 fields).
L2 x3: map three designs to the 12 considerations; the B30/B18/B1.1 matching;
  the 15.635280 -> ladder walk and why up.
L3 x3: the R10 arithmetic (12.589254 x 1.258925 = 15.848932 checked); the
  fourth-step value 25.118864 from the raw series; the stock ladder vs raw
  series rounding for 19.952623 -> 20.
L4 x3: the tie tension T = 12/sin(30 deg) = 24 kN EXACT walk; the jib
  compression 20.784610 kN walk; the pin's double-shear split 6000 N per plane.
L5 x2: the design-vs-analysis essay (the som book's ladder handed over:
  analysis prices what exists, design dimensions what does not); the code-as-memory
  essay (a code is the priced memory of everyone's failures).
L6 x1: the examiner close — the pins restated, the handoff to 1.2 (the factor
  of safety priced honestly).
Solution figures: >= 2 (e.g. the ladder walk sketch in L2; the tie-angle sketch
in L4).

## Figures (>= 6 body figures, YOUR OWN code, amendment-16 clean)
F1 the 7-rung design ladder (staircase of rungs, labels off-stroke on plates).
F2 the three species (three panels: adaptive/developmental/new, one-liner each).
F3 the crate-lift story world (gantry: jib, 30 deg tie with the angle arc, pulley
  pin, block, the 24 kN / 20.784610 kN / 12 kN labels on plates, NOT on strokes).
F4 the codes landscape (six body chips ISO/ASME/AGMA/SAE/AISC/BIS + the ASME
  B-trio named under ASME).
F5 the R10 ladder (raw series dots at 12.589254/15.848932/.../50.118723 with the
  stock ladder's rounded rungs beneath).
F6 the 12 considerations wheel (12 spokes, short labels).
Voice: born ELI5 (tiny sentences, home-first, name-and-gloss, warm coach, show-
then-tell); the definition callouts keep the formal opening + the
'In five-year-old words: ...' gloss inside the same callout (>= 3 definition
callouts). HARD LAWS: no `^` anywhere (Unicode superscripts only), no `$` in any
text field, every svg aria-label'd, no text-on-stroke without halo/plate, svg
text carries no LaTeX commands, word floor >= 6000 counted words, never thin.
