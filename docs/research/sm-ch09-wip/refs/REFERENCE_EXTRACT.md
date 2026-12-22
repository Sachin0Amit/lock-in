# SM CH09 REFERENCE EXTRACT — ENG RUN 33 ground (2026-12-22)

The ch.9 'Columns, Buckling and Energy Methods' reference bank. The Beer 7e PDF
mirror (kapradi.fd.cvut.cz — the RUN 28/29/31 leg) was DOWN this fire (two
connection timeouts, logged in SOURCE_LOG eng-sm-ch09-ground); the real-book
poles ride LIVE-CONFIRMED ARCS per the pointer's sanctioned fallback, and the
working legs below were fetched live 2026-12-22. Study-never-reproduce is
absolute: every number, figure, quiz item and exercise the chapter ships is
OUR OWN, computed by scripts/pin_check_sm9.py.

## LEG 1 — Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials 7e,
ch.10 'Columns' + ch.11 'Energy Methods' (REAL-BOOK pole, arc-confirmed)

- The shelf's planning-phase Library of Congress catdir TOC read (banked in
  src/data/library/books/engineering/strength-of-materials/book.ts research
  notes + docs/research/ENGINEERING_TOC_SURVEY.md): the 7e arc ends
  '...deflection; columns; energy methods' — ch.10 'Columns' and ch.11
  'Energy Methods' are the two chapters this ours-chapter mirrors (Euler's
  theory of columns; energy methods — the GATE ME register's exact phrasing).
- Live problem-number evidence (2026-12-22 web): Beer 7e problem 10.20
  'Euler buckling in columns' (public walkthrough titles) — ch.10 numbering
  with the Euler section confirmed; the 7e secant-formula register sits in
  the same chapter (the pointer's fallback line).
- The CVUT full-7e PDF mirror used by RUNS 28/29/31 returned connection
  timeouts this fire; no fresh page images were obtainable. What the earlier
  extract banks (sm-ch07-wip/refs/beer-ch09-extract.md, sm-ch08-wip/refs/)
  established about the 7e's column-adjacent registers: the curvature identity
  M = EI v″ the Euler ODE reuses, and the Castigliano named-forward at the
  9.10* line ("ch.10 'Columns' and the energy chapter to follow").
- ch.10's canonical register (the pointer's fallback line + the 7e arc):
  buckling and stability; columns with pinned ends (the Euler ODE EI v″ + Pv
  = 0 and its sine-mode solution); critical stress σcr = π²E/(Le/r)²; the
  idealized end conditions and effective lengths; the secant formula for
  eccentric loading.

## LEG 2 — Gere & Goodno, Mechanics of Materials 9e Enhanced (2021),
ch.11 'Columns' (REAL-BOOK pole, LIVE-confirmed 2026-12-22)

- Cengage faculty works page 9780357377840 LIVE-read today: the 9e Enhanced
  TOC lists 'Chapter 11. Columns' (chapter-level; the page does not expose
  the section breakdown — honest note). The Gere ch.11 canonical arc (the
  pointer's fallback line): Buckling and Stability; Columns with Pinned Ends;
  Critical Stress; Columns with Other End Conditions; Columns with Eccentric
  Axial Loads (the secant formula); Inelastic Column Buckling.
- The RUN 29/31 grounds already rode this Cengage works page live for the 9e
  chs 8-9 arcs; the same register convention carries.

## LEG 3 — NPTEL Mechanics of Solids, IIT Guwahati, course 105103684
(noc26-ce155, 12 weeks) — LIVE lecture-arc extraction 2026-12-22

- Week 11 'Energy Formulation': Lecture 39 'Strain Energy'; Lecture 40
  'Castigliano's theorems'; Lecture 41 'Castigliano's theorem example';
  Lectures 42-43 'Castigliano's theorem for Indeterminate structure (contd.)'
  — the 9.3/9.4 register: strain energy of members, Castigliano's second
  theorem for loads and couples, the dummy-load artifice, indeterminate
  use named.
- Week 12 'Column Buckling': Lecture 44 'Column Buckling Theory'; Lecture 45
  'Euler Buckling Load'; Lecture 46 'Column Buckling Example'; Lecture 47
  'Rankine's Theory'; Lecture 48 (continuation — secant/beam-column register)
  — the 9.1/9.2 register: the buckling instability, the Euler ODE, the end-
  condition census, and the empirical formulas (Rankine named honestly as
  the design-formula family alongside Johnson).
- The course abstract (LIVE-read): '...the column buckling theory, Euler's
  critical buckling load for different boundary conditions, and the
  beam-column problem formulation are covered.'

## LEG 4 — Purdue ME 323 (Mechanics of Materials) Topic 18 'Column buckling'
week-16 notes — PDF fetched live 2026-12-22
(purdue.edu/freeform/me323/wp-content/uploads/sites/2/2022/04/week16.pdf)

- The rigid-bar + rotational-spring instability model: Kθ vs PL sin θ;
  Pcr = K/L; the undeformed state STABLE for P < Pcr, UNSTABLE for P > Pcr —
  the stability lesson our 9.1 opens with (re-taught as our own pin-and-wind
  model, no figure or text reproduced).
- The Euler ODE for the pinned-pinned column: EI v″ + Pv = 0 with
  v(x) = A cos(√(P/EI) x) + B sin(√(P/EI) x); sin(L√(P/EI)) = 0 gives
  Pcr = n²π²EI/L², the lowest mode n = 1.
- σcr = Pcr/A = π²E/(L/r)²; r = √(I/A) the radius of gyration; the
  effective-length generalization Pcr = π²EI/Leff², σcr = π²E/(Leff/r)².
- The end-condition census: pinned-pinned Leff = L; fixed-free Leff = 2L
  (structurally the pinned-pinned column of length 2L); fixed-pinned
  Leff = 0.7L; fixed-fixed Leff = 0.5L. Both-axes duty: solve the census for
  each bending axis and take the smallest critical load.
- The Euler-validity wall: experiments cap elastic buckling near σY/2 → the
  critical slenderness (Leff/r)c = π√(E/(0.5σY)) = π√(2E/σY); below it the
  Johnson column formula (the quadratic transition parabola)
  σcr = σY[1 − λ/(2λc)] governs; above it Euler governs. The three-step
  recipe: calculate (λ, λc) → compare → choose Euler or Johnson.
- The π²EA/(λ²) form pinned as the axial-stiffness reading of Pcr.

## LEG 5 — LibreTexts, Strength of Materials, ch.15 'Columns' — LIVE
section-arc extraction 2026-12-22
(eng.libretexts.org/Bookshelves/Mechanical_Engineering/Strength_of_Materials/15%3A_Columns)

- 15.1 'Euler's Formula for Buckling' with 15.1.1 Stability, 15.1.2 Euler's
  Formula, 15.1.3 Buckling Direction, 15.1.4 Critical Stress — the arc our
  9.1 mirrors (stability first, then the formula, then WHICH axis buckles,
  then the stress read).
- 15.2 'Effect of Supports' with 15.2.1 Effective Length — the end-condition
  census register.

## LEG 6 — GATE 2026 ME Section 2 (the exam register; banked at planning)

- ENGINEERING_TOC_SURVEY.md, the ME_2026_Syllabus extraction: '...Euler's
  theory of columns; energy methods;...' — the two GATE lines this chapter
  serves; the pointer's fallback line also names GERE ch.11 + NPTEL buckling
  lecs + GATE 2026 ME as the sanctioned fallback set.

## THE SYNTHESIS — what ch.9 teaches against these legs

1. 9.1 earns the instability concept (the stability lesson LEG 3/LEG 4 open
   with), derives the Euler ODE from the carried curvature identity
   (M = EI v″ from chs 5-8, the P·v moment arm), solves the sine-mode
   problem, and pins the END-CONDITION CENSUS on the carried specimen
   (E 200 GPa, I_z 80.0e6 mm⁴ → EI = 16,000 kN·m², L = 4 m): pinned-pinned
   Le = L; fixed-free Le = 2L; fixed-pinned Le = 0.7L; fixed-fixed Le = 0.5L
   (LEG 4's table, the canonical factors); the exact fixed-pinned root
   nL = 4.493409 → Le = 0.699156L named as the theory's own read.
2. 9.2 prices slenderness: r_y = 34.6410 mm (weak), r_z = 57.7350 mm
   (strong); λ_weak 115.4701 vs λ_strong 69.2820; the yield-intersect
   λy = π√(E/σY) = 88.8577 and the practical validity cap
   λc = π√(2E/σY) = 125.6637 (LEG 4's convention, honestly labeled); the
   Johnson parabolic reads on the intermediate axes; the crushing cap
   σY·A = 6,000 kN EXACT; the secant formula's honest one-read at
   e = 20 mm; Rankine NAMED (LEG 3) as the design-formula family.
3. 9.3 earns Castigliano's second theorem δ = ∂U/∂P on the carried
   four-point specimen: U = 20P²/(3EI) EXACT (engine-computed from
   ∫M²/(2EI) on the three spans); δ_load = 20P/(3EI) = 2.5 mm at BOTH load
   points (matches ch.8's DF1 ledger EI v(2) = -40 → 2.5 mm); the dummy-load
   artifice for the UNLOADED midspan: δ_mid = 23P/(3EI) = 2.875 mm (matches
   ch.8's three roads); the dummy-couple slope θ_A = 4P/EI = 1.5e-3 rad
   magnitude (matches ch.8's DF2/DF6 -1.5e-3) — THREE re-derivation roads
   all landing on the ch.8 pinned numbers: the fifth independent road to the
   same truth (study-never-reproduce: our own integration, our own prose).
4. 9.4 prices the energy family + impact: axial U = P²L/(2AE) with the
   modulus of resilience u_r = σY²/(2E) = 0.15625 MPa and the yield-strain
   energy of the WS2 bar 15 kJ EXACT-class (engine pins); bending U rides
   9.3's U = 20P²/(3EI) = 15 J at P = 6 kN; shear U_s with f_s = 6/5 on the
   rectangle (~3% of bending — the honest 'negligible in slender beams'
   read); the impact ladder IF = 1 + √(1 + 2h/δst) with the carried bar
   (W 10 kN, h 50 mm → δst 8.3333e-3 mm, IF 110.55-class, engine pins the
   exact 7-decimal reads) and the sudden-load IF = 2 read.
