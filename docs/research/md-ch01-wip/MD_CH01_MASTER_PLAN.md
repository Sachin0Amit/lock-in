# MD_CH01_MASTER_PLAN — machine-design ch.1 'The Design Process and Its Codes' (ENG RUN 54)

Owner: ENG lane, job 551676, the 2026-12-30 07:35 IST fire. Whole-chapter cadence:
the 3 planned lessons of the machine-design book's first chapter, one seat each,
chapter closed COMPLETE this run (the 35-minute law absolute).

## The seats

| seat | lesson id | number | title | key |
| --- | --- | --- | --- | --- |
| md101 | md-design-process-and-codes | 1.1 | The Design Process and Its Codes | [4,4,3,2,0] |
| md102 | md-factor-of-safety-priced | 1.2 | Factor of Safety Priced Honestly | [4,3,1,4,0] |
| md103 | md-from-stress-to-dimension | 1.3 | From Stress to Dimension | [1,3,2,4,2] |

Prereq chain: `tom-critical-speed-whirling` (the tm book's tail, the shelf walk) ->
1.1 -> 1.2 -> 1.3. Sources keys per seat (see SOURCE_LOG): eng-md-ch1-shigley-toc
(Library of Congress ECIP, the REAL BOOK's ch.1 register 1.1-1.15), eng-md-ch1-khurmi-considerations
(Khurmi & Gupta ch.1 register via the 12-consideration teaching register),
eng-md-ch1-codes-landscape (ASME portfolio + the B-trio), eng-md-ch1-fos-web,
eng-md-ch1-kt-kirsch (Kirsch 1898 Kt=3 + Peterson), gate-2026-me-syllabus.

## The registers (ALL pinned by scripts/pin_check_md1.py — 87/87 ALL GREEN pre-prose)

- **M1 the crate-lift frame (declared):** block + crate W = 12 kN; two rope legs
  6000 N each; the pulley pin carries 12 kN in DOUBLE shear (6000 N per plane);
  the frame tie braces the jib tip at 30 deg to the horizontal so its vertical
  component carries the pull: T = 12/sin(30 deg) = 24 kN EXACT; jib compression
  20.784610 kN (24·cos 30 deg); the jib is a simple span L = 500 mm with the block
  at midspan: M_max = W·L/4 = 1,500,000 N·mm EXACT.
- **M2 the working-stress law:** S_yt = 250 MPa (the book's register steel);
  ductile static n = 2 -> sigma_w = 125 MPa EXACT; shear by the Tresca half-yield
  tau_y = 125 MPa EXACT -> tau_w = 62.5 MPa EXACT.
- **M3 tie-bar walk (axial):** A_req = 24000/125 = 192 mm^2 EXACT; d_req =
  sqrt(4A/pi) = 15.635280 mm; preferred 16 mm; A_act = 64·pi = 201.061930 mm^2;
  sigma_act = 375/pi = 119.366207 MPa; n_act = 2·pi/3 = 2.094395.
- **M4 pulley-pin walk (double shear):** A_req = 6000/62.5 = 96 mm^2 EXACT;
  d_req = 11.055813 mm; preferred 12 mm; A_act = 36·pi = 113.097336 mm^2;
  tau_act = 53.051648 MPa; n_pin = 3·pi/4 = 2.356194. Single-shear contrast:
  the whole 12 kN on one plane needs A = 192 mm^2 EXACT and the tie's own
  d_req = 15.635280 mm — double shear halves the pin.
- **M5 jib-beam walk (bending):** Z_req = M/sigma_w = 12,000 mm^3 EXACT; the
  h = 2b rectangle gives Z = 2b^3/3 so b^3 = 18,000 EXACT -> b_req = 26.207414 mm,
  h_req = 52.414827 mm; the standard plate 30 x 60 buys Z = 18,000 mm^3 EXACT;
  sigma_beam = 250/3 = 83.333333 MPa; n_beam = 3.0 EXACT; overshoot ratio 1.5 EXACT.
- **M6 the Kt witness:** the tie carries a cotter hole: flat 40 x 8 mm, 8 mm hole;
  sigma_gross = 75 MPa EXACT; Kirsch's Kt = 3 (1898, circular hole, infinite plate)
  -> sigma_peak = 225 MPa EXACT; n_eff = 10/9 = 1.111111 — the hole nearly kills
  the margin. Upsize 50 x 8: sigma_gross = 60 EXACT, sigma_peak = 180 EXACT,
  n_eff = 25/18 = 1.388889. The elliptical law Kt = 1 + 2a/b: a/b = 2 -> 5 EXACT,
  a/b = 1 -> 3 EXACT (the circle), a/b = 0.5 -> 2 EXACT (elongated ALONG the load
  relieves); the slit limit b -> 0 sends Kt to infinity — why cracks are deadly
  and fillets are mercy.
- **M7 the FoS witnesses:** (1) ductile static = the tie audit n = 2.094395;
  (2) brittle = the cast-iron housing S_ut = 200 MPa at sigma_work 40 MPa -> n = 5
  EXACT (brittle prices the ULTIMATE, and takes the bigger n); (3) shock = n = 4
  -> sigma_w = 62.5 EXACT -> A = 384 mm^2 EXACT -> d_req = 22.111626 mm -> preferred
  25; (4) the design-factor walk nd = 1.4 applied to the LOAD: P_design = 33.6 kN
  EXACT -> A_nd = 268.8 mm^2 EXACT -> d_nd = 18.499913 mm -> preferred 20; the
  real load reads sigma_real = 89.285714 MPa and n_real = 2.8 EXACT — the identity
  n_real = n_static x nd = 2 x 1.4 EXACT.
- **M8 the codes register:** the R10 law step = 10^0.1 = 1.258925; the raw series
  12.589254 / 15.848932 / 19.952623 / 23... 25.118864 / 31.622777 (= sqrt(1000)) /
  39.810717 / 50.118723; the stock ladder 10, 12, 16, 20, 25, 32, 40, 50 mm; the
  four rounding walks: 15.635280 -> 16, 11.055813 -> 12, 18.499913 -> 20,
  22.111626 -> 25. Bodies: ISO, ASME (B1.1 threads, B18 fasteners, B30 cranes and
  hoists — the hoist's own code family), AGMA, SAE, AISC, BIS.
- **M9 the design-process register:** the 7-rung ladder (the need -> the synthesis
  -> the analysis -> the material -> the element sizing -> the drawing -> the
  production and test, and the loop back); the 3 species (adaptive, developmental,
  new — the hoist is developmental); the 12 general considerations (Khurmi's
  register, our wording); Shigley ch.1's 15 sections as the real-book map.
- **Quiz keys** (probe_md1_keys.py, free vs the LIVE census 1,190 lessons /
  838 distinct keys dumped 2026-12-30T02:15:39.250Z, disjoint from the carried
  tm seated keys, pairwise spreads 3/5/3): the table above.

## Word floors
>= 6,000 counted words per lesson (countLessonWords; quiz explains and exercise
solutions count). Exercise census per lesson: 3/3/3/3/2/1 (L1..L6 = 15 questions),
every question a step-array solution with the Sol./Now,/So,/Hence/∴ staircase and
a terminal answer line. Quiz: 5 items x 5 options, key = the seated contract.
Figures: >= 6 body figures + >= 2 solution figures per lesson, helper prefix
mdDSvg family per seat (palette c512-style hexes kept: no blue/indigo defaults,
vivid teal/amber/orange/red/green/ink), every svg an aria-label, TEXT-on-LINE or
TEXT-on-RECT overlaps forbidden (amendment 16: text >= 9.5 px, badge >= 10.5,
labels never on strokes without a white halo or offset plate, viewBox-clipped
geometry forbidden), no `^` anywhere in the lesson JSON (Unicode superscripts
only), no `$` in any text field (the raw-dollar law), SVG text carries no
LaTeX commands (no \tfrac \times \text \equiv).

## Voice (born ELI5, amendment 17/18)
docs/project/ELI5_PEDAGOGY.md carries every seat: tiny sentences (aim <= 15 words,
hard cap ~25), home-first analogies from a child's world before the technical
name arrives, name-and-gloss at every technical term's first use, warm coach
voice, show-then-tell. The Cengage anchors kept: every formal definition opens
its callout ("X is said to be ... if ...") and gains the "In five-year-old words:
..." gloss line inside the same callout; solution chains keep the Sol. inline
start, the Now,/So,/Hence connectives and the terminal ∴ answer line, no step
numbers. Math stays exact (only the words around it simplify).

## Assembly + gates (RUN 53 pattern)
scripts/assemble_md1.py (the assemble_tm10.py pattern) builds ch-01.ts from
part-md101.ts/part-md102.ts/part-md103.ts byte-pass-through and seats chapter1
in book.ts (status IN PROGRESS -> ch.1 COMPLETE 3 of 3, plannedLessons FOLDED).
scripts/verify-md-ch01.ts (the verify-tm-ch10.ts pattern): the pin engine
subprocess 87/87, the seated keys file, per-seat word floor, quiz key vs contract,
quiz shape, exercise census, figure floors, aria census, caret law, raw-$ law,
pinned witness numbers per seat, born-ELI5 marker, the Cengage staircase, the
prereq chain, the closed assembly integration. tsconfig.md-ch01.json (the
tm-ch10 pattern incl. ch-01.ts + book.ts). Then: scoped tsc 0 NEW, eslint 0 NEW,
lib:pack (+3 exactly) + lib:check, BUILD (the OOM walls: NODE_OPTIONS cap +
standalone under node 2200), e2e battery (the e2e-tm10.sh pattern -> e2e-md1.sh)
+ amendment-16 audit + VLM sample, then the chapter PUSH + run-end ledgers.
