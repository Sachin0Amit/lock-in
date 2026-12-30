# SPEC md102 — seat 1.2 'Factor of Safety Priced Honestly' (machine-design ch.1, ENG RUN 54)

## Output contract
File: `docs/research/md-ch01-wip/part-md102.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN helper
family (prefix `mdE` — the tomD helper PATTERN renamed, palette `c622`, font
`f622`), body figures F1..F6 as local functions, then
`export const lessonMd102: Lesson = { ... }` and `export default lessonMd102`.
Lesson: `id: 'md-factor-of-safety-priced'`, `number: '1.2'`,
`title: 'Factor of Safety Priced Honestly'`,
`concepts: ['factor of safety', 'allowable stress', 'working stress', 'yield strength', 'ultimate strength', 'design factor', 'uncertainty', 'reliability', 'margin']`,
`prerequisites: ['md-design-process-and-codes']`,
`sources: ['eng-md-ch1-shigley-toc', 'eng-md-ch1-khurmi-considerations', 'eng-md-ch1-fos-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md1.py 87/87 — write these EXACTLY)
- The definitions (callouts): the FACTOR OF SAFETY is said to be the ratio of the
  material's strength (yield for ductile, ultimate for brittle) to the working
  stress the part actually carries: n = S/sigma. The WORKING STRESS is said to be
  the stress the finished part carries in service. The ALLOWABLE STRESS is said
  to be the stress the designer permits at the drawing stage: sigma_w = S/n.
  The DESIGN FACTOR nd is said to be the multiplier the designer chooses BEFORE
  the part exists, applied to the loads (P_design = nd x P) — after the part
  exists, the measured ratio strength/stress is the factor of safety n.
- The register steel: S_yt = 250 MPa (declared); ductile static n = 2 gives
  sigma_w = 250/2 = 125 MPa EXACT; shear by the Tresca half-yield tau_y = 125
  MPa EXACT, tau_w = 62.5 MPa EXACT.
- Witness 1 (ductile static, the tie bar): P = 24 kN, A_req = 192 mm^2 EXACT,
  d_req = 15.635280 mm, preferred 16 mm, A_act = 201.061930 mm^2 (64·pi),
  sigma_act = 119.366207 MPa (375/pi), n_act = 2.094395 (2·pi/3) — the audit:
  bought size gives n_act >= 2, the rounding buys margin.
- Witness 2 (brittle, the cast-iron housing): S_ut = 200 MPa, sigma_work = 40
  MPa, n = 200/40 = 5 EXACT. The law: brittle prices the ULTIMATE and takes the
  BIGGER n (no yield warning, sudden fracture).
- Witness 3 (shock): the same tie under possible impact: n = 4 -> sigma_w =
  62.5 MPa EXACT -> A = 24000/62.5 = 384 mm^2 EXACT -> d_req = 22.111626 mm ->
  preferred 25 mm. The rule: the harder the load hides, the bigger the n.
- Witness 4 (the design-factor walk): nd = 1.4 applied to the LOAD:
  P_design = 1.4 x 24 = 33.6 kN EXACT; A_nd = 33600/125 = 268.8 mm^2 EXACT;
  d_nd = 18.499913 mm -> preferred 20 mm; the real load reads sigma_real =
  24000/268.8 = 89.285714 MPa; n_real = 250/89.285714 = 2.8 EXACT — the identity
  n_real = n_static x nd = 2 x 1.4 EXACT. The lesson: multiplying the load by nd
  multiplies the real safety factor by the same nd.
- The uncertainty ladder (the four honest reasons n > 1, our wording): strength
  scatter (coupons lie a little), load overshoot (the world exceeds the spec),
  geometry drift (tolerances and fits move the area), environment (temperature,
  corrosion, wear). Also the cost truth: n too big = heavy and expensive; n too
  small = the honest risk of fracture — the choice is priced, never guessed.

## Quiz (key [4,3,1,4,0] — answer index per item, 5 options each)
Q1 the definition: n = S/sigma with the ductile/brittle strength split -> index 4
Q2 the brittle law: gray cast iron, which strength is priced? -> index 3
Q3 the tie audit: sigma_act on 16 mm -> index 1
Q4 the design-factor identity: n_real for nd = 1.4 at n_static 2 -> index 4
Q5 the shock walk: n = 4 buys which A_req? -> index 0
(Write the 5 options so the keyed index is right; every explain >= 60 chars.)

## Exercise census (EXACTLY 3/3/3/3/2/1 = 15, step-array solutions, Sol. start,
## Now,/So,/Hence connectives, terminal '∴' line, >= 3 steps each)
L1 x3: the n = S/sigma reading for two mini-cases; the sigma_w = S/n walk; the
  margin definition (S − sigma_w = 125 MPa of headroom at our register).
L2 x3: witness 1 full (A_req 192 EXACT -> d 15.635280 -> 16 -> sigma_act
  119.366207 -> n_act 2.094395); witness 2 full (the 5 EXACT brittle witness);
  the tau law (tau_y 125 -> tau_w 62.5 EXACT).
L3 x3: witness 3 full (62.5 -> 384 EXACT -> 22.111626 -> 25); witness 4 full
  (33.6 EXACT -> 268.8 EXACT -> 18.499913 -> 20 -> sigma_real 89.285714 ->
  n_real 2.8 EXACT); the identity check n_real = n_static x nd.
L4 x3: the uncertainty-ladder matching (four reasons to four scenarios); the
  cost-of-n essay mini (why n = 10 is waste and n = 1.05 is a gamble); the
  ductile-vs-brittle stress-strain reading (yield warning vs sudden snap).
L5 x2: the nd-vs-n essay (before/after the part exists); the reliability
  teaser (Shigley 1.13 named, one paragraph, no numbers).
L6 x1: the examiner close — the pins restated, the handoff to 1.3 (the walks
  from stress to dimension).
Solution figures: >= 2 (the margin picture in L1; the nd identity sketch in L3).

## Figures (>= 6 body figures, YOUR OWN code, amendment-16 clean)
F1 the margin picture (strength bar vs working-stress bar, the n-bracket
  annotated, labels on plates).
F2 the n = S/sigma equation panel (the ratio drawn as a see-saw).
F3 the ductile vs brittle witnesses (two mini stress-strain sketches side by
  side, yield plateau vs sharp snap).
F4 the four-witness panel (2.094395 / 5 EXACT / shock 4 / design-factor 2.8).
F5 the nd-on-load walk (P 24 -> 33.6 kN EXACT, A 192 -> 268.8 EXACT, the
  2.8 EXACT identity stamped).
F6 the cost-vs-n trade-off sketch (two honest curves, no fake data — axes and
  trend only, declared schematic).
Voice: born ELI5 per the pedagogy (tiny sentences, home-first: the umbrella and
the forecast, the lunchbox and the extra snack); definition callouts keep the
formal opening + 'In five-year-old words: ...' gloss (>= 3 callouts). HARD LAWS:
no `^` anywhere, no `$` in any text field, aria-label on every svg, amendment-16
zero-overlap discipline, svg text no LaTeX commands, word floor >= 6000, never thin.
