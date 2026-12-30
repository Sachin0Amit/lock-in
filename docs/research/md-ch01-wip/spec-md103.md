# SPEC md103 — seat 1.3 'From Stress to Dimension' (machine-design ch.1, ENG RUN 54)

## Output contract
File: `docs/research/md-ch01-wip/part-md103.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN helper
family (prefix `mdF` — the tomD helper PATTERN renamed, palette `c632`, font
`f632`), body figures F1..F6 as local functions, then
`export const lessonMd103: Lesson = { ... }` and `export default lessonMd103`.
Lesson: `id: 'md-from-stress-to-dimension'`, `number: '1.3'`,
`title: 'From Stress to Dimension'`,
`concepts: ['design equation', 'axial sizing', 'double shear', 'bending stress', 'section modulus', 'stress concentration', 'Kt', 'preferred sizes', 'audit']`,
`prerequisites: ['md-factor-of-safety-priced']`,
`sources: ['eng-md-ch1-shigley-toc', 'eng-md-ch1-kt-kirsch', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md1.py 87/87 — write these EXACTLY)
- The design equation (the callout): the working stress is said to be the load
  spread over the area the drawing gives it, and the DESIGN EQUATION prices the
  area first: A = P/sigma_w (tension), A = P/(2·tau_w) per plane for a pin in
  double shear, Z = M/sigma_w for a beam in bending. The audit closes the loop:
  buy the preferred size, re-compute the real stress, re-read n = S/sigma_act.
- The register frame (declared): W = 12 kN block; tie tension T = 24 kN EXACT
  (the 30 deg brace, 12/sin 30 deg); pulley pin 12 kN in double shear, 6000 N
  per plane; jib a simple span L = 500 mm, block at midspan, M = W·L/4 =
  1,500,000 N·mm EXACT; jib compression 20.784610 kN.
- Walk 1 (the tie bar, axial): sigma_w = 125 MPa (S_yt 250, n 2); A_req =
  24000/125 = 192 mm^2 EXACT; d_req = sqrt(4A/pi) = 15.635280 mm; preferred 16;
  A_act = 201.061930 mm^2 (64·pi); sigma_act = 119.366207 MPa (375/pi);
  n_act = 2.094395 (2·pi/3). The audit: the round-up buys margin.
- Walk 2 (the pulley pin, double shear): tau_w = 62.5 MPa (Tresca half-yield
  125, n 2); A_req = 6000/62.5 = 96 mm^2 EXACT; d_req = 11.055813 mm; preferred
  12; A_act = 113.097336 mm^2 (36·pi); tau_act = 53.051648 MPa; n_pin = 2.356194
  (3·pi/4). The single-shear contrast: one plane carrying the whole 12 kN needs
  A = 192 mm^2 EXACT and d_req = 15.635280 mm — the tie's own number. Double
  shear halves the pin.
- Walk 3 (the jib beam, bending): Z_req = M/sigma_w = 12,000 mm^3 EXACT; the
  h = 2b rectangle: Z = b·h^2/6 = 2b^3/3, so b^3 = 18,000 EXACT, b_req =
  26.207414 mm, h_req = 52.414827 mm; the standard plate 30 x 60 buys Z =
  18,000 mm^3 EXACT; sigma_beam = 1,500,000/18,000 = 83.333333 MPa (250/3);
  n_beam = 3.0 EXACT; the overshoot ratio bought/required = 1.5 EXACT.
- The Kt witness: the tie carries a cotter hole (flat tie 40 x 8 mm, 8 mm hole);
  sigma_gross = 24000/320 = 75 MPa EXACT; Kirsch 1898: the circular hole in an
  infinite plate reads Kt = 3 EXACT; sigma_peak = 225 MPa EXACT; n_eff = 250/225
  = 1.111111 (10/9) — the hole nearly kills the margin. Upsize the tie to 50 x 8:
  sigma_gross = 60 MPa EXACT, sigma_peak = 180 MPa EXACT, n_eff = 1.388889
  (25/18). The elliptical law Kt = 1 + 2a/b: a/b = 2 -> 5 EXACT; a/b = 1 -> 3
  EXACT (the circle); a/b = 0.5 -> 2 EXACT (elongated ALONG the load relieves);
  the slit limit b -> 0 sends Kt upward without bound — cracks are deadly,
  fillets are mercy. Kt is a GEOMETRY tax: sigma_max = Kt x sigma_nominal.
