# MD_CH02_MASTER_PLAN — machine-design ch.2 'Static Loading and the Failure Theories' (ENG RUN 55)

Owner: ENG lane, job 551676, the 2026-12-30 13:35 IST fire. Whole-chapter cadence:
the 3 planned lessons, one seat each, chapter closed COMPLETE this run (the
35-minute law absolute).

## The seats

| seat | lesson id | number | title | key |
| --- | --- | --- | --- | --- |
| md201 | md-ductile-brittle-failure | 2.1 | Ductile versus Brittle Failure | [0,3,1,1,2] |
| md202 | md-tresca-von-mises-priced | 2.2 | Tresca and von Mises Priced | [3,1,0,1,4] |
| md203 | md-stress-concentration-design | 2.3 | Stress Concentration in Design | [0,4,2,1,1] |

Prereq chain: `md-from-stress-to-dimension` (ch.1's close) -> 2.1 -> 2.2 -> 2.3.
Sources keys (see SOURCE_LOG): eng-md-ch2-shigley-ch6 (REAL BOOK ch.6 register
6.1-6.14 via the Library of Congress ECIP TOC), eng-md-ch2-theories-web (the
yield-locus spread: Tresca/Mises max disagreement 2/sqrt(3) - 1 = 15.470054% at
pure shear, the hexagon inscribed in the ellipse, Huber-Henky-von Mises naming),
eng-md-ch2-notch-web (q = (Kf-1)/(Kt-1), CI q ~ 0.2, ductile steel high q,
Kf = Kt when in doubt), gate-2026-me-syllabus.

## The registers (ALL pinned by scripts/pin_check_md2.py — 74/74 ALL GREEN pre-prose)

- **M10 the material-census witnesses:** ductile steel S_yt = 250 MPa, elongation
  22%; gray cast iron S_ut = 200 MPa, elongation 0.6%; elongation ratio 36.666667;
  the ductility boundary at 5% elongation; ductile prices the YIELD, brittle
  prices the ULTIMATE.
- **M11 the four stress states under the three theories** (S_yt = 250 for the
  ductile margins):
  - State A uniaxial (100, 0, 0): Rankine 100, Tresca tau_max 50, Mises 100 EXACT
    (the uniaxial identity); n = 2.5 / 5 EXACT / 2.5.
  - State B pure shear tau = 100 (principals 100/0/-100): Rankine 100, Tresca 100,
    Mises 173.205081 = tau*sqrt(3); n = 2.5 / 2.5 / 1.443375 = 2.5/sqrt(3).
  - State C combined (sigma_x = 80, tau_xy = 30): Mohr center 40, radius R = 50
    EXACT (the 3-4-5 triangle); sigma_1 = 90 EXACT, sigma_2 = -10 EXACT; Rankine 90,
    Tresca 50 EXACT, Mises 95.393920 = sqrt(9100) (cross-checked by the plane-stress
    form sqrt(sigma_x^2 + 3*tau^2)); n = 2.777778 / 5 EXACT / 2.620712.
  - State D equal biaxial (100, 100, 0): Rankine 100, Tresca 50 EXACT, Mises 100;
    n = 2.5 / 5 EXACT / 2.5 (the hydrostatic component invisible to Tresca/Mises).
  - The hydrostatic witness (200, 200, 200): Tresca 0 EXACT, Mises 0 EXACT,
    Rankine 200 EXACT — Rankine alone predicts failure; Bridgman's experiments
    (named) side with Tresca/Mises.
- **M11f the yield-locus spread at S_yt = 250:** pure-shear yield Tresca Sy/2 =
  125 EXACT, Mises Sy/sqrt(3) = 144.337567, Rankine reads the uniaxial identity 250;
  the Tresca/Mises ratio sqrt(3)/2 = 0.866025 EXACT; the max disagreement
  15.470054% (= 2/sqrt(3) - 1), sitting at pure shear; the hexagon inscribed in
  the ellipse, agreeing at the six uniaxial corners.
- **M12 the Kt census:** Kirsch 1898 Kt = 3 EXACT (carried); the finite-width
  Roark chart fit Kt = 3.000 - 3.140q + 3.667q^2 - 1.527q^3: at d/D = 0.2 ->
  2.506464, at d/D = 0.5 -> 2.155875; the elliptical law 5/3/2 EXACT for
  a/b = 2/1/0.5 (carried); the notch-sensitivity walk Kf = 1 + q(Kt - 1):
  q = 0.9 -> 2.8 EXACT (ductile steel feels the notch), q = 0.2 -> 1.4 EXACT
  (gray CI barely does), and at Kt = 5: 4.6 / 1.8 EXACT; the ch.1 tie re-priced
  (gross 75 EXACT, peak 225 EXACT, n_eff 10/9 = 1.111111 carried) with ALL THREE
  theories reading the SAME margin at the hole edge (the local state is uniaxial);
  the ductile redistribution law (local yield sheds load — the reason static
  design of ductile parts may often ignore Kt; brittle parts and fatigue may not).
- **Quiz keys** (probe_md2_keys.py, free vs the LIVE census 1,193 lessons / 841
  distinct keys dumped 2026-12-30T08:09:01.802Z, disjoint from the md ch.1 bank
  + the 13 carried tm keys, pairwise spreads 4/3/4): the table above.

## Word floors + hard laws (identical to ch.1's run)
>= 6,000 counted words per lesson; exercise census 3/3/3/3/2/1; quiz 5x5 vs the
seated contract; >= 6 body + >= 2 solution figures per lesson; helper families
mdG (seat 2.1, palette c712), mdH (seat 2.2, palette c722), mdI (seat 2.3,
palette c732); no `^` anywhere; no `$` in any text field; aria on every svg;
amendment-16 zero-overlap discipline (labels on plates or haloed, never on
strokes; fontSize >= 9.5; in-viewBox); svg text carries no LaTeX commands;
born ELI5 with the formal-callout + 'In five-year-old words:' gloss anchors and
the Sol./Now,/So,/Hence staircase kept.

## Assembly + gates (the RUN 54 method, learned lessons carried)
scripts/assemble_md2.py builds ch-02.ts from part-md201/202/203.ts and seats
chapter2 in book.ts (planned ch.2 object replaced; STATUS comment -> ch.2
COMPLETE 4 of 3? NO — 3 of 3, chs 3-9 planned). scripts/verify-md-ch02.ts (the
verify-md-ch01 pattern) + tsconfig.md-ch02.json. Gate order: pin -> verifier ->
scoped tsc -> eslint -> KILL THE SERVER FLEET -> lib:pack +3 -> lib:check ->
BUILD (2560 cap) -> e2e-md2.sh (3 seats x 3 modes + the audit page) -> VLM
sample -> ledgers (both twins) -> pointer -> RUN 56 -> push + ls-remote.