- The ladder law: the four rounding walks 15.635280 -> 16, 11.055813 -> 12,
  18.499913 -> 20, 22.111626 -> 25; the stock ladder 10, 12, 16, 20, 25, 32, 40,
  50 mm; the R10 step 1.258925; the raw series 12.589254, 15.848932, 19.952623,
  25.118864, 31.622777, 39.810717, 50.118723. The audit re-prices after every
  round-up: bought stress DOWN, real n UP.

## Quiz (key [1,3,2,4,2] — answer index per item, 5 options each)
Q1 the design equation: which area prices an axial tie? -> index 1
Q2 the double-shear law: per-plane force on the 12 kN pin -> index 3
Q3 the beam walk: Z_req for M = 1,500,000 N·mm at 125 MPa -> index 2
Q4 the Kt reading: sigma_peak on the 40 x 8 tie with the 8 mm hole -> index 4
Q5 the ladder: 22.111626 mm buys which stock size? -> index 2
(Write the 5 options so the keyed index is right; every explain >= 60 chars.)

## Exercise census (EXACTLY 3/3/3/3/2/1 = 15, step-array solutions, Sol. start,
## Now,/So,/Hence connectives, terminal '∴' line, >= 3 steps each)
L1 x3: the design-equation reading (A = P/sigma_w for a mini case); the audit
  idea restated (buy -> re-compute -> re-read n); the unit bridge 1 MPa =
  1 N/mm^2 walk.
L2 x3: walk 1 full (192 EXACT -> 15.635280 -> 16 -> 119.366207 -> 2.094395);
  the single-vs-double-shear contrast (192 vs 96 mm^2 EXACT, 15.635280 vs
  11.055813); the pin audit (12 mm, tau_act 53.051648, n_pin 2.356194).
L3 x3: walk 3 full (12,000 EXACT -> b^3 18,000 EXACT -> 26.207414/52.414827 ->
  30 x 60 -> 83.333333 -> 3.0 EXACT); the rectangle-geometry check Z = b·h^2/6
  at 30 x 60 = 18,000 EXACT; the overshoot ratio 1.5 EXACT and its n effect.
L4 x3: the Kt witness full (75 EXACT -> 225 EXACT -> 1.111111); the upsize
  walk (50 x 8: 60 EXACT -> 180 EXACT -> 1.388889); the elliptical law readings
  (5/3/2 for a/b = 2/1/0.5) and the slit warning.
L5 x2: the three-walk menu essay (one load state, three geometries, one design
  equation each); the design-file essay (the drawing carries the audit: the
  spec, the sizes bought, the re-priced n).
L6 x1: the examiner close — the pins restated, the chapter close (the ladder
  walked end to end: need -> codes -> n -> dimension; the book's next chapter
  named: static loading and the failure theories).
Solution figures: >= 2 (the tie-with-hole re-sizing sketch in L4; the beam
  section audit sketch in L3).

## Figures (>= 6 body figures, YOUR OWN code, amendment-16 clean)
F1 the three-walk menu (axial / double shear / bending, one mini-diagram each
  with the design equation stamped on a plate).
F2 walk 1 panel (the tie bar: P -> A -> d -> preferred 16 -> the audit numbers).
F3 the double-shear plane sketch (the pin through the clevis, two shear planes
  marked, 6000 N per plane on plates).
F4 the beam walk panel (the span, the midspan block, the M diagram hint, the
  section 30 x 60 with Z = 18,000 EXACT).
F5 the Kt = 3 hole field (the plate with the hole, the stress-flow lines
  crowding, the peak callout on a plate).
F6 the elliptical-law family (three hole shapes a/b = 2, 1, 0.5 with Kt = 5, 3,
  2 stamped).
Voice: born ELI5 per the pedagogy (tiny sentences, home-first: the cookie sheet
and the cutting line, the see-saw and the heavier friend); definition callouts
keep the formal opening + 'In five-year-old words: ...' gloss (>= 3 callouts).
HARD LAWS: no `^` anywhere, no `$` in any text field, aria-label on every svg,
amendment-16 zero-overlap discipline, svg text no LaTeX commands, word floor
>= 6000, never thin.
